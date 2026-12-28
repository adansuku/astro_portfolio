export const languages = {
  es: "🇪🇸",
  en: "🇺🇸",
};

export const defaultLang = "en";

export const ui = {
  en: {
    "layout.title": "Adán González | AI Engineer with 10+ years in Ruby on Rails",
    "layout.description":
      "AI Engineer with 10+ years in Ruby on Rails. Creator of novaspec, a framework for developing with AI agents. Also .NET, Python, PHP and AWS.",
    "theme.choose": "Choose theme",
    "nav.experience": "Experience",
    "nav.projects": "Projects",
    "nav.about": "About Me",
    "nav.contact": "Contact",
    "nav.email": "adangrx@gmail.com",
    "about.title": "About Me",
    "about.role": "AI Engineer with 10+ years in Ruby on Rails",
    "about.me":
      "I created <strong>novaspec</strong>, the framework Libnova uses to take work from ticket to merge request with AI agents, always under human control. Today 60% of the company uses it. Its <strong>nova-factory</strong> command runs several tasks at once. My foundation is building products with <strong>Ruby on Rails</strong>, and I also work with C#/.NET, Python, PHP and React, depending on what the project needs.",
    "about.hey": "Hey, I'm Adán",
    "about.contact": "Contact me",
    "about.linkedin": "Linkedin",
    "about.myself": `
        <p>
        AI Engineer with <strong>10+ years of experience in Ruby on Rails</strong>, building scalable, maintainable products.
        </p>
        <br>
        <p>
        I am currently completing a <strong>Master's in Artificial Intelligence</strong>, deepening my knowledge in machine learning, agent-based architectures, sub-agents, skills orchestration and parallelisation strategies.
        </p>
        <br>
        <p>
        Throughout my career, I have had the privilege of working in various companies, which has enriched my knowledge and allowed me to collaborate with great partners such as <strong>Microsoft, Shopify, Coca-Cola, Universal</strong>...
        </p>
        <br>
        <p>
        Ruby on Rails is where I have the most depth, and what it taught me goes with me to any stack: clean architecture, testing and code that others can maintain. That is how I have moved between <strong>Rails monoliths, .NET, Python, PHP, React Native and AWS</strong> depending on what each project needed.
        </p>
        <br>
        <p>
        Outside of work, I am passionate about surfing and van life, music, AI & agent systems, game development, and spending time with my family.
        </p>`,
    "about.experience": [
      {
        date: "Jan 2025 – Present",
        title: "Engineering Manager (Technical)",
        company: "Libnova",
        description:
          "<p>Created novaspec, an internal framework for development with AI agents. Its nova-factory command runs several tasks at once, autonomously.</p><br><p>Moved 11 installations to AWS with Docker and automated their deployments with Ansible; three of them alone held about 14 TB.</p><br><p>Designed and built a .NET 10 service to replace a legacy content-processing system.</p><br><p>Modernized the search engine, database and language runtime of a platform in production.</p><br><p>Introduced version control, code review and CI/CD, and mentored junior engineers.</p>",
        link: "",
      },
      {
        date: "2024 (Two contracts)",
        title: "Solutions Architect → Senior Ruby on Rails Engineer",
        company: "Invoke (Temporal)",
        description:
          "<p>Designed a production document-processing pipeline on AWS Lambda, integrating GPT-4o, Ollama, and Claude LLMs with a custom business-rule engine (BRE) for automated document classification — implementing AI in a real production workflow, not a demo.</p><br><p>Reduced GitLab CI/CD pipeline execution time from 45 minutes to 8–9 minutes (~81% less time) through stage parallelization and smarter test ordering.</p><br><p>Built a high-throughput API proxy combining Ruby on Rails, Python, MongoDB, and AWS SQS, plus serverless pipelines connecting Lambda → S3 → DynamoDB with LocalStack for full local development parity.</p>",
        link: "",
      },
      {
        date: "2021 – 2024",
        title: "Senior Ruby on Rails Engineer",
        company: "ClickDimensions",
        description:
          "<p>Maintained and extended a multi-tenant SaaS marketing platform serving thousands of customers, working on data pipelines, ETL/BLEND scripts, and complex Postgres/MySQL queries in a high-throughput environment; collaborated directly with Microsoft as a technology partner.</p><br><p>Solved a critical cross-platform compatibility issue by building a custom Docker image for ARM64/MySQL 5.7, unblocking the entire engineering team on Apple Silicon.</p><br><p>Led the Rails 3 → 4 → 5 migration applying SOLID principles throughout; drove the transition from Resque to Sidekiq; performed deep RSpec refactoring that significantly reduced test suite execution time.</p>",
        link: "",
      },
      {
        date: "2019 – 2021",
        title: "Ruby on Rails Engineer",
        company: "Beruby España",
        description:
          "<p>Led a two-month full migration of a high-traffic cashback application to React Native + Expo, integrated with the existing Rails monolith — delivered on schedule, launched to production, still running today.</p><br><p>Integrated 20+ third-party REST API clients (Lidl, Booking.com, AliExpress, Fnac, Groupon, and more), significantly expanding the merchant catalogue and revenue surface.</p><br><p>Overhauled a hard-to-maintain legacy codebase applying SOLID and DRY principles, reducing bug rate and improving developer onboarding speed.</p>",
        link: "",
      },
      {
        date: "2011 – 2019",
        title: "Earlier roles",
        company: "2Bedigital, Bytefy (freelance), Fu International / Sitel",
        description:
          "Built e-commerce stores with Ruby on Rails and Solidus at 2Bedigital, delivered full-stack Rails and PHP projects as a freelancer, and started out developing PHP and WordPress applications while working as a technical instructor.",
        link: "",
      },
    ],
    "about.link": "/CV_Adan.pdf",
    "about.cv": "CV",
    "about.education": [
      {
        date: "In progress",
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
    "stack.title": "AI on a solid backend foundation",
    "stack.core": [
      { name: "AI engineering", text: "Agents and spec-driven development with novaspec, Claude Code, and LLMs (GPT-4o, Claude, Ollama) in a production document pipeline." },
      { name: "Ruby on Rails", text: "10+ years of depth: monoliths, APIs, version upgrades, Sidekiq, RSpec and Hotwire." },
    ],
    "stack.groups": [
      { name: "Other backend", items: "C#, .NET, Python, FastAPI, PHP" },
      { name: "Frontend", items: "React, React Native, Angular, Tailwind CSS" },
      { name: "Cloud and infrastructure", items: "AWS, Docker, Ansible, Terraform, Kubernetes, GitLab CI, Prometheus, Grafana" },
      { name: "Data and search", items: "PostgreSQL, MySQL, MongoDB, Redis, OpenSearch, Elasticsearch" },
    ],
    "exp.title": "My Experience as a Software Engineer",
    "projects.title": "My Projects and Key Contributions",
    "projects.preview": "Preview",
    "projects.code": "Code",
    "projects.before": "Before",
    "projects.agents": "AI agents",
    "projects.after": "After",
    projects: [
      {
        title: "novaspec: AI agents from ticket to merge request",
        description:
          "novaspec guides AI agents through closed requirements, test-first planning, automated guardrails and independent review. Its nova-factory command uses multiple threads to launch several tasks at once: in each one, an agent plans, another codes, another reviews and another merges into the development branch. Anything uncertain is left to a person, and no agent deploys. Today 60% of the company uses novaspec, with a company-wide rollout planned.",
        link: "",
        company: "Libnova",
        before: "One ticket at a time",
        after: "2 or 3 tickets in parallel",
        tags: ["agents"],
      },
      {
        title: "Upgrading a multi-tenant SaaS from Rails 3 to Rails 5",
        description:
          "At ClickDimensions, I led the Rails 3 → 4 → 5 migration of a marketing platform serving thousands of customers, applying SOLID principles throughout. I also drove the move from Resque to Sidekiq and refactored the RSpec suite in depth, which significantly reduced its execution time.",
        link: "",
        company: "ClickDimensions",
        before: "Rails 3 and Resque",
        after: "Rails 5 and Sidekiq",
        tags: ["rails", "ruby", "rspec"],
      },
      {
        title: "Forge: replacing a legacy processing system",
        description:
          "The previous system worked through its queue by task type, so an item could wait for everything else to finish. Forge processes each object end to end, retries failures, supports multiple instances and splits work into lanes so a long queue doesn’t block the rest. Built in .NET 10 with DDD.",
        link: "",
        company: "Libnova",
        before: "One queue, sorted by task type",
        after: "Each object, end to end",
        tags: ["dotnet", "ddd"],
      },
      {
        title: "From on-premise to AWS, with automated deployments",
        description:
          "I migrated 11 installations to AWS with Docker, with content stored in S3. The hardest problem was mounting S3 as a file system inside containers: after a restart, uploaded files became invisible because of how mounts were propagated. With Ansible, installing, upgrading and migrating now start from a single menu, which also works on customer servers and in air-gapped environments.",
        link: "",
        company: "Libnova",
        before: "On-premise",
        after: "11 installations on AWS",
        tags: ["aws", "docker", "ansible"],
      },
      {
        title: "Improvements in GitLab's CI/CD Pipelines",
        description:
          "At Invoke, I led significant improvements in GitLab's pipelines, cutting pipeline times by ~81%, from 45 to 8–9 minutes, through stage parallelization and smarter test ordering. I introduced new features such as proxies and APIs, while also refining SQS queues and debugging systems.",
        link: "",
        github: "",
        company: "Invoke",
        before: "45 min",
        after: "8–9 min",
        // Share of the original duration, drawn to scale (8.5 / 45)
        ratio: 0.19,
        tags: ["gitlab", "rspec", "ruby", "docker", "sqs"],
      },
      {
        title: "Creation of an API Proxy in Python, Rails, and AWS SQS",
        description:
          "Built a high-throughput API proxy combining Ruby on Rails, Python, MongoDB, and AWS SQS, plus serverless pipelines connecting Lambda → S3 → DynamoDB with LocalStack for full local development parity. Within a two-week period, we managed to develop and deploy the solution.",
        link: "",
        company: "Invoke",
        before: "Development starts",
        after: "Deployed within two weeks",
        tags: ["python", "rails", "sqs", "ruby", "docker"],
      },
      {
        title: "Migration of an Application to React Native and Rails",
        description:
          "At Beruby, led a two-month full migration of a high-traffic cashback application to React Native + Expo, integrated with the existing Rails monolith — delivered on schedule, launched to production, still running today. The migration allowed development teams to work more efficiently and scalably.",
        link: "",
        company: "Beruby",
        before: "A high-traffic cashback app",
        after: "React Native + Expo in two months",
        tags: ["react", "rails", "expo", "ruby"],
      },
      {
        title: "An OCR in Rails — here's how I did it",
        description:
          "Inspired by the need to optimize document scanning and analysis, I developed an application in Ruby on Rails integrated with Tesseract OCR. This tool not only manages the upload of documents using Active Storage, but also extracts text from images, turning a complex task into an efficient solution. By using Tailwind CSS for frontend styling, the application allows for seamless file handling and advanced OCR capabilities, improving productivity through automation.",
        link: "",
        github: "",
        before: "Scanned images",
        after: "Extracted text",
        tags: ["rails", "rspec", "ruby", "tailwindcss"],
      },
      {
        title: "Dockerization of a Ruby on Rails Application for ARM64 Architectures and MySQL 5.7",
        description:
          "Solved a critical cross-platform compatibility issue by building a custom Docker image for ARM64/MySQL 5.7, unblocking the entire engineering team on Apple Silicon. After exhaustive testing and adjustments, we successfully dockerized both the Ruby on Rails application and the MySQL 5.7 database for ARM64 architectures, using service emulation.",
        link: "",
        company: "ClickDimensions",
        before: "MySQL 5.7 blocked on Apple Silicon",
        after: "A custom ARM64 image",
        tags: ["docker", "rails", "ruby", "rspec"],
      },
    ],
    view_more: "View more",
    "footer.copy":
      'Portfolio created thanks to the teachings<br> and contributions of <strong><a href="https://midu.dev/" class="hover:underline">Midudev</a></strong>',
    "about.find":
      "<p>I am particularly excited about opportunities where strong software engineering foundations meet AI-driven development practices. I am looking for a place where I can settle my foundations, learn and grow as an engineer.</p><br><p>I am committed to finding a company that values long-term growth, provides me with professional development opportunities and allows me to contribute meaningfully to the success of its projects.</p>",
  },
  es: {
    "layout.title": "Adán González | AI Engineer con más de 10 años en Ruby on Rails",
    "layout.description":
      "AI Engineer con más de 10 años en Ruby on Rails. Creador de novaspec, un framework para desarrollar con agentes de IA. También .NET, Python, PHP y AWS.",
    "theme.choose": "Elige el tema",
    "nav.experience": "Experiencia",
    "nav.projects": "Proyectos",
    "nav.about": "Sobre mí",
    "nav.contact": "Contacto",
    "nav.email": "adangrx@gmail.com",
    "about.title": "Sobre mí",
    "about.find":
      "<p>Me entusiasman especialmente las oportunidades donde una sólida base de ingeniería de software se encuentra con prácticas de desarrollo impulsadas por IA. Busco un lugar donde asentar mis bases, aprender y crecer como ingeniero.</p><br><p>Estoy comprometido con encontrar una empresa que valore el crecimiento a largo plazo, me brinde oportunidades de desarrollo profesional y me permita contribuir de manera significativa al éxito de sus proyectos.</p>",
    "about.role": "AI Engineer con más de 10 años en Ruby on Rails",
    "about.me":
      "Creé <strong>novaspec</strong>, el framework con el que Libnova lleva el trabajo del ticket a la merge request con agentes de IA, siempre bajo control humano. Hoy lo usa el 60 % de la empresa. Su comando <strong>nova-factory</strong> lanza varias tareas a la vez. Mi base es crear productos con <strong>Ruby on Rails</strong>, y también trabajo con C#/.NET, Python, PHP y React, según lo que pida el proyecto.",
    "about.hey": "Hey, soy Adán",
    "about.contact": "Contacta conmigo",
    "about.linkedin": "Linkedin",
    "about.link": "/CV_Adan.pdf",
    "about.cv": "CV",
    "about.myself": `
        <p>
        AI Engineer con <strong>más de 10 años de experiencia en Ruby on Rails</strong>, construyendo productos escalables y mantenibles.
        </p>
        <br>
        <p>
        Actualmente estoy cursando un <strong>Máster en Inteligencia Artificial</strong>, profundizando mis conocimientos en machine learning, arquitecturas basadas en agentes, sub-agentes, orquestación de habilidades y estrategias de paralelización.
        </p>
        <br>
        <p>
        A lo largo de mi carrera, he tenido el privilegio de trabajar en diversas empresas, lo que ha enriquecido mi conocimiento y me ha permitido colaborar con grandes partners como <strong>Microsoft, Shopify, Coca-Cola, Universal...</strong>
        </p>
        <br>
        <p>
        Ruby on Rails es donde tengo más profundidad, y lo que me ha enseñado me sirve en cualquier stack: arquitectura limpia, tests y código que otros puedan mantener. Así me he movido entre <strong>monolitos Rails, .NET, Python, PHP, React Native y AWS</strong> según lo que necesitaba cada proyecto.
        </p>
        <br>
        <p>
        Fuera del trabajo, soy un apasionado del surf y la vida en furgoneta, la música, la IA y los sistemas de agentes, el desarrollo de videojuegos, y pasar tiempo con mi familia.
        </p>`,
    "about.experience": [
      {
        date: "Ene 2025 – Presente",
        title: "Engineering Manager (Técnico)",
        company: "Libnova",
        description:
          "<p>Creé novaspec, un framework interno de desarrollo con agentes de IA. Su comando nova-factory ejecuta varias tareas a la vez de forma autónoma.</p><br><p>Llevé a AWS 11 instalaciones con Docker y automaticé sus despliegues con Ansible; solo tres de ellas sumaban unos 14 TB.</p><br><p>Diseñé y construí un servicio en .NET 10 para sustituir un sistema legacy de procesamiento de contenido.</p><br><p>Modernicé el buscador, la base de datos y el lenguaje de una plataforma en producción.</p><br><p>Implanté control de versiones, revisión de código y CI/CD, y mentoricé a perfiles junior.</p>",
        link: "",
      },
      {
        date: "2024 (Dos contratos)",
        title: "Solutions Architect → Senior Ruby on Rails Engineer",
        company: "Invoke (Temporal)",
        description:
          "<p>Diseñé un pipeline de procesamiento de documentos en producción sobre AWS Lambda, integrando LLMs GPT-4o, Ollama y Claude con un motor de reglas de negocio (BRE) personalizado para clasificación automatizada de documentos — implementando IA en un flujo de trabajo real de producción, no una demo.</p><br><p>Reduje el tiempo de ejecución de pipelines CI/CD en GitLab de 45 minutos a 8-9 minutos (~81% menos de tiempo) mediante paralelización de stages y ordenamiento inteligente de tests.</p><br><p>Construí un proxy API de alto rendimiento combinando Ruby on Rails, Python, MongoDB y AWS SQS, más pipelines serverless conectando Lambda → S3 → DynamoDB con LocalStack para paridad completa en desarrollo local.</p>",
        link: "",
      },
      {
        date: "2021 – 2024",
        title: "Senior Ruby on Rails Engineer",
        company: "ClickDimensions",
        description:
          "<p>Mantuve y extendí una plataforma SaaS de marketing multi-tenant sirviendo a miles de clientes, trabajando en data pipelines, scripts ETL/BLEND y consultas complejas Postgres/MySQL en un entorno de alto rendimiento; colaboré directamente con Microsoft como partner tecnológico.</p><br><p>Resolví un problema crítico de compatibilidad cross-platform construyendo una imagen Docker personalizada para ARM64/MySQL 5.7, desbloqueando a todo el equipo de ingeniería en Apple Silicon.</p><br><p>Lideré la migración de Rails 3 → 4 → 5 aplicando principios SOLID; impulsé la transición de Resque a Sidekiq; realicé refactoring profundo de RSpec que redujo significativamente el tiempo de ejecución de la suite de tests.</p>",
        link: "",
      },
      {
        date: "2019 – 2021",
        title: "Ruby on Rails Engineer",
        company: "Beruby España",
        description:
          "<p>Lideré una migración completa de dos meses de una aplicación de cashback de alto tráfico a React Native + Expo, integrada con el monolito Rails existente — entregada a tiempo, lanzada en producción, sigue funcionando hoy.</p><br><p>Integré más de 20 clientes de APIs REST de terceros (Lidl, Booking.com, AliExpress, Fnac, Groupon y más), expandiendo significativamente el catálogo de comercios y la superficie de ingresos.</p><br><p>Renové un codebase legacy difícil de mantener aplicando principios SOLID y DRY, reduciendo la tasa de bugs y mejorando la velocidad de onboarding de desarrolladores.</p>",
        link: "",
      },
      {
        date: "2011 – 2019",
        title: "Etapa anterior",
        company: "2Bedigital, Bytefy (freelance), Fu International / Sitel",
        description:
          "Tiendas e-commerce con Ruby on Rails y Solidus en 2Bedigital, proyectos full-stack en Rails y PHP como freelance y, en mis inicios, aplicaciones PHP y WordPress mientras trabajaba como instructor técnico.",
        link: "",
      },
    ],
    "about.education": [
      {
        date: "En curso",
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
    "stack.title": "IA sobre una base sólida de backend",
    "stack.core": [
      { name: "Ingeniería de IA", text: "Agentes y desarrollo guiado por especificaciones con novaspec, Claude Code, y LLMs (GPT-4o, Claude, Ollama) en un pipeline de documentos en producción." },
      { name: "Ruby on Rails", text: "Más de 10 años de profundidad: monolitos, APIs, migraciones de versión, Sidekiq, RSpec y Hotwire." },
    ],
    "stack.groups": [
      { name: "Otros backend", items: "C#, .NET, Python, FastAPI, PHP" },
      { name: "Frontend", items: "React, React Native, Angular, Tailwind CSS" },
      { name: "Cloud e infraestructura", items: "AWS, Docker, Ansible, Terraform, Kubernetes, GitLab CI, Prometheus, Grafana" },
      { name: "Datos y búsqueda", items: "PostgreSQL, MySQL, MongoDB, Redis, OpenSearch, Elasticsearch" },
    ],
    "exp.title": "Mi Experiencia como Ingeniero de Software",
    "projects.title": "Mis proyectos y algunas aportaciones",
    "projects.preview": "Preview",
    "projects.code": "Code",
    "projects.before": "Antes",
    "projects.agents": "Agentes de IA",
    "projects.after": "Después",
    projects: [
      {
        title: "novaspec: agentes de IA del ticket a la merge request",
        description:
          "novaspec guía a los agentes de IA con requisitos cerrados, un plan con tests primero, guardrails automáticos y revisión independiente. Su comando nova-factory usa múltiples hilos para lanzar varias tareas a la vez: en cada una, un agente planifica, otro programa, otro revisa y otro fusiona en la rama de desarrollo. Todo lo dudoso queda para una persona, y ningún agente despliega. Hoy usa novaspec el 60 % de la empresa, con previsión de llegar a toda.",
        link: "",
        company: "Libnova",
        before: "Un ticket a la vez",
        after: "2 o 3 tickets en paralelo",
        tags: ["agents"],
      },
      {
        title: "Migración de un SaaS multi-tenant de Rails 3 a Rails 5",
        description:
          "En ClickDimensions, lideré la migración Rails 3 → 4 → 5 de una plataforma de marketing con miles de clientes, aplicando principios SOLID en todo el proceso. También impulsé el paso de Resque a Sidekiq y refactoricé a fondo la suite de RSpec, lo que redujo significativamente su tiempo de ejecución.",
        link: "",
        company: "ClickDimensions",
        before: "Rails 3 y Resque",
        after: "Rails 5 y Sidekiq",
        tags: ["rails", "ruby", "rspec"],
      },
      {
        title: "Forge: sustituir un sistema de procesamiento legacy",
        description:
          "El sistema anterior procesaba la cola por tipo de tarea, así que un contenido podía esperar a que terminara todo lo demás. Forge procesa cada objeto de principio a fin, reintenta los fallos, admite varias instancias y separa el trabajo en carriles para que una cola larga no bloquee al resto. Construido en .NET 10 con DDD.",
        link: "",
        company: "Libnova",
        before: "Una cola por tipo de tarea",
        after: "Cada objeto, de principio a fin",
        tags: ["dotnet", "ddd"],
      },
      {
        title: "De on-premise a AWS, con despliegues automatizados",
        description:
          "Migré 11 instalaciones a AWS con Docker, con el contenido en S3. El mayor reto fue montar S3 como sistema de ficheros dentro de contenedores: tras un reinicio, los ficheros subidos dejaban de verse por cómo se propagaban los montajes. Con Ansible, instalar, actualizar y migrar parte ahora de un único menú, que también funciona en servidores de cliente y en entornos sin conexión a internet.",
        link: "",
        company: "Libnova",
        before: "On-premise",
        after: "11 instalaciones en AWS",
        tags: ["aws", "docker", "ansible"],
      },
      {
        title: "Mejoras en los pipelines de CI/CD de GitLab",
        description:
          "En Invoke, lideré mejoras significativas en los pipelines de GitLab, reduciendo su duración un ~81%, de 45 a 8-9 minutos, mediante paralelización de stages y ordenamiento inteligente de tests. Introduje nuevas funcionalidades como Proxies y APIs, al mismo tiempo que refinaba las colas SQS y sistemas de depuración.",
        link: "",
        github: "",
        company: "Invoke",
        before: "45 min",
        after: "8–9 min",
        // Share of the original duration, drawn to scale (8.5 / 45)
        ratio: 0.19,
        tags: ["gitlab", "rspec", "ruby", "docker", "sqs"],
      },
      {
        title: "Creación de un API Proxy en Python, Rails y AWS SQS",
        description:
          "Construí un proxy API de alto rendimiento combinando Ruby on Rails, Python, MongoDB y AWS SQS, más pipelines serverless conectando Lambda → S3 → DynamoDB con LocalStack para paridad completa en desarrollo local. En un período de dos semanas, logramos desarrollar y desplegar la solución.",
        link: "",
        company: "Invoke",
        before: "Empieza el desarrollo",
        after: "Desplegado en dos semanas",
        tags: ["python", "rails", "sqs", "ruby", "docker"],
      },
      {
        title: "Migración de una aplicación a React Native y Rails",
        description:
          "En Beruby, lideré una migración completa de dos meses de una aplicación de cashback de alto tráfico a React Native + Expo, integrada con el monolito Rails existente — entregada a tiempo, lanzada en producción, sigue funcionando hoy. La migración permitió a los equipos de desarrollo trabajar de manera más eficiente y escalable.",
        link: "",
        company: "Beruby",
        before: "Una app de cashback con mucho tráfico",
        after: "React Native + Expo en dos meses",
        tags: ["react", "rails", "expo", "ruby"],
      },
      {
        title: "Un OCR en Rails, pues así lo hice",
        description:
          "Inspirado por la necesidad de optimizar el escaneo y análisis de documentos, desarrollé una aplicación en Ruby on Rails integrada con Tesseract OCR. Esta herramienta no solo gestiona la carga de documentos utilizando Active Storage, sino que también extrae texto de imágenes, convirtiendo una tarea compleja en una solución eficiente. Utilizando Tailwind CSS para el estilo del frontend, la aplicación permite un manejo fluido de archivos y capacidades avanzadas de OCR, mejorando la productividad a través de la automatización.",
        link: "",
        github: "",
        before: "Imágenes escaneadas",
        after: "Texto extraído",
        tags: ["rails", "rspec", "ruby", "tailwindcss"],
      },
      {
        title: "Dockerización de una aplicación Ruby on Rails para arquitecturas ARM64 y MySQL 5.7",
        description:
          "Resolví un problema crítico de compatibilidad cross-platform construyendo una imagen Docker personalizada para ARM64/MySQL 5.7, desbloqueando a todo el equipo de ingeniería en Apple Silicon. Tras exhaustivas pruebas y ajustes, conseguimos dockerizar con éxito tanto la aplicación Ruby on Rails como la base de datos MySQL 5.7 para arquitecturas ARM64.",
        link: "",
        company: "ClickDimensions",
        before: "MySQL 5.7 bloqueado en Apple Silicon",
        after: "Una imagen ARM64 propia",
        tags: ["docker", "rails", "ruby", "rspec"],
      },
    ],
    view_more: "Ver más",
    "footer.copy":
      'Portfolio realizado gracias a las enseñanzas<br> y aportaciones de <strong><a href="https://midu.dev/" class="hover:underline">Midudev</a></strong>',
  },
} as const;
