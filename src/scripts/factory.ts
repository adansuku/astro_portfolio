import {
  AmbientLight,
  BoxGeometry,
  BufferGeometry,
  CapsuleGeometry,
  DirectionalLight,
  DoubleSide,
  Float32BufferAttribute,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  OrthographicCamera,
  PlaneGeometry,
  Scene,
  ShadowMaterial,
  SphereGeometry,
  TorusGeometry,
  Vector3,
  WebGLRenderer,
} from "three"

/**
 * A small simulation of nova-factory: tickets come in at one place and are dealt out to the
 * lanes. Every lane is a thread that takes a ticket through plan, code and review; all lanes
 * end in a merge request into one branch. Doubtful tasks go to a person.
 */

export type LogEvent = "thread" | "ticket" | "planned" | "coded" | "approved" | "doubt" | "person" | "merged"

interface Options {
  canvas: HTMLCanvasElement
  /** Elements placed over the scene: where tickets come in, the three steps, the merge request, the person */
  labels: Record<"ticket" | "plan" | "code" | "review" | "merge" | "person", HTMLElement>
  /** Creates the tag that follows a task the visitor named */
  createTag: (name: string) => HTMLElement
  onLog: (event: LogEvent, task: number, name?: string) => void
  /** A task the visitor named has been merged */
  onDone: (name: string) => void
}

type Step = Generator<void, void, number>

const LANES = [-0.8, 0.8, -2.4, 2.4]
const START_LANES = 2
// One way in for every ticket, mirrored by the one way out
const IN_START = -9.3
const IN_X = -8.8
const SOURCE_X = -8
const FAN_FROM = -7.7
const FAN_TO = -5.5
const STATIONS = [-4.2, -1.4, 1.4]
const WAIT_X = 2.6
const MERGE_X = 5.4
const END_X = 7.4
const DESK = new Vector3(0.6, 0.35, 5)
const BELT_Y = 0.35
const TICKET_Y = BELT_Y + 0.07

const ease = (t: number) => t * t * (3 - 2 * t)
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const part = (x: number, from: number, to: number) => ease(Math.min(Math.max((x - from) / (to - from), 0), 1))
/** Lanes fan out from the source, run straight and then converge on the shared branch, like a git graph */
const laneZ = (z: number, x: number) => z * part(x, FAN_FROM, FAN_TO) * (1 - part(x, WAIT_X, MERGE_X - 0.6))

function* tween(duration: number, update: (t: number) => void): Step {
  let elapsed = 0
  while (elapsed < duration) {
    elapsed += yield
    update(Math.min(elapsed / duration, 1))
  }
}

/** Runs a step and checks something after each of its frames */
function* watch(step: Step, check: () => void): Step {
  let result = step.next()
  while (!result.done) {
    check()
    result = step.next(yield)
  }
}

function beltGeometry(z: number, from: number, to: number) {
  const segments = 48
  const half = 0.5
  const positions: number[] = []
  const indices: number[] = []
  for (let i = 0; i <= segments; i++) {
    const x = lerp(from, to, i / segments)
    const cz = laneZ(z, x)
    positions.push(x, BELT_Y, cz - half, x, BELT_Y, cz + half, x, 0, cz - half, x, 0, cz + half)
    if (i === segments) continue
    const a = i * 4
    const b = a + 4
    indices.push(a, a + 1, b, a + 1, b + 1, b) // top
    indices.push(a + 1, a + 3, b + 1, a + 3, b + 3, b + 1) // front
    indices.push(a, b, a + 2, a + 2, b, b + 2) // back
  }
  for (const e of [0, segments * 4]) indices.push(e, e + 1, e + 2, e + 1, e + 3, e + 2) // ends
  const geometry = new BufferGeometry()
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  return geometry
}

export function mountFactory({ canvas, labels, createTag, onLog, onDone }: Options) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true })
  renderer.shadowMap.enabled = true

  const scene = new Scene()
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 100)

  const ambient = new AmbientLight(0xffffff, 1.4)
  const sun = new DirectionalLight(0xffffff, 2.4)
  sun.position.set(-4, 12, 7)
  sun.castShadow = true
  sun.shadow.mapSize.set(2048, 2048)
  sun.shadow.normalBias = 0.05
  Object.assign(sun.shadow.camera, { left: -11, right: 11, top: 9, bottom: -9 })
  scene.add(ambient, sun)

  const material = {
    belt: new MeshStandardMaterial({ roughness: 0.9, flatShading: true, side: DoubleSide }),
    frame: new MeshStandardMaterial({ roughness: 0.6 }),
    head: new MeshStandardMaterial({ roughness: 0.4 }),
    paper: new MeshStandardMaterial({ roughness: 0.8 }),
    work: new MeshStandardMaterial({ color: 0xfacc15, emissive: 0xfacc15, emissiveIntensity: 0.35, roughness: 0.5 }),
    doubt: new MeshStandardMaterial({ color: 0xf87171, emissive: 0xf87171, emissiveIntensity: 0.3, roughness: 0.5 }),
    scan: new MeshBasicMaterial({ color: 0xfacc15, transparent: true, opacity: 0.35, side: DoubleSide }),
    shadow: new ShadowMaterial({ opacity: 0.3 }),
  }
  const geometry = {
    post: new BoxGeometry(0.12, 1.5, 0.12),
    beam: new BoxGeometry(0.16, 0.14, 1.42),
    head: new BoxGeometry(0.42, 0.34, 0.42),
    tip: new BoxGeometry(0.14, 0.2, 0.14),
    scan: new PlaneGeometry(0.8, 0.9),
    paper: new BoxGeometry(0.95, 0.09, 0.68),
    line: new BoxGeometry(0.62, 0.05, 0.08),
    block: new BoxGeometry(0.2, 0.2, 0.2),
    ring: new TorusGeometry(1, 0.11, 12, 40),
    desk: new BoxGeometry(2.6, 0.35, 1.5),
    body: new CapsuleGeometry(0.26, 0.5, 6, 16),
    face: new SphereGeometry(0.24, 20, 16),
    floor: new PlaneGeometry(60, 60),
  }
  const beltGeometries: BufferGeometry[] = []

  const add = (parent: Group | Scene, geo: BufferGeometry, mat: Mesh["material"], x = 0, y = 0, z = 0) => {
    const mesh = new Mesh(geo, mat)
    mesh.position.set(x, y, z)
    mesh.castShadow = mesh.receiveShadow = true
    parent.add(mesh)
    return mesh
  }

  const floor = add(scene, geometry.floor, material.shadow)
  floor.rotation.x = -Math.PI / 2
  floor.castShadow = false

  // Lanes: a belt and three machines each
  const lanes = LANES.map((z) => {
    const group = new Group()
    const belt = beltGeometry(z, FAN_FROM - 0.1, MERGE_X)
    beltGeometries.push(belt)
    add(group, belt, material.belt)
    const heads = STATIONS.map((x) => {
      add(group, geometry.post, material.frame, x, 0.75 + 0.1, z - 0.65)
      add(group, geometry.post, material.frame, x, 0.75 + 0.1, z + 0.65)
      add(group, geometry.beam, material.frame, x, 1.6, z)
      const head = new Group()
      head.position.set(x, 1.5, z)
      add(head, geometry.head, material.head)
      add(head, geometry.tip, material.work, 0, -0.24)
      group.add(head)
      return head
    })
    const scan = add(group, geometry.scan, material.scan, STATIONS[2], 0.85, z)
    scan.rotation.y = Math.PI / 2
    scan.castShadow = scan.receiveShadow = false
    scan.visible = false
    group.visible = false
    scene.add(group)
    return { z, group, heads, scan, open: false, busy: [false, false, false], nextSpawn: 0 }
  })
  type Lane = (typeof lanes)[number]

  // The source: one belt and one gate that every ticket comes through
  const inlet = beltGeometry(0, IN_START, FAN_FROM + 0.1)
  beltGeometries.push(inlet)
  add(scene, inlet, material.belt)
  const gate = add(scene, geometry.ring, material.frame, SOURCE_X, 0.75, 0)
  gate.rotation.y = Math.PI / 2

  // Shared branch
  const trunk = beltGeometry(0, MERGE_X - 0.1, END_X + 0.4)
  beltGeometries.push(trunk)
  add(scene, trunk, material.belt)
  const ring = add(scene, geometry.ring, material.frame, MERGE_X, 0.75, 0)
  ring.rotation.y = Math.PI / 2

  // The person who decides on doubtful tasks
  add(scene, geometry.desk, material.belt, DESK.x, 0.175, DESK.z)
  const person = new Group()
  person.position.set(DESK.x - 0.85, 0.35, DESK.z)
  add(person, geometry.body, material.head, 0, 0.5)
  add(person, geometry.face, material.paper, 0, 1.2)
  scene.add(person)

  const running = new Set<Step>()
  const run = (step: Step) => {
    step.next()
    running.add(step)
  }

  let nextTask = 1
  let doubts = 0
  let deskBusy = false
  let mergeBusy = false
  let sourceBusy = false
  let clock = 0
  const queue: (string | undefined)[] = []
  const tags = new Map<HTMLElement, Group>()

  function* openLane(lane: Lane): Step {
    lane.open = true
    lane.group.visible = true
    yield* tween(0.7, (t) => (lane.group.scale.y = Math.max(ease(t), 0.001)))
  }

  function* life(lane: Lane, task: number, name?: string): Step {
    // One ticket at a time lands on the source
    while (sourceBusy) yield
    sourceBusy = true

    const ticket = new Group()
    scene.add(ticket)
    const paper = add(ticket, geometry.paper, material.paper)
    const pos = ticket.position
    pos.set(IN_X, 3, 0)
    const tag = name ? createTag(name) : undefined
    if (tag) tags.set(tag, ticket)

    const moveTo = (x: number, speed = 2.6) => {
      const from = pos.x
      return tween((x - from) / speed, (t) => {
        pos.x = lerp(from, x, ease(t))
        pos.z = laneZ(lane.z, pos.x)
      })
    }
    const hop = (to: Vector3) => {
      const from = pos.clone()
      return tween(1, (t) => {
        pos.lerpVectors(from, to, ease(t))
        pos.y += Math.sin(Math.PI * t) * 1.8
      })
    }

    yield* tween(0.45, (t) => (pos.y = lerp(3, TICKET_Y, t * t)))
    onLog("ticket", task, name)

    // Through the gate and out to its lane; the source is free as soon as the ticket is clear of it
    yield* watch(moveTo(STATIONS[0]), () => {
      if (pos.x > SOURCE_X) sourceBusy = false
    })
    sourceBusy = false

    // Plan: write the list
    const lines = [-0.2, 0, 0.2].map((z) => {
      const line = add(ticket, geometry.line, material.work, 0, 0.065, z)
      line.scale.x = 0.001
      return line
    })
    yield* tween(1.6, (t) => {
      const i = Math.min(Math.max(Math.floor(t * 3), 0), 2)
      lines.forEach((line, n) => {
        line.scale.x = Math.min(Math.max(t * 3 - n, 0.001), 1)
        line.position.x = -0.31 * (1 - line.scale.x)
      })
      lane.heads[0].position.x = STATIONS[0] + lerp(-0.25, 0.25, (t * 3) % 1)
      lane.heads[0].position.z = lane.z + lines[i].position.z
      lane.heads[0].position.y = 1.15
    })
    lane.heads[0].position.set(STATIONS[0], 1.5, lane.z)
    onLog("planned", task, name)

    // Code: stack blocks on the plan
    while (lane.busy[1]) yield
    lane.busy[1] = true
    lane.busy[0] = false
    yield* moveTo(STATIONS[1])
    const blocks: Mesh[] = []
    const total = 9
    yield* tween(2.8, (t) => {
      while (blocks.length < Math.min(Math.floor(t * total) + 1, total)) {
        const n = blocks.length
        const x = ((n % 3) - 1) * 0.27
        const z = n < 6 ? (Math.floor(n / 3) - 0.5) * 0.3 : 0
        blocks.push(add(ticket, geometry.block, material.work, x, n < 6 ? 0.17 : 0.38, z))
      }
      const beat = (t * total) % 1
      blocks[blocks.length - 1].scale.setScalar(Math.min(beat * 3 + 0.2, 1))
      lane.heads[1].position.y = 1.5 - Math.sin(Math.PI * beat) * 0.35
    })
    blocks.forEach((block) => block.scale.setScalar(1))
    lane.heads[1].position.y = 1.5
    onLog("coded", task, name)

    // Review: scan it, and leave anything uncertain to a person
    while (lane.busy[2]) yield
    lane.busy[2] = true
    lane.busy[1] = false
    yield* moveTo(STATIONS[2])
    lane.scan.visible = true
    yield* tween(1.7, (t) => {
      const x = Math.sin(t * Math.PI * 2) * 0.5
      lane.scan.position.x = STATIONS[2] + x
      lane.heads[2].position.x = STATIONS[2] + x
    })
    lane.scan.visible = false
    lane.heads[2].position.x = STATIONS[2]

    if (!name && ++doubts % 5 === 3 && !deskBusy) {
      deskBusy = true
      onLog("doubt", task, name)
      blocks.forEach((block) => (block.material = material.doubt))
      yield* hop(new Vector3(DESK.x + 0.45, DESK.y + 0.07, DESK.z))
      yield* tween(2.6, (t) => (person.rotation.z = -Math.sin(t * Math.PI) * 0.22))
      blocks.forEach((block) => (block.material = material.work))
      onLog("person", task, name)
      yield* hop(new Vector3(STATIONS[2], TICKET_Y, lane.z))
      deskBusy = false
    } else {
      onLog("approved", task, name)
    }

    // Merge: one at a time into the shared branch
    while (mergeBusy) yield
    mergeBusy = true
    lane.busy[2] = false
    yield* moveTo(MERGE_X)
    ring.material = material.work
    yield* tween(0.7, (t) => ring.scale.setScalar(1 + Math.sin(t * Math.PI) * 0.16))
    ring.material = material.frame
    mergeBusy = false
    onLog("merged", task, name)
    if (name) onDone(name)
    yield* moveTo(END_X)
    yield* tween(0.4, (t) => ticket.scale.setScalar(1 - t * 0.999))

    scene.remove(ticket)
    paper.clear()
    if (tag) {
      tags.delete(tag)
      tag.remove()
    }
  }

  const spawn = (lane: Lane, name?: string) => {
    lane.busy[0] = true
    lane.nextSpawn = clock + 3 + ((nextTask * 7) % 4) * 0.6
    run(life(lane, nextTask++, name))
  }

  /** Asked for by the visitor: opens a new thread while there is room, then queues */
  const launch = (name?: string) => {
    const closed = lanes.find((lane) => !lane.open)
    if (!closed) {
      if (name) queue.unshift(name)
      else queue.push(name)
      return
    }
    run(openLane(closed))
    onLog("thread", nextTask, name)
    spawn(closed, name)
  }

  const advance = (dt: number) => {
    clock += dt
    for (const lane of lanes) {
      if (!lane.open || lane.busy[0]) continue
      if (queue.length) spawn(lane, queue.shift())
      else if (clock >= lane.nextSpawn) spawn(lane)
    }
    for (const step of running) if (step.next(dt).done) running.delete(step)
  }

  // Camera: fixed isometric view that always fits the whole scene
  const corners = [IN_START - 0.2, END_X + 0.6].flatMap((x) =>
    [-3.1, 3.1].flatMap((z) => [0, 2.1].map((y) => new Vector3(x, y, z)))
  )
  // Room for the desk and the label under it
  corners.push(new Vector3(DESK.x - 1.3, -1.2, DESK.z + 0.8), new Vector3(DESK.x + 1.3, -1.2, DESK.z + 0.8))
  const target = new Vector3(0.6, 0, 0.6)
  let width = 1
  let height = 1
  let turn = 0
  let turnTarget = 0

  const aim = () => {
    const angle = 0.62 + turn
    camera.position.set(target.x + Math.sin(angle) * 20, 15, target.z + Math.cos(angle) * 20)
    camera.lookAt(target)
    camera.updateMatrixWorld()
  }

  const fit = () => {
    const box = canvas.parentElement!.getBoundingClientRect()
    width = Math.max(box.width, 1)
    height = Math.max(box.height, 1)
    renderer.setPixelRatio(Math.min(devicePixelRatio, width < 500 ? 1.5 : 2))
    renderer.setSize(width, height, false)
    aim()
    const view = corners.map((corner) => corner.clone().applyMatrix4(camera.matrixWorldInverse))
    const xs = view.map((v) => v.x)
    const ys = view.map((v) => v.y)
    const cx = (Math.min(...xs) + Math.max(...xs)) / 2
    const cy = (Math.min(...ys) + Math.max(...ys)) / 2
    const halfW = Math.max((Math.max(...xs) - Math.min(...xs)) / 2, ((Math.max(...ys) - Math.min(...ys)) / 2) * (width / height))
    const halfH = halfW * (height / width)
    Object.assign(camera, { left: cx - halfW, right: cx + halfW, top: cy + halfH, bottom: cy - halfH })
    camera.updateProjectionMatrix()
  }

  const projected = new Vector3()
  const place = (label: HTMLElement, x: number, y: number, z: number, below = false) => {
    projected.set(x, y, z).project(camera)
    const left = ((projected.x + 1) / 2) * width
    const top = ((1 - projected.y) / 2) * height
    label.style.transform = `translate(${left}px, ${top}px) translate(-50%, ${below ? 0 : -100}%)`
  }

  const render = () => {
    turn += (turnTarget - turn) * 0.06
    aim()
    const back = Math.min(...lanes.filter((lane) => lane.open).map((lane) => lane.z))
    place(labels.ticket, SOURCE_X, 2.05, 0)
    place(labels.plan, STATIONS[0], 1.9, back)
    place(labels.code, STATIONS[1], 1.9, back)
    place(labels.review, STATIONS[2], 1.9, back)
    place(labels.merge, MERGE_X, 2.05, 0)
    place(labels.person, DESK.x, -0.45, DESK.z + 0.75, true)
    for (const [tag, ticket] of tags) place(tag, ticket.position.x, ticket.position.y + 0.8, ticket.position.z)
    renderer.render(scene, camera)
  }

  const setTheme = (dark: boolean) => {
    material.belt.color.set(dark ? 0x39435c : 0xcfd3dd)
    material.frame.color.set(dark ? 0x6b7693 : 0x8d95a8)
    material.head.color.set(dark ? 0xe5e7eb : 0x374151)
    material.paper.color.set(dark ? 0xf9fafb : 0xffffff)
    material.shadow.opacity = dark ? 0.45 : 0.14
    render()
  }

  lanes.slice(0, START_LANES).forEach((lane, i) => {
    lane.open = lane.group.visible = true
    lane.nextSpawn = i * 1.4
  })

  let frame = 0
  let last = 0
  const loop = (now: number) => {
    frame = requestAnimationFrame(loop)
    // The first frame after a pause can carry a time just before the one noted on resuming
    advance(Math.min(Math.max((now - last) / 1000, 0), 0.05))
    last = now
    render()
  }

  fit()
  return {
    launch,
    setTheme,
    /** Moves the simulation forward without drawing, so the first frame is already busy */
    skip(seconds: number) {
      for (let t = 0; t < seconds; t += 1 / 30) advance(1 / 30)
      render()
    },
    play() {
      if (frame) return
      last = performance.now()
      frame = requestAnimationFrame(loop)
    },
    pause() {
      cancelAnimationFrame(frame)
      frame = 0
    },
    lean(amount: number) {
      turnTarget = amount * 0.14
    },
    resize() {
      const leaning = turn
      turn = 0
      fit()
      turn = leaning
      render()
    },
    dispose() {
      cancelAnimationFrame(frame)
      tags.forEach((_, tag) => tag.remove())
      Object.values(geometry).forEach((item) => item.dispose())
      beltGeometries.forEach((item) => item.dispose())
      Object.values(material).forEach((item) => item.dispose())
      renderer.dispose()
    },
  }
}
