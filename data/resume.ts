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
  ],
  languages: ["Português", "Inglês"],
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
    institution: "UNIP (Universidade Paulista)",
    period: "Jan 2019 - Jan 2021",
  },
  projects: [
    {
      title: "Geco — Gestão Condominial",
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
      title: "Projeto Pessoal de Sistema de Clones",
      period: null,
      description:
        "Desenvolvimento de um sistema similar a um CMS com três partes: gerenciamento, geração de sites personalizados a partir de JSON e o site gerado.",
      links: [],
      highlights: [],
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
