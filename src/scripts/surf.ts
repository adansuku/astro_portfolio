import {
  AmbientLight,
  BufferAttribute,
  BoxGeometry,
  BufferGeometry,
  CanvasTexture,
  CapsuleGeometry,
  Color,
  DirectionalLight,
  DoubleSide,
  Group,
  IcosahedronGeometry,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Object3D,
  OrthographicCamera,
  PlaneGeometry,
  Points,
  PointsMaterial,
  Quaternion,
  Scene,
  ShadowMaterial,
  ShapeUtils,
  SphereGeometry,
  Vector2,
  Vector3,
  WebGLRenderer,
} from "three"

/**
 * A block of sea with a breaking wave and a surfer on it, built like a small model and seen
 * from above and to one side, as the factory is. The view travels with the surfer, so the
 * wave keeps its place: the hollow face with its lip thrown over it, a roll of foam along the
 * edge of the lip, and the pile of foam where the wave has already broken.
 *
 * The sea stands for a language model at work, and four things decide how the session goes.
 * With context the water is clean, without it choppy. With a specification the wave peels
 * and there is a wall to ride, without it the wave closes out. With review nobody falls.
 * And in parallel three surfers ride at once instead of one.
 */

export interface SeaState {
  context: boolean
  spec: boolean
  review: boolean
  parallel: boolean
}

interface Options {
  canvas: HTMLCanvasElement
  /** A label that follows the surfer */
  tag: HTMLElement
  state: SeaState
  /** Draw single frames only, for visitors who prefer no motion */
  still: boolean
}

// The block of sea
const LEFT = -6
const RIGHT = 4.6
const BACK = -2.8
const FRONT = 4
const BASE = -1.5
const COLS = 52
// Each column of water is one sheet from the front of the block to the back, in five pieces:
// the water in front, the face of the wave, the underside of the lip out to its edge, the top
// of the lip back to the crest, and the back of the wave. These are the rows of facets in each.
const PIECES = [6, 14, 8, 8, 8]
const ROWS = PIECES.reduce((sum, rows) => sum + rows, 0)
const CREST = 0.3 // where the foot of a hollow wave stands, front to back
const PEEL = 4.5 // length of wave over which the lip goes from standing to landed
const SHUT = 1.05 // how far along the wave has broken when it closes out
const SPEED = 5.9 // how fast the water runs back past the surfers
const DROPS = 200
const TRAIL = 40
const ROLL = 44 // balls of foam along the edge of the lip
const PILE = 60 // and where the wave has broken

const clamp = (value: number, low: number, high: number) => Math.min(Math.max(value, low), high)
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const smooth = (t: number) => {
  const c = clamp(t, 0, 1)
  return c * c * (3 - 2 * c)
}
// A row of the sheet as a piece and a share of it: 1.5 is half way up the face
const partOf = (j: number) => {
  let piece = 0
  while (piece < PIECES.length - 1 && j > PIECES[piece]) j -= PIECES[piece++]
  return piece + j / PIECES[piece]
}

export function mountSea({ canvas, tag, state: start, still }: Options) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true })
  renderer.shadowMap.enabled = true
  const scene = new Scene()
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 200)
  // An isometric view like the factory's, but lower and from the shoulder: it looks at the
  // face of the wave and under its lip
  const target = new Vector3(-1, 0.6, 0.6)
  const toCamera = new Vector3(Math.sin(0.9) * 20, 8, Math.cos(0.9) * 20).normalize()
  camera.position.copy(target).addScaledVector(toCamera, 60)
  camera.lookAt(target)
  camera.updateMatrixWorld()

  const sun = new DirectionalLight(0xffffff, 2.4)
  sun.position.set(-5, 13, 8)
  sun.castShadow = true
  sun.shadow.mapSize.set(2048, 2048)
  sun.shadow.normalBias = 0.06
  Object.assign(sun.shadow.camera, { left: -12, right: 12, top: 10, bottom: -10 })
  scene.add(new AmbientLight(0xffffff, 1.4), sun)

  // A round dot for the spray
  const dot = document.createElement("canvas")
  dot.width = dot.height = 32
  const pen = dot.getContext("2d")!
  pen.fillStyle = "#fff"
  pen.beginPath()
  pen.arc(16, 16, 14, 0, Math.PI * 2)
  pen.fill()
  const dotMap = new CanvasTexture(dot)

  const material = {
    water: new MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.78, side: DoubleSide }),
    block: new MeshStandardMaterial({ color: 0x18336f, flatShading: true, roughness: 0.9, side: DoubleSide }),
    // The end that is cut through the wave: block below, water where it rises into the wave
    cut: new MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.9, side: DoubleSide }),
    board: new MeshStandardMaterial({ color: 0xfacc15, emissive: 0xfacc15, emissiveIntensity: 0.35, roughness: 0.5 }),
    body: new MeshStandardMaterial({ color: 0xe5e7eb, roughness: 0.4 }),
    foam: new MeshStandardMaterial({ color: 0xf9fafb, roughness: 0.85 }),
    spray: new PointsMaterial({ size: 4, map: dotMap, sizeAttenuation: false, vertexColors: true, transparent: true, depthWrite: false }),
    trail: new MeshBasicMaterial({ color: 0xfacc15, vertexColors: true, transparent: true, depthWrite: false, side: DoubleSide }),
    shadow: new ShadowMaterial({ opacity: 0.45 }),
  }
  // Sea blue for the water, and the paper of the factory for the foam
  const tone = { low: new Color(0x1f4aa8), high: new Color(0x6fb6ff), foam: new Color(0xf9fafb), block: new Color(0x18336f) }
  const foamTone = tone.foam

  // The top of the block: the sheet of water
  const water = new Mesh(new BufferGeometry(), material.water)
  // The two cut faces of the block that the camera sees. The front is a plain wall; the right
  // end is cut through the wave, so it shows the outline of the wave
  const block = new Mesh(new BufferGeometry(), material.block)
  const cap = new Mesh(new BufferGeometry(), material.cut)
  for (const mesh of [water, block, cap]) {
    mesh.receiveShadow = true
    mesh.frustumCulled = false
  }
  // The water moves on every frame and would shadow itself badly, so a plain box, never
  // drawn, casts the shadow of the block on the floor
  const bulkShape = new BoxGeometry(RIGHT - LEFT, 1, FRONT - BACK)
  const bulk = new Mesh(bulkShape, new MeshBasicMaterial({ colorWrite: false, depthWrite: false }))
  bulk.position.set((LEFT + RIGHT) / 2, BASE + 0.5, (FRONT + BACK) / 2)
  bulk.castShadow = true
  scene.add(bulk)
  const floorShape = new PlaneGeometry(60, 60)
  const floor = new Mesh(floorShape, material.shadow)
  floor.rotation.x = -Math.PI / 2
  floor.position.y = BASE
  floor.receiveShadow = true
  scene.add(water, block, cap, floor)

  // Foam, as a model would have it: white balls along the edge of the lip, and where the wave has broken
  const bubbleShape = new IcosahedronGeometry(1, 2)
  const bubbles = new InstancedMesh(bubbleShape, material.foam, ROLL + PILE)
  bubbles.castShadow = true
  bubbles.frustumCulled = false
  scene.add(bubbles)
  const balls = Array.from({ length: ROLL + PILE }, () => ({
    at: Math.random(),
    across: Math.random(),
    size: 0.6 + Math.random() * 0.8,
    phase: Math.random() * Math.PI * 2,
  }))
  const placed = new Object3D()

  // The surfers: each a board and a figure made of rounded limbs
  const shapes: BufferGeometry[] = []
  const UP = new Vector3(0, 1, 0)
  const ball = new SphereGeometry(1, 24, 16)
  shapes.push(ball)
  const limb = (parent: Group, from: [number, number, number], to: [number, number, number], radius: number) => {
    const a = new Vector3(...from)
    const b = new Vector3(...to)
    const geometry = new CapsuleGeometry(radius, a.distanceTo(b), 4, 10)
    shapes.push(geometry)
    const mesh = new Mesh(geometry, material.body)
    mesh.castShadow = true
    mesh.position.copy(a).add(b).multiplyScalar(0.5)
    mesh.quaternion.copy(new Quaternion().setFromUnitVectors(UP, b.clone().sub(a).normalize()))
    parent.add(mesh)
  }
  const SCALE = 1.05
  type Fall = { at: Vector3; speed: Vector3; spin: number; under: number }
  const makeRider = (home: number, phase: number) => {
    const deck = new Mesh(ball, material.board)
    deck.castShadow = true
    // Standing side-on, low, knees bent, arms out for balance
    const figure = new Group()
    limb(figure, [-0.42, 0.08, 0], [-0.4, 0.44, 0.14], 0.075)
    limb(figure, [-0.4, 0.44, 0.14], [-0.04, 0.74, 0.02], 0.08)
    limb(figure, [0.42, 0.08, 0], [0.44, 0.46, 0.14], 0.075)
    limb(figure, [0.44, 0.46, 0.14], [-0.04, 0.74, 0.02], 0.08)
    limb(figure, [-0.04, 0.74, 0.02], [0.16, 1.26, 0], 0.12)
    limb(figure, [0.14, 1.22, 0], [-0.46, 1.12, -0.22], 0.058)
    limb(figure, [0.14, 1.22, 0], [0.74, 1.24, 0.24], 0.058)
    const head = new Mesh(ball, material.body)
    head.castShadow = true
    head.position.set(0.26, 1.56, 0)
    head.scale.setScalar(0.17)
    figure.add(head)
    scene.add(deck, figure)
    // After a wipeout the surfer flies on their own until they come back
    return { deck, figure, home, phase, fall: undefined as Fall | undefined }
  }
  // Two of them only join when the work runs in parallel. The last one is always there,
  // and the label follows it.
  const riders = [makeRider(-0.5, 2.1), makeRider(3.5, 4.2), makeRider(1.5, 0)]
  const lead = riders[riders.length - 1]

  // Spray: off the lip, where the lip lands, and off the board
  const drops = Array.from({ length: DROPS }, () => ({ vx: 0, vy: 0, vz: 0, life: 0, span: 1 }))
  const dropAt = new BufferAttribute(new Float32Array(DROPS * 3).fill(-999), 3)
  const dropTone = new BufferAttribute(new Float32Array(DROPS * 4), 4)
  const sprayShape = new BufferGeometry()
  sprayShape.setAttribute("position", dropAt)
  sprayShape.setAttribute("color", dropTone)
  const spray = new Points(sprayShape, material.spray)
  spray.frustumCulled = false
  scene.add(spray)
  let nextDrop = 0

  // The line the board leaves on the wall
  const marks = Array.from({ length: TRAIL }, () => ({ x: 0, row: 0, age: 9 }))
  const trailAt = new BufferAttribute(new Float32Array(TRAIL * 6), 3)
  const trailTone = new BufferAttribute(new Float32Array(TRAIL * 8).fill(1), 4)
  const trailShape = new BufferGeometry()
  trailShape.setAttribute("position", trailAt)
  trailShape.setAttribute("color", trailTone)
  const strip: number[] = []
  for (let i = 0; i < TRAIL - 1; i++) strip.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 2, i * 2 + 1, i * 2 + 3)
  trailShape.setIndex(strip)
  const trail = new Mesh(trailShape, material.trail)
  trail.frustumCulled = false
  scene.add(trail)
  let sinceMark = 0

  let width = 1
  let tall = 1
  const stepX = (RIGHT - LEFT) / COLS

  // What the controls ask for, and what the sea has got to so far: it changes gradually
  let wanted = { ...start }
  let rough = 0 // choppy water, for want of context
  let closing = 0 // how far the wave has closed out, for want of a specification
  let crowd = 0 // how far the other two surfers have come in
  const settle = (share: number) => {
    rough += ((wanted.context ? 0 : 1) - rough) * share
    closing += ((wanted.spec ? 0 : SHUT) - closing) * share
    crowd += ((wanted.parallel ? 1 : 0) - crowd) * share
  }
  settle(1)
  let time = 0
  let run = 0
  let height = 0
  let turn = 0

  // The outline of the wave at one place along it, front to back. The wave stands at the
  // right, throws its lip further over towards the left until the lip lands, and beyond that
  // it is a pile of foam.
  const section = {
    x: 0,
    broke: 0, // 0 standing, 1 the lip has landed, more than 1 foam
    steep: 0, // 0 a swell, 1 a hollow wave
    curl: 0, // how far over the lip has gone: 1 is down on the water
    foam: 0,
    dip: 0,
    radius: 0,
    footZ: 0,
    swellZ: 0,
    swellY: 0,
    crestZ: 0,
    crestY: 0,
    thick: 0,
    reach: 0,
    drop: 0,
    pileFoot: 0,
    pileZ: 0,
    pileY: 0,
  }
  const cross = (x: number) => {
    const H = height
    const s = section
    s.x = x
    // Closing moves the whole wave on by the same amount, so the lip never twists
    s.broke = clamp(0.3 - x / PEEL + closing, 0, 1.6)
    s.steep = 0.78 + 0.22 * smooth((s.broke + 0.2) / 0.4)
    s.curl = 0.2 + 0.8 * smooth((s.broke - 0.05) / 0.95)
    s.foam = smooth((s.broke - 1) / 0.45)
    s.dip = -0.05 * H
    s.radius = 0.5 * H
    // A swell that has not steepened is a low hump, further back
    s.footZ = Math.min(CREST + 1.5 * H, FRONT - 0.8)
    s.swellZ = CREST - 0.8 * s.radius
    s.swellY = 0.7 * H
    // The crest, where the face ends and the lip starts
    s.crestZ = lerp(s.swellZ, CREST, s.steep)
    // In choppy water the crest is uneven along the wave
    s.crestY = lerp(s.swellY, s.dip + H, s.steep) * (1 + rough * 0.07 * Math.sin(x * 2.1 + time * 1.9))
    // The lip: how thick it is at the crest, how far forward it is thrown and how far it falls
    s.thick = Math.min(0.15 * H, 0.5) * Math.sqrt(s.curl)
    s.reach = Math.min(1.15 * s.radius, FRONT - 0.9 - s.crestZ)
    s.drop = s.crestY + s.thick / 2 - s.dip - 0.04 * H
    s.pileFoot = Math.min(CREST + 1.7 * H, FRONT - 0.5)
    s.pileZ = CREST + 0.1 * H
    s.pileY = 0.42 * H
  }
  // One point of that outline. `part` says which piece of the sheet and how far along it:
  // 0 to 1 the water in front, 1 to 2 up the face, 2 to 3 under the lip out to its edge,
  // 3 to 4 back over the top of the lip, 4 to 5 down the back of the wave.
  const point = (part: number, out: Vector3) => {
    const s = section
    const H = height
    let z: number, y: number, pz: number, py: number, loose: number
    if (part <= 1) {
      z = lerp(FRONT, lerp(s.footZ, CREST, s.steep), part)
      y = s.dip * smooth(part)
      pz = lerp(FRONT, s.pileFoot, part)
      py = 0
      loose = 1 - 0.5 * part
    } else if (part <= 2) {
      // A hollow face is half a circle, a swell is a gentle S
      const t = part - 1
      const angle = Math.PI * t
      z = lerp(lerp(s.footZ, s.swellZ, t), CREST - s.radius * Math.sin(angle), s.steep)
      y = lerp(
        s.dip + ((s.swellY - s.dip) * (1 - Math.cos(angle))) / 2,
        s.dip + s.radius * (1 - Math.cos(angle)),
        s.steep
      )
      pz = lerp(s.pileFoot, s.pileZ, t)
      py = s.pileY * Math.pow(Math.sin((Math.PI / 2) * t), 0.6)
      loose = 0.5 * (1 - t) * (1 - t)
    } else if (part <= 4) {
      // The lip leaves the crest forwards and falls: a quarter of an ellipse, with a thickness
      // that thins out to its edge
      const under = part <= 3
      const u = under ? part - 2 : 4 - part
      const angle = u * s.curl * (Math.PI / 2)
      const nz = s.drop * Math.sin(angle)
      const ny = s.reach * Math.cos(angle)
      const half = ((under ? -0.5 : 0.5) * s.thick * Math.sqrt(1 - u)) / (Math.hypot(nz, ny) || 1)
      z = s.crestZ + s.reach * Math.sin(angle) + nz * half
      y = s.crestY + s.thick / 2 - s.drop * (1 - Math.cos(angle)) + ny * half
      pz = s.pileZ
      py = s.pileY
      loose = 0
    } else {
      const v = part - 4
      z = lerp(s.crestZ, BACK, v)
      y = (s.crestY + s.thick) * (1 - smooth(v))
      pz = lerp(s.pileZ, BACK, v)
      py = s.pileY * (1 - smooth(v))
      loose = smooth(v)
    }
    const x = s.x
    z = lerp(z, pz, s.foam)
    y = lerp(y, py, s.foam)
    // Foam boils
    if (s.foam > 0) {
      const where = part <= 1 ? smooth((part - 0.3) / 0.5) : part > 4 ? 5 - part : 1
      y += s.foam * 0.09 * H * Math.sin(x * 2.3 + time * 3.1 + pz * 3) * where
    }
    if (rough > 0) y += rough * 0.2 * Math.sin(x * 2.9 + time * 4.2) * Math.sin(z * 3.1 - time * 2.7) * loose
    // The water runs back along the wave: small facets that travel show the speed
    const ripple = Math.sin((x + run) * 1.9 + part * 7) * Math.sin((x + run) * 0.7 - part * 2.5)
    y += 0.05 * ripple * loose
    if (part > 1 && part < 2) {
      // On the face it shows as ridges that run up it
      const ridge = Math.max(0, Math.sin((x + run * 0.6) * 4.2)) ** 2
      const chop = rough * 0.12 * Math.sin(x * 3.3 + time * 5 + part * 9)
      z += (0.04 * ripple + 0.035 * H * ridge + chop) * Math.sin(Math.PI * (part - 1)) * (1 - s.foam)
    }
    out.set(x, y, z)
  }
  const water0 = new Vector3()
  const locate = (x: number, part: number, out: Vector3) => {
    cross(x)
    point(part, out)
    return section.broke
  }

  // The outline of the right end of the block: the sheet, then the two corners at its foot
  const outline = Array.from({ length: ROWS + 3 }, () => new Vector2())
  function build() {
    const grid: number[] = []
    for (let j = 0; j < ROWS; j++) {
      for (let i = 0; i < COLS; i++) {
        const a = j * (COLS + 1) + i
        const b = a + COLS + 1
        grid.push(a, b, a + 1, a + 1, b, b + 1)
      }
    }
    const count = (COLS + 1) * (ROWS + 1)
    water.geometry.setAttribute("position", new BufferAttribute(new Float32Array(count * 3), 3))
    water.geometry.setAttribute("color", new BufferAttribute(new Float32Array(count * 3), 3))
    water.geometry.setIndex(grid)

    // The front of the block: the edge of the water above, the foot of the block below
    const front: number[] = []
    for (let i = 0; i < COLS; i++) front.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 2, i * 2 + 1, i * 2 + 3)
    block.geometry.setAttribute("position", new BufferAttribute(new Float32Array((COLS + 1) * 6), 3))
    block.geometry.setIndex(front)

    // The right end is filled again on every frame, as its outline changes
    cap.geometry.setAttribute("position", new BufferAttribute(new Float32Array((ROWS + 3) * 3), 3))
    cap.geometry.setAttribute("color", new BufferAttribute(new Float32Array((ROWS + 3) * 3), 3))
    cap.geometry.setIndex(new BufferAttribute(new Uint16Array((ROWS + 1) * 3), 1))
  }

  const emit = (x: number, y: number, z: number, vx: number, vy: number, vz: number, life: number) => {
    const i = nextDrop
    nextDrop = (nextDrop + 1) % DROPS
    dropAt.setXYZ(i, x, y, z)
    Object.assign(drops[i], { vx, vy, vz, life, span: life })
  }

  // Scratch vectors, reused on every frame
  const here = new Vector3()
  const along = new Vector3()
  const up = new Vector3()
  const a = new Vector3()
  const b = new Vector3()
  const forward = new Vector3()
  const side = new Vector3()
  const basis = new Matrix4()
  const riderUp = new Vector3()

  function draw(elapsed: number) {
    // The wave is always there: a model has power to spare. Choppy, it is a little bigger.
    height = 3 * (1 + 0.08 * rough) * (1 + 0.03 * Math.sin(time * 0.8))
    const landing = clamp((0.3 + closing - 1) * PEEL, LEFT, 2.2) // where the lip comes down
    const shut = smooth(closing / SHUT)

    const at = water.geometry.getAttribute("position") as BufferAttribute
    const colors = water.geometry.getAttribute("color") as BufferAttribute
    const wall = block.geometry.getAttribute("position") as BufferAttribute
    const end = cap.geometry.getAttribute("position") as BufferAttribute
    const endTone = cap.geometry.getAttribute("color") as BufferAttribute
    for (let i = 0; i <= COLS; i++) {
      const x = LEFT + i * stepX
      cross(x)
      const { broke, curl, foam } = section
      // Lighter streaks run up the face and travel back along it
      const streak = Math.max(0, Math.sin((x + run * 0.6) * 4.2)) ** 2
      for (let j = 0; j <= ROWS; j++) {
        const n = j * (COLS + 1) + i
        const part = partOf(j)
        point(part, water0)
        at.setXYZ(n, x, water0.y, water0.z)

        const piece = Math.min(Math.floor(part), 4)
        const q = part - piece
        const churn = 0.5 + 0.5 * Math.sin((x + run * 1.4) * 2.6 + water0.z * 5 + time * 2)
        let white = 0
        let shade = 0 // the lip has no real shadow, so the water under it is darkened
        let glint = 0
        if (piece === 0) {
          // What the broken wave leaves in front of it
          white = Math.max(foam, 0.7 * churn * smooth((broke - 0.8) / 0.3)) * smooth((q - 0.3) / 0.35)
          shade = 0.35 * smooth((curl - 0.55) / 0.3) * smooth((q - 0.55) / 0.4)
        } else if (piece === 1) {
          white = foam * (0.75 + 0.25 * churn)
          shade = 0.55 * smooth((curl - 0.1) / 0.5) * smooth((q - 0.2) / 0.6)
          glint = 0.6 * streak * Math.sin(Math.PI * q)
        } else if (piece === 2) {
          white = Math.max(smooth((q - 0.75) / 0.25), foam)
          shade = 0.4
        } else if (piece === 3) {
          white = Math.max(smooth((0.6 - q) / 0.4), foam)
        } else {
          white = foam * (1 - smooth((q - 0.3) / 0.5)) * (0.75 + 0.25 * churn)
        }
        white = clamp(white, 0, 1)
        const lift = clamp(smooth(water0.y / Math.max(height, 0.6)) + glint, 0, 1)
        const dim = 1 - shade * (1 - foam)
        colors.setXYZ(
          n,
          lerp(lerp(tone.low.r, tone.high.r, lift) * dim, tone.foam.r, white),
          lerp(lerp(tone.low.g, tone.high.g, lift) * dim, tone.foam.g, white),
          lerp(lerp(tone.low.b, tone.high.b, lift) * dim, tone.foam.b, white)
        )

        if (j === 0) {
          wall.setXYZ(i * 2, x, water0.y, water0.z)
          wall.setXYZ(i * 2 + 1, x, BASE, water0.z)
        }
        if (i === COLS) {
          end.setXYZ(j, x, water0.y, water0.z)
          const wet = 0.75 * smooth(water0.y / Math.max(height * 0.6, 0.4))
          endTone.setXYZ(
            j,
            lerp(tone.block.r, lerp(tone.low.r, tone.high.r, 0.6), wet),
            lerp(tone.block.g, lerp(tone.low.g, tone.high.g, 0.6), wet),
            lerp(tone.block.b, lerp(tone.low.b, tone.high.b, 0.6), wet)
          )
          outline[j].set(water0.z, water0.y)
        }
      }
    }
    end.setXYZ(ROWS + 1, RIGHT, BASE, BACK)
    end.setXYZ(ROWS + 2, RIGHT, BASE, FRONT)
    endTone.setXYZ(ROWS + 1, tone.block.r, tone.block.g, tone.block.b)
    endTone.setXYZ(ROWS + 2, tone.block.r, tone.block.g, tone.block.b)
    endTone.needsUpdate = true
    outline[ROWS + 1].set(BACK, BASE)
    outline[ROWS + 2].set(FRONT, BASE)
    const faces = ShapeUtils.triangulateShape(outline, [])
    const filled = cap.geometry.getIndex()!
    faces.forEach((face, k) => {
      filled.setX(k * 3, face[0])
      filled.setX(k * 3 + 1, face[1])
      filled.setX(k * 3 + 2, face[2])
    })
    filled.needsUpdate = true
    cap.geometry.setDrawRange(0, faces.length * 3)
    at.needsUpdate = colors.needsUpdate = wall.needsUpdate = end.needsUpdate = true

    // Foam balls
    balls.forEach((ball, i) => {
      let size: number
      if (i < ROLL) {
        // A roll of them rides the edge of the lip and is left behind towards the broken end
        const span = RIGHT - landing
        const gone = ((i / ROLL) * span + time * 0.9) % span
        locate(RIGHT - gone, 3, a)
        size = ball.size * Math.min(0.1 * height, 0.4) * (0.35 + 0.65 * section.curl) * (1 - section.foam)
        size *= smooth(gone / 0.5) * smooth((span - gone) / 0.5)
        a.y += size * 0.3 * Math.sin(time * 3 + ball.phase)
      } else {
        // A pile of them where the wave has broken: in front of it, up it and just over the top
        const p = (ball.at + time * 0.09) % 1
        const part =
          ball.across < 0.3
            ? lerp(0.5, 1, ball.across / 0.3)
            : ball.across < 0.8
              ? lerp(1, 2, (ball.across - 0.3) / 0.5)
              : lerp(4, 4.4, (ball.across - 0.8) / 0.2)
        locate(lerp(landing + 0.5, LEFT + 0.3, p), part, a)
        const burst = 1 - smooth(p / 0.25) // bigger and jumping where the lip has just landed
        size = Math.min(ball.size * 0.1 * Math.pow(height, 0.8) * (1 + 0.5 * burst), 0.42)
        size *= smooth(p / 0.08) * (1 - smooth((p - 0.8) / 0.2)) * (part > 4 ? section.foam : 1) * (part < 1 ? 0.6 : 1)
        a.y += size * 0.3 + Math.abs(Math.sin(time * (2.2 + ball.size) + ball.phase)) * size * (0.5 + 1.5 * burst)
      }
      placed.position.copy(a)
      placed.scale.setScalar(Math.max(size, 0.0001))
      placed.updateMatrix()
      bubbles.setMatrixAt(i, placed.matrix)
    })
    bubbles.instanceMatrix.needsUpdate = true

    // The surfers go down the line: a turn at the bottom, up the wall, a turn at the top.
    // Where the wave has closed out there is no wall, and they run ahead of the foam instead.
    const pace = 2.1
    turn += elapsed * pace
    let x = 0
    let row = 0
    let swing = 0
    for (const rider of riders) {
      const size = rider === lead ? 1 : crowd
      const beat = turn + rider.phase
      swing = Math.sin(beat)
      row = lerp(1.22 + 0.15 * swing, 0.3 + 0.05 * swing, shut)
      // Alone, the one that is always there rides nearer the curl
      x = (rider === lead ? lerp(0.6, rider.home, crowd) : rider.home) + 0.25 * Math.cos(beat * 0.5)
      locate(x, row, here)
      locate(x + 0.2, row, a)
      locate(x - 0.2, row, b)
      along.subVectors(a, b).normalize()
      locate(x, row + 0.02, a)
      locate(x, row - 0.02, b)
      up.subVectors(a, b)
      const steep = up.length() / 0.04 // distance covered per unit of row
      up.normalize()
      // Where the board points: along the wave, plus up or down the wall with the turn
      forward
        .copy(along)
        .multiplyScalar(5.2)
        .addScaledVector(up, lerp(0.15, 0.05, shut) * Math.cos(beat) * pace * steep)
        .normalize()
      side.crossVectors(along, up).normalize()
      if (side.dot(toCamera) < 0) side.negate() // out of the water, towards the viewer
      a.crossVectors(forward, side).normalize()
      side.crossVectors(a, forward).normalize()
      basis.makeBasis(forward, side, a)
      rider.deck.quaternion.setFromRotationMatrix(basis)
      rider.deck.position.copy(here).addScaledVector(side, 0.05)
      rider.deck.scale.set(0.98, 0.055, 0.28).multiplyScalar(SCALE * size)
      rider.deck.visible = size > 0.02

      // The body leans into the wall, but less than the board does
      riderUp.copy(side).lerp(UP, 0.55).normalize()
      a.crossVectors(forward, riderUp).normalize()
      b.crossVectors(riderUp, a).normalize()
      basis.makeBasis(b, riderUp, a)

      // Without review nobody catches a mistake, and now and then a surfer goes over
      if (!rider.fall && !still && !wanted.review && size > 0.9 && Math.random() < elapsed / 2.2) {
        rider.fall = {
          at: rider.deck.position.clone(),
          speed: new Vector3(0.6 + Math.random() * 1.5, 6.5 + Math.random() * 2.5, 1.5 + Math.random()),
          spin: 0,
          under: 0,
        }
      }
      const { fall, figure } = rider
      figure.scale.setScalar(SCALE * size)
      if (fall) {
        fall.speed.y -= 16 * elapsed
        fall.at.addScaledVector(fall.speed, elapsed)
        fall.spin -= 7 * elapsed
        const sunk = fall.at.y < BASE - 1
        if (sunk) fall.under += elapsed
        figure.position.copy(fall.at)
        figure.quaternion.setFromAxisAngle(toCamera, fall.spin)
        figure.visible = !sunk
        // Back on the board once the water has swallowed them for a moment
        if (fall.under > 1.1) rider.fall = undefined
      } else {
        figure.position.copy(rider.deck.position)
        figure.quaternion.setFromRotationMatrix(basis)
        figure.visible = size > 0.02
      }
    }
    // From here on, x, row, swing, here and forward are those of the surfer the label follows

    // The line the board leaves behind: it stays on the water, which runs back along the wave
    sinceMark += elapsed
    for (const mark of marks) {
      mark.x -= SPEED * elapsed
      mark.age += elapsed
    }
    if (sinceMark > 0.035 && !lead.fall && !still) {
      sinceMark = 0
      const mark = marks.pop()!
      Object.assign(mark, { x: x - 0.9 * SCALE, row, age: 0 })
      marks.unshift(mark)
    }
    marks.forEach((mark, i) => {
      locate(mark.x, mark.row, a)
      const fade = clamp(1 - mark.age / 0.7, 0, 1) * 0.95 * (1 - shut) // no line on foam
      trailAt.setXYZ(i * 2, a.x, a.y + 0.03, a.z + 0.07)
      locate(mark.x, mark.row + 0.04, b)
      trailAt.setXYZ(i * 2 + 1, b.x, b.y + 0.03, b.z + 0.07)
      trailTone.setW(i * 2, fade)
      trailTone.setW(i * 2 + 1, fade)
    })
    trailAt.needsUpdate = trailTone.needsUpdate = true

    if (!still) {
      const busy = 1.1 + 0.4 * rough
      // Blown back off the top of the wave where the lip is throwing
      for (let k = Math.random() < elapsed * 26 * busy ? 1 : 0; k > 0; k--) {
        locate(lerp(landing, RIGHT, Math.random()), 3.6, a)
        emit(a.x, a.y, a.z, -0.6 - Math.random(), 1.4 + Math.random() * 2 * busy, -2 - Math.random() * 2.5, 0.9)
      }
      // Thrown up where the lip lands
      for (let k = Math.random() < elapsed * 38 * busy ? 1 : 0; k > 0; k--) {
        locate(clamp(landing + (Math.random() - 0.4) * 1.2, LEFT, RIGHT), 3, a)
        emit(a.x, Math.max(a.y, 0.1), a.z, (Math.random() - 0.5) * 1.6, 2 + Math.random() * 3 * busy, 0.4 + Math.random() * 2, 0.7)
      }
      // Off the tail of the board, and a fan of it at the top of each turn
      const top = swing > 0.82
      if (!lead.fall && Math.random() < elapsed * (top ? 90 : 14) * busy) {
        const kick = top ? 1 : 0.35
        emit(
          here.x - forward.x * 0.9,
          here.y - forward.y * 0.9 + 0.1,
          here.z - forward.z * 0.9,
          -2.2 - Math.random() * 2,
          (2 + Math.random() * 3.4) * kick,
          (-1.5 - Math.random() * 2) * kick,
          0.6
        )
      }
    }
    drops.forEach((drop, i) => {
      if (drop.life <= 0) return
      drop.life -= elapsed
      drop.vy -= 9 * elapsed
      dropAt.setXYZ(
        i,
        dropAt.getX(i) + (drop.vx - SPEED * 0.25) * elapsed,
        dropAt.getY(i) + drop.vy * elapsed,
        dropAt.getZ(i) + drop.vz * elapsed
      )
      dropTone.setXYZW(i, foamTone.r, foamTone.g, foamTone.b, clamp(drop.life / drop.span, 0, 1) * 0.85)
      if (drop.life <= 0) dropAt.setY(i, -999)
    })
    dropAt.needsUpdate = dropTone.needsUpdate = true

    // The label rides above the surfer's head
    a.copy(lead.figure.position).addScaledVector(UP, 2 * SCALE).project(camera)
    tag.style.transform = `translate(${((a.x + 1) / 2) * width}px, ${((1 - a.y) / 2) * tall}px) translate(-50%, -100%)`
    tag.style.opacity = lead.figure.visible ? "1" : "0"

    renderer.render(scene, camera)
  }

  // The view always fits the whole block, with room above it for the biggest wave
  const corners = [LEFT, RIGHT].flatMap((x) => [BACK, FRONT].flatMap((z) => [BASE, 4.1].map((y) => new Vector3(x, y, z))))
  function fit() {
    width = Math.max(canvas.clientWidth, 1)
    tall = Math.max(canvas.clientHeight, 1)
    const ratio = Math.min(devicePixelRatio, width < 500 ? 1.5 : 2)
    renderer.setPixelRatio(ratio)
    renderer.setSize(width, tall, false)
    material.spray.size = 4 * ratio
    const seen = corners.map((corner) => corner.clone().applyMatrix4(camera.matrixWorldInverse))
    const xs = seen.map((v) => v.x)
    const ys = seen.map((v) => v.y)
    const cx = (Math.min(...xs) + Math.max(...xs)) / 2
    const cy = (Math.min(...ys) + Math.max(...ys)) / 2
    const halfW = Math.max((Math.max(...xs) - Math.min(...xs)) / 2, ((Math.max(...ys) - Math.min(...ys)) / 2) * (width / tall))
    const halfH = halfW * (tall / width)
    Object.assign(camera, { left: cx - halfW, right: cx + halfW, top: cy + halfH, bottom: cy - halfH })
    camera.updateProjectionMatrix()
    draw(0)
  }

  let frame = 0
  let last = 0
  let onScreen = false
  const tick = (now: number) => {
    frame = requestAnimationFrame(tick)
    const elapsed = clamp((now - last) / 1000, 0, 0.05)
    last = now
    settle(Math.min(1, elapsed * 2.6))
    time += elapsed
    run += elapsed * SPEED
    draw(elapsed)
  }
  const sync = () => {
    cancelAnimationFrame(frame)
    frame = 0
    if (onScreen && !still) {
      last = performance.now()
      frame = requestAnimationFrame(tick)
    } else {
      draw(0)
    }
  }

  build()
  const sized = new ResizeObserver(fit)
  sized.observe(canvas)
  fit()

  return {
    set(next: SeaState) {
      wanted = { ...next }
      if (wanted.review) for (const rider of riders) rider.fall = undefined
      if (still || !onScreen) {
        settle(1)
        draw(0)
      }
    },
    visible(on: boolean) {
      onScreen = on
      sync()
    },
    dispose() {
      cancelAnimationFrame(frame)
      sized.disconnect()
      water.geometry.dispose()
      block.geometry.dispose()
      cap.geometry.dispose()
      bubbleShape.dispose()
      dotMap.dispose()
      floorShape.dispose()
      bulkShape.dispose()
      bulk.material.dispose()
      shapes.forEach((shape) => shape.dispose())
      sprayShape.dispose()
      trailShape.dispose()
      Object.values(material).forEach((item) => item.dispose())
      renderer.dispose()
    },
  }
}
