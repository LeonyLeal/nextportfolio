export const resume = {
  name: "Leony Leal",
  role: "Desenvolvedor Fullstack & DevOps",
  location: "Brasília, Brasil",
  links: [
    { label: "GitHub", key: "github" },
    { label: "LinkedIn", key: "linkedin" },
  ],
  summary: [
    "Desenvolvedor Fullstack & DevOps com 4 anos de atuação em sistemas web em produção, unindo construção de APIs em .NET, interfaces em Next.js e React, bancos de dados e administração de infraestrutura.",
    "Também atuo diretamente em modelagem e otimização no SQL Server (queries complexas, transactions, procedures e triggers), autenticação com JWT e cookies, containers Docker, automação de deploys via práticas de CI/CD e projetos autorais multiplataforma com foco em arquitetura local-first e distribuição automatizada.",
  ],
  skills: [
    "Back-end",
    ".NET Framework",
    "Entity Framework",
    "Front-end",
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Tailwind",
    "Bancos de Dados SQL",
    "SQL Server",
    "GitLab",
    "Git",
    "DevOps",
    "Linux",
    "Windows Server",
    "IIS",
    "Docker",
    "Automação",
    "CI/CD",
    "Groovy",
    "Jenkins",
    "Nginx",
    "Rust",
    "Tauri",
    "SQLite",
    "OAuth 2.0",
    "GitHub Actions",
    "Vercel",
    "Radix UI",
    "Zod",
    "NextAuth",
  ],
  languages: ["Português (Nativo)", "Inglês (Intermediário)"],
  experience: {
    title: "Desenvolvedor Fullstack",
    company: "Level33",
    period: "Nov 2022 - Presente",
    groups: [
      {
        title: "Back-end & Dados",
        items: [
          "APIs em .NET 4.5 a 8.0 e Entity Framework (DB First e ORM), com refatorações de performance em queries do EF Core.",
          "Modelagem e automação em SQL Server: consultas complexas, transactions, procedures e triggers.",
          "Autenticação e sessões seguras integrando JWT, cookies, DTOs e mappers.",
        ],
      },
      {
        title: "Front-end",
        items: [
          "Migração de sistemas React.js para Next.js com TypeScript e SSR para ganho de performance.",
          "Interfaces responsivas mobile-first com Redux, React Query, Tailwind CSS, MUI, Ant Design, zod e react-hook-form.",
          "Atuação no desenvolvimento do motor front-end de uma plataforma interna white-label (SDUI) inspirada no VTEX IO.",
        ],
      },
      {
        title: "Infraestrutura & DevOps",
        items: [
          "Configuração de VPS Linux e Windows Server (IIS), containers com Docker / Docker Swarm, Portainer e Nginx Proxy Manager.",
          "Pipelines CI/CD com Jenkins (scripts Groovy) e GitLab CE, incluindo build de imagens (Dockerfile / Docker Compose) para homologação e produção.",
        ],
      },
      {
        title: "Cloud (AWS — estudos aplicados)",
        items: [
          "Exploração e integração com EC2, S3 (buckets e controle de acesso) e filas SQS (FIFO).",
        ],
      },
    ],
  },
  education: {
    course: "Análise e Desenvolvimento de Sistemas",
    institution: "UNIP (Universidade Paulista)",
    period: "Jan 2019 - Jan 2021",
  },
  projects: [
    {
      title: "Geco — Gestão Condominial",
      context: null,
      period: "2026",
      description:
        "Aplicativo multiplataforma (Linux, Windows e Android) com arquitetura local-first para controle financeiro de administradoras de condomínios.",
      links: [
        { label: "Site", href: "https://geco.leony.dev" },
        {
          label: "Releases",
          href: "https://github.com/LeonyLeal/geco-releases/releases/latest",
        },
      ],
      highlights: [
        {
          label: "Aplicação & Dados",
          text: "construído com Tauri 2 (Rust), React, TypeScript e SQLite (WAL), com cálculos em centavos inteiros, suporte multi-condomínio, importação/exportação .xlsx multi-aba e interface responsiva com 5 temas.",
        },
        {
          label: "Segurança & Sincronização",
          text: "autenticação OAuth 2.0 (PKCE S256) com Google Drive (escopo restrito drive.file), sessão criptografada localmente com AES-256-GCM e sync bidirecional por arquivo com checagem SHA-256 e resolução de conflitos.",
        },
        {
          label: "Build & Release (DevOps)",
          text: "automação de cross-compile e empacotamento (.AppImage, .deb, .exe via cargo-xwin e .apk assinado via Android SDK/NDK), versionamento SemVer, workflow no GitHub Actions para espelhamento de releases públicas sem expor código-fonte e landing page estática na Vercel.",
        },
      ],
    },
    {
      title: "Sistema de Clones — Plataforma White-Label / CMS (SDUI)",
      context: "P&D · Level33",
      period: "2023 – 2024",
      description:
        "Projeto interno (MVP) desenvolvido em equipe na Level33, com arquitetura inspirada no VTEX IO para gerar e personalizar sistemas web de clientes a partir de configurações JSON.",
      links: [],
      highlights: [
        {
          label: "Motor de Renderização (Front-end)",
          text: "atuação principal na aplicação cliente em Next.js (App Router) e TypeScript, estruturando uma arquitetura Server-Driven UI com rotas dinâmicas ([modulo]), registro declarativo de componentes (Radix UI Themes, @medusajs/ui e Tailwind CSS), mapas interativos (Leaflet) e theming dinâmico via JSON.",
        },
        {
          label: "Formulários & Integração",
          text: "implementação de tabelas e formulários dinâmicos com geração de schemas de validação em runtime via Zod e React Hook Form, autenticação com NextAuth, estado global (Recoil) e integração com APIs .NET e SQL Server (stored procedures).",
        },
        {
          label: "Ecossistema & Colaboração",
          text: "integração com painel CMS visual (Next.js) e API orquestradora (NestJS e MongoDB) que introspectava tabelas do SQL Server e publicava os arquivos JSON em branch dedicada (fluxo estilo GitOps), além de fluxo com feature branches e documentação técnica no GitLab.",
        },
      ],
    },
  ],
  courses: [
    {
      title: "Formação Full Stack - Hiring Coders #3",
      institution: "Gama Academy, VTEX",
      period: "Jun 2022",
    },
  ],
} as const;
