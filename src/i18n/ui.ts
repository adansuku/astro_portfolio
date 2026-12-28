// Each language under its own name, in the order the menu shows them
export const languages = {
  es: "Español",
  en: "English",
};

export const defaultLang = "en";

export const ui = {
  en: {
    "layout.title": "Adán González | AI Engineer with 10+ years in Ruby on Rails",
    "layout.description":
      "AI Engineer with 10+ years of experience in Ruby on Rails. AI agents, backend and cloud: Rails, .NET, Python, PHP and AWS.",
    "nav.experience": "Experience",
    "nav.projects": "Projects",
    "nav.about": "About Me",
    "nav.contact": "Contact",
    "nav.email": "adangrx@gmail.com",
    "about.title": "About Me",
    factory: {
      alt: "3D animation of an assembly line where AI agents take several tasks at once from ticket to merge request: they plan, code, review and merge",
      caption: "Simulation of how nova-factory works. It doesn’t show real data, and what you type isn’t sent anywhere.",
      inputLabel: "Launch your own task into the factory",
      placeholder: "e.g. upgrade to Rails 8",
      launch: "Launch task",
      play: "Play",
      pause: "Pause",
      task: "Task {n}",
      quote: "“{text}”",
      done: "{task} went from ticket to merge request and is merged into development.",
      doneCta: "Shall we talk?",
      labels: { ticket: "Ticket", plan: "Plan", code: "Code", review: "Review", merge: "Merge request", person: "A person decides" },
      log: {
        thread: "new thread opened",
        ticket: "ticket in",
        planned: "plan ready",
        coded: "code written",
        approved: "review passed",
        doubt: "not sure, over to a person",
        person: "approved by a person",
        merged: "MR merged into development",
      },
    },
    numbers: [
      { value: "10+", label: "years building products with Ruby on Rails" },
      { value: "49", label: "tasks delivered with AI agents on a single project, each with its tests and review" },
      { value: "−81%", label: "CI/CD pipeline time: from 45 to 8⁠–⁠9 minutes" },
      { value: "20+", label: "third-party REST APIs integrated into one product" },
    ],
    novaspec: {
      open: "The open-source version is on GitHub, under the MIT licence. Install it with:",
      code: "Code on GitHub",
      copy: "Copy",
      copied: "Copied",
      docs: "Documentation",
      lead: "The framework I created to take work from ticket to merge request with AI agents, always under human control.",
      text: "It guides agents through closed requirements, test-first planning, automated guardrails and independent review. Its nova-factory command uses multiple threads to launch several tasks at once: in each one, an agent plans, another codes, another reviews and another merges into the development branch. Anything uncertain is left to a person, and no agent deploys.",
      facts: [
        { value: "1 → N", label: "From one ticket at a time to as many in parallel as you launch" },
      ],
    },
    "contact.title": "Let’s talk",
    "contact.text": "Write to me if you want to talk about AI agents, Rails or how to modernize a platform.",
    "contact.cta": "Send me an email",
    "about.photoAlt": "Adán next to his van",
    "about.outside": "Outside work",
    "about.surf": {
      title: "Curiosity and creativity",
      saying: "A smooth sea never made a skilled sailor.",
      twist: "AI is no different.",
      intro: "An AI model is like the sea: it has power to spare, but on its own that takes you nowhere. A fair few wipeouts taught me what it takes to surf it. Switch each one off and watch what happens to the wave.",
      made: "Built with Three.js. There is no 3D model behind it: the wave is worked out on every frame.",
      built: "This is how novaspec works",
      switches: {
        context: {
          name: "Context",
          text: "The agent gets only what it needs for the task, not the whole repository. Without it, the sea gets choppy.",
        },
        spec: {
          name: "Specification",
          text: "The requirements are closed before any code is written (spec-driven development). Without it, the wave closes out and there is no wall left to ride.",
        },
        review: {
          name: "Review",
          text: "Another agent reviews the work, and a person decides anything doubtful. Without it, nobody prevents the fall.",
        },
        parallel: {
          name: "Parallel work",
          text: "With the rest in place, several tasks move forward at once. Without it, they go one at a time.",
        },
      },
      states: {
        good: {
          title: "Good waves.",
          text: "Context, specification and review: several agents work at once and the result arrives clean.",
        },
        solo: {
          title: "Good waves.",
          text: "All in order, but the tasks go one at a time.",
        },
        context: {
          title: "Choppy sea.",
          text: "Without context, the agent fills the gaps as best it can.",
        },
        spec: {
          title: "Closed-out wave.",
          text: "Without a specification, the agent has to guess what you wanted.",
        },
        review: {
          title: "Wipeouts.",
          text: "Without review, mistakes get all the way to the end and nobody sees them.",
        },
        wild: {
          title: "Hallucinating.",
          text: "With no guidance, the model makes up what it is missing.",
        },
      },
    },
    "about.life": [
      { icon: "surf", label: "Surfing" },
      { icon: "van", label: "Van life" },
      { icon: "music", label: "Music" },
      { icon: "game", label: "Game development" },
      { icon: "family", label: "Family" },
    ],
    "about.role": "AI Engineer with 10+ years in Ruby on Rails",
    "about.me":
      "I build products that scale and that another team can maintain. <strong>Ruby on Rails</strong> is my speciality, though I also work with C#/.NET, Python, PHP and React when the project calls for it. Right now I'm deep into <strong>AI agents, MCP servers and RAG</strong>, and I have a <strong>Master's in Artificial Intelligence</strong>.",
    "about.hey": "Hey, I'm Adán",
    "about.contact": "Contact me",
    "about.linkedin": "Linkedin",
    "about.myself": `
        <p>
        I did a <strong>Master's in Artificial Intelligence</strong>: machine learning, agent and sub-agent architectures, skills orchestration and how to run work in parallel.
        </p>
        <p>
        Rails is what I know best. What I learned there comes with me to <strong>any stack</strong>: clean architecture, tests and code someone else can maintain.
        </p>
        <p>
        I love mentoring, and I have experience <strong>mentoring teams</strong>.
        </p>`,
    "about.experience": [
      {
        date: "Jan 2025 – Present",
        title: "AI Engineering Manager",
        company: "Libnova",
        summary:
          "Mentored the team in Git, SOLID and clean architecture until each person could deploy on their own. Took releases from FTP to continuous deployment, improved the platform's services and brought AI into daily work with novaspec, my framework for development with agents.",
      },
      {
        date: "2024 (Two contracts)",
        title: "Solutions Architect → Senior Ruby on Rails Engineer",
        company: "Invoke (Temporal)",
        summary:
          "Designed a production document pipeline with LLMs (GPT-4o, Claude and Ollama) on AWS Lambda, and an API proxy with Rails, Python and AWS SQS.",
      },
      {
        date: "2021 – 2024",
        title: "Senior Ruby on Rails Engineer",
        company: "ClickDimensions",
        summary:
          "Led the Rails 3 to 5 upgrade of a multi-tenant marketing SaaS serving thousands of customers, with Microsoft as technology partner.",
      },
      {
        date: "2019 – 2021",
        title: "Ruby on Rails Engineer",
        company: "Beruby España",
        summary:
          "Moved a high-traffic cashback app to React Native in two months and integrated 20+ third-party REST APIs.",
      },
      {
        date: "2011 – 2019",
        title: "Earlier roles",
        company: "2Bedigital, Bytefy (freelance), Fu International / Sitel",
        summary:
          "E-commerce stores with Rails and Solidus, full-stack Rails and PHP projects as a freelancer and, at the start, technical instructor.",
      },
    ],
    "about.link": "/CV_Adan.pdf",
    "about.cv": "CV",
    "about.education": [
      {
        date: "Completed",
        title: "AI Master – The Big School Academy / Universidad Isabel I",
        description: "",
      },
      {
        date: "Completed",
        title: "Bachelor Computer Engineer – UNED",
        description: "",
      },
      {
        date: "Completed",
        title: "Higher Tech. – DAM (Official Education)",
        description: "",
      },
    ],
    "stack.legend": "Highlighted: what I use most.",
    "stack.groups": [
      { name: "Agents", core: "Claude Code, sub-agents and skills, MCP servers", also: "spec-driven development, guardrails, agent-to-agent review" },
      { name: "LLMs", core: "RAG, embeddings, Anthropic, OpenAI", also: "Qdrant, Ollama, OpenRouter" },
      { name: "Backend", core: "Ruby on Rails 8, Sidekiq, RSpec", also: "C#, .NET, Python, FastAPI, PHP, TypeScript" },
      { name: "Frontend", core: "Hotwire, React, Tailwind CSS", also: "React Native, Angular" },
      { name: "Cloud", core: "AWS (Lambda, S3, SQS), Docker, GitLab CI", also: "Ansible, GitHub Actions, Terraform, Kubernetes, Prometheus, Grafana" },
      { name: "Data", core: "PostgreSQL, MySQL, Redis", also: "MongoDB, DynamoDB, OpenSearch, Elasticsearch" },
    ],
    "exp.title": "My Experience as a Software Engineer",
    "built.title": "Look at what I've built",
    "projects.filterLabel": "Filter projects by topic",
    "projects.filters": { all: "All", ai: "AI", rails: "Rails", cloud: "Cloud", other: "Other stacks" },
    "projects.count": "Showing {n} projects",
    "projects.more": "More work",
    "projects.preview": "Preview",
    "projects.code": "Code",
    "projects.before": "Before",
    "projects.agents": "AI agents",
    "projects.after": "After",
    own: [
      {
        name: "Analytics with AI",
        company: "For a marketing agency",
        title: "A marketing analytics platform rewritten in Rails 8",
        description:
          "It brings together each client's data from Google Ads, Google Analytics, Meta, Shopify and PrestaShop. It writes reports and insights with AI, and has a chat that answers questions about the data using RAG. Hotwire on the frontend, Sidekiq for the syncs, and a JSON API on the same code.",
        before: "Node, Express, Prisma and React",
        after: "One Rails 8 monolith with AI",
        tags: ["rails", "rag", "llm", "rspec", "docker"],
        topics: ["ai", "rails"],
      },
      {
        name: "Water network + MCP",
        company: "Master's final project",
        title: "A public water network's losses, queryable from Claude",
        description:
          "A Rails platform for the technicians of a public water network. It imports the SCADA readings and the municipal billing, cross-checks them and works out the losses. It classifies signals with AI, detects anomalies in consumption and draws the network as a graph. I added an MCP server so the data can be queried from Claude.",
        before: "SCADA CSV files and billing PDFs",
        after: "Water losses per town",
        tags: ["rails", "mcp", "llm", "rspec", "docker"],
        topics: ["ai", "rails"],
      },
      {
        name: "School shop",
        company: "For a school",
        title: "A private online shop built with nova-spec",
        description:
          "A school's private shop: families buy books per year group, uniforms, lunch tickets and trip instalments, and pay online. I built it with nova-spec, task by task, each with its own spec, tests and review before merging. Rails 8, Hotwire, Sidekiq and Docker.",
        before: "A specification",
        after: "Nearly 50 tasks delivered with nova-spec",
        tags: ["rails", "novaspec", "agents", "rspec", "docker"],
        topics: ["ai", "rails"],
      },
    ],
    projects: [
      {
        name: "Rails 3 → 5",
        title: "Upgrading a multi-tenant SaaS from Rails 3 to Rails 5",
        description:
          "At ClickDimensions I led the move from Rails 3 to 4 and then to 5 on a marketing platform with thousands of customers, applying SOLID along the way. I also pushed the switch from Resque to Sidekiq and reworked a good part of the RSpec suite, which cut its run time considerably.",
        link: "",
        company: "ClickDimensions",
        before: "Rails 3 and Resque",
        after: "Rails 5 and Sidekiq",
        tags: ["rails", "ruby", "rspec"],
        topics: ["rails"],
      },
      {
        name: "Forge: background jobs",
        title: "Replacing a legacy processing system",
        description:
          "The previous system worked through its queue by task type, so an item could wait for everything else to finish. Forge processes each object end to end, retries failures, supports multiple instances and splits work into lanes so a long queue doesn’t block the rest. Built in .NET 10 with DDD.",
        link: "",
        company: "Libnova",
        before: "One queue, sorted by task type",
        after: "Each object, end to end",
        tags: ["dotnet", "ddd"],
        topics: ["other"],
      },
      {
        name: "Migration to AWS",
        title: "From different hostings and clouds to AWS, with automated deployments",
        description:
          "We migrated every client to AWS from different hostings and clouds, with Docker and content stored in S3. The hardest problem was mounting S3 as a file system inside containers: after a restart, uploaded files became invisible because of how mounts were propagated. With Ansible, installing, upgrading and migrating now start from a single menu, which also works on customer servers and in air-gapped environments.",
        link: "",
        company: "Libnova",
        before: "Different hostings and clouds",
        after: "Every client on AWS",
        tags: ["aws", "docker", "ansible"],
        topics: ["cloud"],
      },
      {
        name: "GitLab CI/CD",
        title: "A GitLab pipeline, from 45 minutes to under 10",
        description:
          "At Invoke the GitLab pipeline took 45 minutes. I ran the stages in parallel and reordered the tests, and it came down to 8–9 minutes, about 81% less. On the same project I added proxies and APIs, and tuned the SQS queues and the debugging tools.",
        link: "",
        github: "",
        company: "Invoke",
        before: "45 min",
        after: "8–9 min",
        // Share of the original duration, drawn to scale (8.5 / 45)
        ratio: 0.19,
        tags: ["gitlab", "rspec", "ruby", "docker", "sqs"],
        topics: ["cloud"],
      },
      {
        name: "API proxy",
        title: "Creation of an API Proxy in Python, Rails, and AWS SQS",
        description:
          "Built a high-throughput API proxy combining Ruby on Rails, Python, MongoDB, and AWS SQS, plus serverless pipelines connecting Lambda → S3 → DynamoDB with LocalStack for full local development parity. Within a two-week period, we managed to develop and deploy the solution.",
        link: "",
        company: "Invoke",
        before: "Development starts",
        after: "Deployed within two weeks",
        tags: ["python", "rails", "sqs", "ruby", "docker"],
        topics: ["rails", "other", "cloud"],
        minor: true,
      },
      {
        name: "React Native + Rails",
        title: "Migration of an Application to React Native and Rails",
        description:
          "At Beruby, led a two-month full migration of a high-traffic cashback application to React Native + Expo, integrated with the existing Rails monolith — delivered on schedule, launched to production, still running today. The migration allowed development teams to work more efficiently and scalably.",
        link: "",
        company: "Beruby",
        before: "A high-traffic cashback app",
        after: "React Native + Expo in two months",
        tags: ["react", "rails", "expo", "ruby"],
        topics: ["other", "rails"],
        minor: true,
      },
      {
        name: "OCR in Rails",
        title: "An OCR in Rails — here's how I did it",
        description:
          "Inspired by the need to optimize document scanning and analysis, I developed an application in Ruby on Rails integrated with Tesseract OCR. This tool not only manages the upload of documents using Active Storage, but also extracts text from images, turning a complex task into an efficient solution. By using Tailwind CSS for frontend styling, the application allows for seamless file handling and advanced OCR capabilities, improving productivity through automation.",
        link: "",
        github: "",
        before: "Scanned images",
        after: "Extracted text",
        tags: ["rails", "rspec", "ruby", "tailwindcss"],
        topics: ["rails"],
        minor: true,
      },
      {
        name: "Rails on ARM64",
        title: "Dockerization of a Ruby on Rails Application for ARM64 Architectures and MySQL 5.7",
        description:
          "Solved a critical cross-platform compatibility issue by building a custom Docker image for ARM64/MySQL 5.7, unblocking the entire engineering team on Apple Silicon. After exhaustive testing and adjustments, we successfully dockerized both the Ruby on Rails application and the MySQL 5.7 database for ARM64 architectures, using service emulation.",
        link: "",
        company: "ClickDimensions",
        before: "MySQL 5.7 blocked on Apple Silicon",
        after: "A custom ARM64 image",
        tags: ["docker", "rails", "ruby", "rspec"],
        topics: ["rails", "cloud"],
        minor: true,
      },
    ],
    view_more: "View more",
    "about.find":
      "<p>I am particularly excited about opportunities where strong software engineering foundations meet AI-driven development practices. I am looking for a place where I can settle my foundations, learn and grow as an engineer.</p><br><p>I am committed to finding a company that values long-term growth, provides me with professional development opportunities and allows me to contribute meaningfully to the success of its projects.</p>",
  },
  es: {
    "layout.title": "Adán González | AI Engineer con más de 10 años en Ruby on Rails",
    "layout.description":
      "AI Engineer con más de 10 años de experiencia en Ruby on Rails. Agentes de IA, backend y cloud: Rails, .NET, Python, PHP y AWS.",
    "nav.experience": "Experiencia",
    "nav.projects": "Proyectos",
    "nav.about": "Sobre mí",
    "nav.contact": "Contacto",
    "nav.email": "adangrx@gmail.com",
    "about.title": "Sobre mí",
    "about.find":
      "<p>Me entusiasman especialmente las oportunidades donde una sólida base de ingeniería de software se encuentra con prácticas de desarrollo impulsadas por IA. Busco un lugar donde asentar mis bases, aprender y crecer como ingeniero.</p><br><p>Estoy comprometido con encontrar una empresa que valore el crecimiento a largo plazo, me brinde oportunidades de desarrollo profesional y me permita contribuir de manera significativa al éxito de sus proyectos.</p>",
    factory: {
      alt: "Animación 3D de una cadena de montaje donde agentes de IA llevan varias tareas a la vez del ticket a la merge request: planifican, programan, revisan y fusionan",
      caption: "Simulación de cómo funciona nova-factory. No muestra datos reales, y lo que escribas no se envía a ningún sitio.",
      inputLabel: "Lanza tu propia tarea a la factoría",
      placeholder: "p. ej. migrar a Rails 8",
      launch: "Lanzar tarea",
      play: "Reanudar",
      pause: "Pausar",
      task: "Tarea {n}",
      quote: "«{text}»",
      done: "{task} ha ido del ticket a la merge request y ya está fusionada en desarrollo.",
      doneCta: "¿Hablamos?",
      labels: { ticket: "Ticket", plan: "Planificar", code: "Programar", review: "Revisar", merge: "Merge request", person: "Decide una persona" },
      log: {
        thread: "se abre un hilo nuevo",
        ticket: "entra el ticket",
        planned: "plan listo",
        coded: "código escrito",
        approved: "revisión superada",
        doubt: "hay dudas, pasa a una persona",
        person: "aprobada por una persona",
        merged: "MR fusionada en desarrollo",
      },
    },
    numbers: [
      { value: "10+", label: "años creando productos con Ruby on Rails" },
      { value: "49", label: "tareas entregadas con agentes de IA en un solo proyecto, cada una con sus tests y su revisión" },
      { value: "−81 %", label: "de tiempo en un pipeline de CI/CD: de 45 a 8⁠–⁠9 minutos" },
      { value: "20+", label: "APIs REST de terceros integradas en un mismo producto" },
    ],
    novaspec: {
      open: "La versión de código abierto está en GitHub, con licencia MIT. Se instala con:",
      code: "Código en GitHub",
      copy: "Copiar",
      copied: "Copiado",
      docs: "Documentación",
      lead: "El framework que creé para llevar el trabajo del ticket a la merge request con agentes de IA, siempre bajo control humano.",
      text: "Guía a los agentes con requisitos cerrados, un plan con tests primero, guardrails automáticos y revisión independiente. Su comando nova-factory usa múltiples hilos para lanzar varias tareas a la vez: en cada una, un agente planifica, otro programa, otro revisa y otro fusiona en la rama de desarrollo. Todo lo dudoso queda para una persona, y ningún agente despliega.",
      facts: [
        { value: "1 → N", label: "De un ticket a la vez a tantos en paralelo como lances" },
      ],
    },
    "contact.title": "Hablemos",
    "contact.text": "Escríbeme si quieres hablar de agentes de IA, de Rails o de cómo modernizar una plataforma.",
    "contact.cta": "Escríbeme un email",
    "about.photoAlt": "Adán junto a su furgoneta",
    "about.outside": "Fuera del trabajo",
    "about.surf": {
      title: "Curiosidad y creatividad",
      saying: "Ningún mar en calma hizo experto a un marinero.",
      twist: "Con la IA, tampoco.",
      intro: "Un modelo de IA es como el mar: le sobra fuerza, pero por sí sola no te lleva a ningún sitio. A base de caídas he descubierto qué hace falta para surfearlo. Apaga cada cosa y mira qué le pasa a la ola.",
      made: "Hecha con Three.js. No hay ningún modelo 3D detrás: la ola se calcula en cada fotograma.",
      built: "Así funciona novaspec",
      switches: {
        context: {
          name: "Contexto",
          text: "El agente recibe solo lo que necesita para la tarea, no todo el repositorio. Sin él, el mar se pica.",
        },
        spec: {
          name: "Especificación",
          text: "Los requisitos se cierran antes de escribir código (SDD). Sin ella, la ola cierra de golpe y no queda pared que surfear.",
        },
        review: {
          name: "Revisión",
          text: "Otro agente revisa el trabajo y lo dudoso lo decide una persona. Sin ella, nadie evita la caída.",
        },
        parallel: {
          name: "Paralelización",
          text: "Con lo anterior en su sitio, varias tareas avanzan a la vez. Sin ella, van de una en una.",
        },
      },
      states: {
        good: {
          title: "Buenas olas.",
          text: "Contexto, especificación y revisión: varios agentes trabajan a la vez y el resultado llega limpio.",
        },
        solo: {
          title: "Buenas olas.",
          text: "Todo en orden, pero las tareas van de una en una.",
        },
        context: {
          title: "Mar picado.",
          text: "Sin contexto, el agente rellena los huecos como puede.",
        },
        spec: {
          title: "Ola cerrada.",
          text: "Sin especificación, el agente tiene que adivinar qué querías.",
        },
        review: {
          title: "Caídas.",
          text: "Sin revisión, los errores llegan hasta el final sin que nadie los vea.",
        },
        wild: {
          title: "Alucinando.",
          text: "Sin guía, el modelo se inventa lo que le falta.",
        },
      },
    },
    "about.life": [
      { icon: "surf", label: "Surf" },
      { icon: "van", label: "Vida en furgoneta" },
      { icon: "music", label: "Música" },
      { icon: "game", label: "Desarrollo de videojuegos" },
      { icon: "family", label: "Familia" },
    ],
    "about.role": "AI Engineer con más de 10 años en Ruby on Rails",
    "about.me":
      "Hago productos que escalan y que otro equipo puede mantener. <strong>Ruby on Rails</strong> es mi especialidad, aunque también trabajo con C#/.NET, Python, PHP y React cuando el proyecto lo pide. Ahora estoy metido de lleno en <strong>agentes de IA, servidores MCP y RAG</strong>, y tengo un <strong>Máster en Inteligencia Artificial</strong>.",
    "about.hey": "Hey, soy Adán",
    "about.contact": "Contacta conmigo",
    "about.linkedin": "Linkedin",
    "about.link": "/CV_Adan_es.pdf",
    "about.cv": "CV",
    "about.myself": `
        <p>
        Hice un <strong>Máster en Inteligencia Artificial</strong>: machine learning, arquitecturas de agentes y sub-agentes, orquestación de skills y cómo paralelizar el trabajo.
        </p>
        <p>
        Rails es lo que mejor conozco. Lo que aprendí ahí me lo llevo a <strong>cualquier stack</strong>: arquitectura limpia, tests y código que otra persona pueda mantener.
        </p>
        <p>
        Me encanta hacer de mentor y tengo experiencia <strong>mentorizando equipos</strong>.
        </p>`,
    "about.experience": [
      {
        date: "Ene 2025 – Presente",
        title: "AI Engineering Manager",
        company: "Libnova",
        summary:
          "Mentoricé al equipo en Git, SOLID y arquitectura limpia hasta que cada persona despliega por su cuenta. Llevé las entregas de FTP a despliegue continuo, mejoré los servicios de la plataforma y metí la IA en el día a día con novaspec, mi framework de desarrollo con agentes.",
      },
      {
        date: "2024 (Dos contratos)",
        title: "Solutions Architect → Senior Ruby on Rails Engineer",
        company: "Invoke (Temporal)",
        summary:
          "Diseñé un pipeline de documentos en producción con LLMs (GPT-4o, Claude y Ollama) sobre AWS Lambda, y un proxy API con Rails, Python y AWS SQS.",
      },
      {
        date: "2021 – 2024",
        title: "Senior Ruby on Rails Engineer",
        company: "ClickDimensions",
        summary:
          "Lideré la migración de Rails 3 a 5 de un SaaS de marketing multi-tenant con miles de clientes, con Microsoft como partner tecnológico.",
      },
      {
        date: "2019 – 2021",
        title: "Ruby on Rails Engineer",
        company: "Beruby España",
        summary:
          "Migré en dos meses una app de cashback de mucho tráfico a React Native e integré más de 20 APIs REST de terceros.",
      },
      {
        date: "2011 – 2019",
        title: "Etapa anterior",
        company: "2Bedigital, Bytefy (freelance), Fu International / Sitel",
        summary:
          "Tiendas con Rails y Solidus, proyectos full-stack en Rails y PHP como freelance y, en mis inicios, instructor técnico.",
      },
    ],
    "about.education": [
      {
        date: "Completado",
        title: "Máster en IA – The Big School Academy / Universidad Isabel I",
        description: "",
      },
      {
        date: "Completado",
        title: "Grado en Ingeniería Informática – UNED",
        description: "",
      },
      {
        date: "Completado",
        title: "Técnico Superior – DAM (Educación Oficial)",
        description: "",
      },
    ],
    "stack.legend": "En destacado, lo que más uso.",
    "stack.groups": [
      { name: "Agentes", core: "Claude Code, sub-agentes y skills, servidores MCP", also: "desarrollo guiado por especificación, guardrails, revisión entre agentes" },
      { name: "LLMs", core: "RAG, embeddings, Anthropic, OpenAI", also: "Qdrant, Ollama, OpenRouter" },
      { name: "Backend", core: "Ruby on Rails 8, Sidekiq, RSpec", also: "C#, .NET, Python, FastAPI, PHP, TypeScript" },
      { name: "Frontend", core: "Hotwire, React, Tailwind CSS", also: "React Native, Angular" },
      { name: "Cloud", core: "AWS (Lambda, S3, SQS), Docker, GitLab CI", also: "Ansible, GitHub Actions, Terraform, Kubernetes, Prometheus, Grafana" },
      { name: "Datos", core: "PostgreSQL, MySQL, Redis", also: "MongoDB, DynamoDB, OpenSearch, Elasticsearch" },
    ],
    "exp.title": "Mi Experiencia como Ingeniero de Software",
    "built.title": "Mira lo que he construido",
    "projects.filterLabel": "Filtrar proyectos por tema",
    "projects.filters": { all: "Todo", ai: "IA", rails: "Rails", cloud: "Cloud", other: "Otros stacks" },
    "projects.count": "Se muestran {n} proyectos",
    "projects.more": "Más trabajos",
    "projects.preview": "Preview",
    "projects.code": "Code",
    "projects.before": "Antes",
    "projects.agents": "Agentes de IA",
    "projects.after": "Después",
    own: [
      {
        name: "Analítica con IA",
        company: "Para una agencia de marketing",
        title: "Una plataforma de analítica de marketing reescrita en Rails 8",
        description:
          "Reúne los datos de Google Ads, Google Analytics, Meta, Shopify y PrestaShop de cada cliente. Redacta informes e insights con IA y tiene un chat que responde preguntas sobre los datos con RAG. Hotwire en el frontend, Sidekiq para las sincronizaciones y una API JSON sobre el mismo código.",
        before: "Node, Express, Prisma y React",
        after: "Un monolito Rails 8 con IA",
        tags: ["rails", "rag", "llm", "rspec", "docker"],
        topics: ["ai", "rails"],
      },
      {
        name: "Red de agua + MCP",
        company: "Trabajo final de máster",
        title: "Las pérdidas de una red pública de agua, consultables desde Claude",
        description:
          "Plataforma Rails para los técnicos de una red pública de agua. Importa las lecturas del SCADA y la facturación municipal, las cruza y calcula las pérdidas. Clasifica las señales con IA, detecta anomalías en los consumos y dibuja la red como un grafo. Le añadí un servidor MCP para consultar los datos desde Claude.",
        before: "CSV del SCADA y facturas en PDF",
        after: "Pérdidas de agua por municipio",
        tags: ["rails", "mcp", "llm", "rspec", "docker"],
        topics: ["ai", "rails"],
      },
      {
        name: "Tienda escolar",
        company: "Para un colegio",
        title: "Una tienda online privada construida con nova-spec",
        description:
          "Tienda privada de un colegio: las familias compran libros por curso, uniformes, tickets de comedor y plazos de excursiones, y pagan online. La construí con nova-spec, tarea a tarea, cada una con su especificación, sus tests y su revisión antes de fusionarse. Rails 8, Hotwire, Sidekiq y Docker.",
        before: "Una especificación",
        after: "Casi 50 tareas entregadas con nova-spec",
        tags: ["rails", "novaspec", "agents", "rspec", "docker"],
        topics: ["ai", "rails"],
      },
    ],
    projects: [
      {
        name: "Rails 3 → 5",
        title: "Migración de un SaaS multi-tenant de Rails 3 a Rails 5",
        description:
          "En ClickDimensions llevé la migración de Rails 3 a 4 y luego a 5 de una plataforma de marketing con miles de clientes, aplicando SOLID por el camino. También empujé el cambio de Resque a Sidekiq y rehíce buena parte de la suite de RSpec, que pasó a tardar bastante menos.",
        link: "",
        company: "ClickDimensions",
        before: "Rails 3 y Resque",
        after: "Rails 5 y Sidekiq",
        tags: ["rails", "ruby", "rspec"],
        topics: ["rails"],
      },
      {
        name: "Forge: jobs en segundo plano",
        title: "Sustituir un sistema de procesamiento legacy",
        description:
          "El sistema anterior procesaba la cola por tipo de tarea, así que un contenido podía esperar a que terminara todo lo demás. Forge procesa cada objeto de principio a fin, reintenta los fallos, admite varias instancias y separa el trabajo en carriles para que una cola larga no bloquee al resto. Construido en .NET 10 con DDD.",
        link: "",
        company: "Libnova",
        before: "Una cola por tipo de tarea",
        after: "Cada objeto, de principio a fin",
        tags: ["dotnet", "ddd"],
        topics: ["other"],
      },
      {
        name: "Migración a AWS",
        title: "De distintos hostings y clouds a AWS, con despliegues automatizados",
        description:
          "Migramos a todos los clientes a AWS desde distintos hostings y clouds, con Docker y el contenido en S3. El mayor reto fue montar S3 como sistema de ficheros dentro de contenedores: tras un reinicio, los ficheros subidos dejaban de verse por cómo se propagaban los montajes. Con Ansible, instalar, actualizar y migrar parte ahora de un único menú, que también funciona en servidores de cliente y en entornos sin conexión a internet.",
        link: "",
        company: "Libnova",
        before: "Distintos hostings y clouds",
        after: "Todos los clientes en AWS",
        tags: ["aws", "docker", "ansible"],
        topics: ["cloud"],
      },
      {
        name: "CI/CD en GitLab",
        title: "Un pipeline de GitLab, de 45 minutos a menos de 10",
        description:
          "En Invoke el pipeline de GitLab tardaba 45 minutos. Puse los stages en paralelo y reordené los tests, y se quedó en 8–9 minutos, un 81 % menos. En el mismo proyecto añadí proxies y APIs, y afiné las colas de SQS y las herramientas de depuración.",
        link: "",
        github: "",
        company: "Invoke",
        before: "45 min",
        after: "8–9 min",
        // Share of the original duration, drawn to scale (8.5 / 45)
        ratio: 0.19,
        tags: ["gitlab", "rspec", "ruby", "docker", "sqs"],
        topics: ["cloud"],
      },
      {
        name: "API proxy",
        title: "Creación de un API Proxy en Python, Rails y AWS SQS",
        description:
          "Construí un proxy API de alto rendimiento combinando Ruby on Rails, Python, MongoDB y AWS SQS, más pipelines serverless conectando Lambda → S3 → DynamoDB con LocalStack para paridad completa en desarrollo local. En un período de dos semanas, logramos desarrollar y desplegar la solución.",
        link: "",
        company: "Invoke",
        before: "Empieza el desarrollo",
        after: "Desplegado en dos semanas",
        tags: ["python", "rails", "sqs", "ruby", "docker"],
        topics: ["rails", "other", "cloud"],
        minor: true,
      },
      {
        name: "React Native + Rails",
        title: "Migración de una aplicación a React Native y Rails",
        description:
          "En Beruby, lideré una migración completa de dos meses de una aplicación de cashback de alto tráfico a React Native + Expo, integrada con el monolito Rails existente — entregada a tiempo, lanzada en producción, sigue funcionando hoy. La migración permitió a los equipos de desarrollo trabajar de manera más eficiente y escalable.",
        link: "",
        company: "Beruby",
        before: "Una app de cashback con mucho tráfico",
        after: "React Native + Expo en dos meses",
        tags: ["react", "rails", "expo", "ruby"],
        topics: ["other", "rails"],
        minor: true,
      },
      {
        name: "OCR en Rails",
        title: "Un OCR en Rails, pues así lo hice",
        description:
          "Inspirado por la necesidad de optimizar el escaneo y análisis de documentos, desarrollé una aplicación en Ruby on Rails integrada con Tesseract OCR. Esta herramienta no solo gestiona la carga de documentos utilizando Active Storage, sino que también extrae texto de imágenes, convirtiendo una tarea compleja en una solución eficiente. Utilizando Tailwind CSS para el estilo del frontend, la aplicación permite un manejo fluido de archivos y capacidades avanzadas de OCR, mejorando la productividad a través de la automatización.",
        link: "",
        github: "",
        before: "Imágenes escaneadas",
        after: "Texto extraído",
        tags: ["rails", "rspec", "ruby", "tailwindcss"],
        topics: ["rails"],
        minor: true,
      },
      {
        name: "Rails en ARM64",
        title: "Dockerización de una aplicación Ruby on Rails para arquitecturas ARM64 y MySQL 5.7",
        description:
          "Resolví un problema crítico de compatibilidad cross-platform construyendo una imagen Docker personalizada para ARM64/MySQL 5.7, desbloqueando a todo el equipo de ingeniería en Apple Silicon. Tras exhaustivas pruebas y ajustes, conseguimos dockerizar con éxito tanto la aplicación Ruby on Rails como la base de datos MySQL 5.7 para arquitecturas ARM64.",
        link: "",
        company: "ClickDimensions",
        before: "MySQL 5.7 bloqueado en Apple Silicon",
        after: "Una imagen ARM64 propia",
        tags: ["docker", "rails", "ruby", "rspec"],
        topics: ["rails", "cloud"],
        minor: true,
      },
    ],
    view_more: "Ver más",
  },
} as const;
