export const languages = {
  es: "🇪🇸",
  en: "🇺🇸",
};

export const defaultLang = "en";

export const ui = {
  en: {
    "layout.title": "Adán González | Senior Ruby on Rails Engineer",
    "layout.description":
      "Senior Ruby on Rails engineer with 10+ years of experience building scalable, maintainable products. Experience, projects and contact.",
    "theme.choose": "Choose theme",
    "nav.experience": "Experience",
    "nav.projects": "Projects",
    "nav.about": "About Me",
    "nav.contact": "Contact",
    "nav.email": "adangrx@gmail.com",
    "about.title": "About Me",
    "about.me":
      "Senior Ruby on Rails engineer with <strong>10+ years of experience</strong> building scalable, maintainable products. Currently completing a <strong>Master's in Artificial Intelligence</strong>.",
    "about.hey": "Hey, I'm Adán",
    "about.contact": "Contact me",
    "about.linkedin": "Linkedin",
    "about.myself": `
        <p>
        Senior Ruby on Rails engineer with <strong>10+ years of experience</strong> building scalable, maintainable products.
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
        As a developer, I have worked with a wide range of technologies, including <strong>Rails, React, React Native, FastAPI, MongoDB, MySQL, PostgreSQL, Docker, Kubernetes, Ansible, Terraform, Redis, and AWS (EC2, Lambda, S3, SQS, DynamoDB)</strong>, among others.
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
          "<p>Dockerized the entire legacy platform from scratch and orchestrated production deployments across all clients, each running highly customized environments, achieving consistent rollouts at scale for the first time in the company's history.</p><br><p>Designed and owned the cloud-native infrastructure stack: Docker, Kubernetes, Ansible, and Terraform; delivered measurable improvements in platform stability, scalability, and release confidence.</p><br><p>Standardized engineering practices across the team: Git branching strategy, PR review workflows, CI/CD pipelines, and coding standards, reducing integration friction and onboarding time for new engineers.</p><br><p>Mentored a team of junior engineers through structured code reviews, pair-programming, and technical workshops, noticeably accelerating individual growth and team velocity.</p>",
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
    "exp.title": "My Experience as a Software Engineer",
    "projects.title": "My Projects and Key Contributions",
    "projects.preview": "Preview",
    "projects.code": "Code",
    "projects.before": "Before",
    "projects.after": "After",
    projects: [
      {
        title: "Building an engineering culture at Libnova",
        description:
          "At Libnova, I introduced version control, code review and CI/CD. I taught SOLID principles, DDD and clean architecture patterns, and brought in Docker, message queues (SQS, RabbitMQ) and AI-assisted workflows. I mentored engineers as they learned to write cleaner code, containerize services and own their deployment pipelines. It has been one of the most rewarding challenges of my career.",
        link: "",
        github: "",
        company: "Libnova",
        before: "A legacy platform",
        after: "Docker, code review and CI/CD",
        tags: ["php", "dotnet", "python", "docker", "aws"],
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
        title: "Dockerization of a Ruby on Rails Application for ARM64 Architectures and MySQL 5.7",
        description:
          "Solved a critical cross-platform compatibility issue by building a custom Docker image for ARM64/MySQL 5.7, unblocking the entire engineering team on Apple Silicon. After exhaustive testing and adjustments, we successfully dockerized both the Ruby on Rails application and the MySQL 5.7 database for ARM64 architectures, using service emulation.",
        link: "",
        company: "ClickDimensions",
        before: "MySQL 5.7 blocked on Apple Silicon",
        after: "A custom ARM64 image",
        tags: ["docker", "rails", "ruby", "rspec"],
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
        title: "Creation of an API Proxy in Python, Rails, and AWS SQS",
        description:
          "Built a high-throughput API proxy combining Ruby on Rails, Python, MongoDB, and AWS SQS, plus serverless pipelines connecting Lambda → S3 → DynamoDB with LocalStack for full local development parity. Within a two-week period, we managed to develop and deploy the solution.",
        link: "",
        company: "Invoke",
        before: "Development starts",
        after: "Deployed within two weeks",
        tags: ["python", "rails", "sqs", "ruby", "docker"],
      },
    ],
    view_more: "View more",
    "footer.copy":
      'Portfolio created thanks to the teachings<br> and contributions of <strong><a href="https://midu.dev/" class="hover:underline">Midudev</a></strong>',
    "about.find":
      "<p>I am particularly excited about opportunities where strong software engineering foundations meet AI-driven development practices. I am looking for a place where I can settle my foundations, learn and grow as an engineer.</p><br><p>I am committed to finding a company that values long-term growth, provides me with professional development opportunities and allows me to contribute meaningfully to the success of its projects.</p>",
  },
  es: {
    "layout.title": "Adán González | Ingeniero Senior de Ruby on Rails",
    "layout.description":
      "Ingeniero Senior de Ruby on Rails con más de 10 años de experiencia construyendo productos escalables y mantenibles. Experiencia, proyectos y contacto.",
    "theme.choose": "Elige el tema",
    "nav.experience": "Experiencia",
    "nav.projects": "Proyectos",
    "nav.about": "Sobre mí",
    "nav.contact": "Contacto",
    "nav.email": "adangrx@gmail.com",
    "about.title": "Sobre mí",
    "about.find":
      "<p>Me entusiasman especialmente las oportunidades donde una sólida base de ingeniería de software se encuentra con prácticas de desarrollo impulsadas por IA. Busco un lugar donde asentar mis bases, aprender y crecer como ingeniero.</p><br><p>Estoy comprometido con encontrar una empresa que valore el crecimiento a largo plazo, me brinde oportunidades de desarrollo profesional y me permita contribuir de manera significativa al éxito de sus proyectos.</p>",
    "about.me":
      "Ingeniero Senior de Ruby on Rails con <strong>más de 10 años de experiencia</strong> construyendo productos escalables y mantenibles. Actualmente cursando un <strong>Máster en Inteligencia Artificial</strong>.",
    "about.hey": "Hey, soy Adán",
    "about.contact": "Contacta conmigo",
    "about.linkedin": "Linkedin",
    "about.link": "/CV_Adan.pdf",
    "about.cv": "CV",
    "about.myself": `
        <p>
        Ingeniero Senior de Ruby on Rails con <strong>más de 10 años de experiencia</strong> construyendo productos escalables y mantenibles.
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
        Como desarrollador, he trabajado con una amplia gama de tecnologías, incluyendo <strong>Rails, React, React Native, FastAPI, MongoDB, MySQL, PostgreSQL, Docker, Kubernetes, Ansible, Terraform, Redis, y AWS (EC2, Lambda, S3, SQS, DynamoDB)</strong>, entre otras.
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
          "<p>Dockericé toda la plataforma legacy desde cero y orquesté los despliegues en producción en todos los clientes, cada uno con entornos altamente personalizados, logrando rollouts consistentes a escala por primera vez en la historia de la empresa.</p><br><p>Diseñé y lideré el stack de infraestructura cloud-native: Docker, Kubernetes, Ansible y Terraform; entregando mejoras medibles en estabilidad de plataforma, escalabilidad y confianza en los releases.</p><br><p>Estandaricé las prácticas de ingeniería en todo el equipo: estrategia de branching en Git, flujos de revisión de PRs, pipelines CI/CD y estándares de código, reduciendo la fricción en integraciones y el tiempo de onboarding para nuevos ingenieros.</p><br><p>Mentoricé a un equipo de ingenieros junior mediante code reviews estructurados, pair-programming y workshops técnicos, acelerando notablemente el crecimiento individual y la velocidad del equipo.</p>",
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
    "exp.title": "Mi Experiencia como Ingeniero de Software",
    "projects.title": "Mis proyectos y algunas aportaciones",
    "projects.preview": "Preview",
    "projects.code": "Code",
    "projects.before": "Antes",
    "projects.after": "Después",
    projects: [
      {
        title: "Construyendo una cultura de ingeniería en Libnova",
        description:
          "En Libnova, implanté control de versiones, revisión de código y CI/CD. Enseñé principios SOLID, DDD y patrones de arquitectura limpia, e incorporé Docker, colas de mensajes (SQS, RabbitMQ) y flujos de trabajo asistidos por IA. Mentoricé a los ingenieros mientras aprendían a escribir código más limpio, containerizar servicios y hacerse cargo de sus pipelines de despliegue. Ha sido uno de los retos más gratificantes de mi carrera.",
        link: "",
        github: "",
        company: "Libnova",
        before: "Una plataforma legacy",
        after: "Docker, revisión de código y CI/CD",
        tags: ["php", "dotnet", "python", "docker", "aws"],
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
        title: "Dockerización de una aplicación Ruby on Rails para arquitecturas ARM64 y MySQL 5.7",
        description:
          "Resolví un problema crítico de compatibilidad cross-platform construyendo una imagen Docker personalizada para ARM64/MySQL 5.7, desbloqueando a todo el equipo de ingeniería en Apple Silicon. Tras exhaustivas pruebas y ajustes, conseguimos dockerizar con éxito tanto la aplicación Ruby on Rails como la base de datos MySQL 5.7 para arquitecturas ARM64.",
        link: "",
        company: "ClickDimensions",
        before: "MySQL 5.7 bloqueado en Apple Silicon",
        after: "Una imagen ARM64 propia",
        tags: ["docker", "rails", "ruby", "rspec"],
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
        title: "Creación de un API Proxy en Python, Rails y AWS SQS",
        description:
          "Construí un proxy API de alto rendimiento combinando Ruby on Rails, Python, MongoDB y AWS SQS, más pipelines serverless conectando Lambda → S3 → DynamoDB con LocalStack para paridad completa en desarrollo local. En un período de dos semanas, logramos desarrollar y desplegar la solución.",
        link: "",
        company: "Invoke",
        before: "Empieza el desarrollo",
        after: "Desplegado en dos semanas",
        tags: ["python", "rails", "sqs", "ruby", "docker"],
      },
    ],
    view_more: "Ver más",
    "footer.copy":
      'Portfolio realizado gracias a las enseñanzas<br> y aportaciones de <strong><a href="https://midu.dev/" class="hover:underline">Midudev</a></strong>',
  },
} as const;
