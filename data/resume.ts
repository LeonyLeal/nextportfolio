export interface ResumeCourse {
  title: string;
  institution: string;
  period: string;
  status?: string;
  meta?: string;
  featured?: boolean;
  description?: string;
  currentFocus?: string;
  syllabus?: string[];
}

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
    "Também atuo diretamente em modelagem e otimização de bancos relacionais (SQL Server e PostgreSQL), autenticação segura (JWT, cookies e OAuth 2.0) e projetos autorais que vão de aplicativos multiplataforma local-first à construção de plataformas de infraestrutura self-hosted com Terraform, Docker Swarm, Traefik, HashiCorp Vault (OIDC) e pipelines CI/CD reutilizáveis no GitLab e GitHub Actions.",
  ],
  skillGroups: [
    {
      title: "Back-end & Dados",
      items: [
        ".NET Framework",
        ".NET",
        "Entity Framework",
        "Rust",
        "Tauri",
        "SQL Server",
        "PostgreSQL",
        "SQLite",
        "Atlas",
        "Object Storage (S3)",
      ],
    },
    {
      title: "Front-end",
      items: [
        "TypeScript",
        "JavaScript",
        "React",
        "Next.js",
        "Tailwind CSS",
        "React Query",
        "Radix UI",
        "Zod",
        "NextAuth",
      ],
    },
    {
      title: "DevOps & Infra",
      items: [
        "Docker",
        "Docker Swarm",
        "Terraform",
        "Linux",
        "Windows Server",
        "IIS",
        "Traefik",
        "Nginx",
        "GitLab CI/CD",
        "GitHub Actions",
        "Jenkins",
        "Groovy",
        "Git",
        "Vercel",
      ],
    },
    {
      title: "Segurança & Plataforma",
      items: [
        "HashiCorp Vault",
        "OIDC",
        "WireGuard",
        "OAuth 2.0",
        "Cloudflare",
        "MCP",
      ],
    },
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
          "APIs em .NET (Framework e versões modernas / LTS) e Entity Framework (DB First e ORM), com refatorações de performance em queries do EF Core.",
          "Integrações com sistemas governamentais e APIs externas, sincronização de dados mobile com prevenção de duplicidade e geração de PDFs.",
          "Modelagem, otimização e automação em SQL Server (consultas complexas, transactions, procedures e triggers), além de migração de serviço para PostgreSQL.",
          "Autenticação e controle de sessão com JWT, cookies e validação de entrada.",
        ],
      },
      {
        title: "Front-end",
        items: [
          "Migração de sistemas React.js para Next.js (Pages e App Router) com TypeScript e SSR, além de evolução de portais web de gestão pública e saúde.",
          "Interfaces responsivas mobile-first com React Query (otimização de cache), Redux, Tailwind CSS, MUI, Ant Design, Zod, React Hook Form, tabelas redimensionáveis e builds adaptados para ambientes de intranet.",
          "Atuação no desenvolvimento do motor front-end de uma plataforma interna white-label (SDUI) inspirada no VTEX IO.",
        ],
      },
      {
        title: "Infraestrutura & DevOps",
        items: [
          "Co-autoria do catálogo interno de GitLab CI/CD Components (templates reutilizáveis) para padronizar entregas de APIs, front-ends, apps mobile e infraestrutura em dezenas de repositórios.",
          "Pipelines no GitLab CI/CD (runners em intranet, versionamento automático por tag, execução de migrations antes do deploy e health check) e Jenkins (scripts Groovy).",
          "Automação de build e distribuição de APKs Android (Expo / React Native) com separação de ambientes e publicação automatizada com retenção de versões.",
          "Configuração de servidores Linux e Windows Server (IIS), containers com Docker, Docker Swarm, Traefik e Nginx.",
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
      id: "infra-idp",
      title: "Plataforma de Infraestrutura & Deploy Self-Hosted (IaC + GitOps)",
      shortTitle: "Plataforma Self-Hosted (IaC)",
      context: "Autoral · P&D",
      period: "2026",
      isPrivate: true,
      description:
        "Arquitetura de plataforma para provisionamento padronizado, seguro e automatizado de aplicações e serviços self-hosted em ambiente Linux.",
      shortDescription:
        "Infraestrutura modular como código com Terraform, Docker Swarm, Traefik, WireGuard, HashiCorp Vault, PostgreSQL, storage S3 e pipelines reutilizáveis no GitHub Actions.",
      links: [],
      highlights: [
        {
          label: "IaC & Entrega Contínua",
          text: "padronização de deploys com módulos reutilizáveis em Terraform (com state remoto e detecção automática de alterações) e orquestração em Docker Swarm. Biblioteca de workflows reutilizáveis no GitHub Actions com gates de ambiente e publicação de imagens em registry para execução controlada.",
        },
        {
          label: "Segurança & Rede Privada",
          text: "gestão centralizada de segredos com HashiCorp Vault e autenticação temporária via OIDC no CI/CD, eliminando credenciais estáticas em pipelines. Proxy reverso com Traefik (TLS automático, headers de segurança e suporte a WebSocket), VPN privada com WireGuard, isolamento de redes e acesso restrito para serviços internos.",
        },
        {
          label: "Dados & Storage",
          text: "operação de PostgreSQL (incluindo extensão vetorial) com isolamento lógico por banco e permissões de menor privilégio, migrations declarativas via Atlas integradas ao CI/CD e armazenamento de objetos compatível com S3.",
        },
        {
          label: "Serviços & Integrações com IA",
          text: "implantação, dimensionamento de recursos e hardening de aplicações operacionais, incluindo CRM com integração MCP para agentes de IA, serviço de extração web, ferramentas internas de modelagem e servidor colaborativo em tempo real.",
        },
      ],
    },
    {
      id: "geco",
      title: "Geco — Gestão Condominial",
      shortTitle: "Geco",
      context: "Autoral",
      period: "2026",
      isPrivate: false,
      description:
        "Aplicativo multiplataforma (Linux, Windows e Android) com arquitetura local-first para controle financeiro de administradoras de condomínios.",
      shortDescription:
        "Aplicativo multiplataforma local-first para controle financeiro condominial com Tauri 2, Rust, React e SQLite.",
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
          text: "construído com Tauri 2 (Rust), React, TypeScript e SQLite, com cálculos em centavos inteiros, suporte multi-condomínio, importação/exportação .xlsx multi-aba e interface responsiva com 5 temas.",
        },
        {
          label: "Segurança & Sincronização",
          text: "autenticação OAuth 2.0 com Google Drive (escopo restrito), armazenamento criptografado de sessão local e sincronização bidirecional com verificação de integridade e resolução de conflitos.",
        },
        {
          label: "Build & Release (DevOps)",
          text: "automação de build e empacotamento multiplataforma (Linux, Windows e Android), versionamento SemVer, publicação automatizada de releases via GitHub Actions sem expor o código-fonte e landing page estática na Vercel.",
        },
      ],
    },
    {
      id: "ci-catalog",
      title: "Catálogo de Componentes CI/CD",
      shortTitle: "Catálogo de Componentes CI/CD",
      context: "Plataforma · Level33",
      period: "2025 – 2026",
      isPrivate: true,
      description:
        "Biblioteca interna de GitLab CI/CD Components desenvolvida em co-autoria na Level33 (templates reutilizáveis) para padronizar build, versionamento e deploy entre equipes e ambientes.",
      shortDescription:
        "Catálogo de templates reutilizáveis de GitLab CI/CD Components para deploy em Docker, Windows IIS e build/entrega automatizada de apps Expo.",
      links: [],
      highlights: [
        {
          label: "Deploy em Intranet & Docker",
          text: "criação da pipeline para Docker em ambiente de intranet, separando versionamento, build, execução de migrations, deploy e publicação de tag, com controle de concorrência e verificação de saúde.",
        },
        {
          label: "Build & Entrega Mobile (Expo)",
          text: "criação do template de geração de APK para apps React Native/Expo com versionamento automático e publicação automatizada com política de retenção de versões anteriores.",
        },
        {
          label: "Padronização & Governança",
          text: "definição de contratos de entrada reutilizáveis, cobertura para ambientes Linux/Docker e Windows (IIS), além de apoio na adoção em dezenas de repositórios internos.",
        },
      ],
    },
    {
      id: "sistema-clones",
      title: "Sistema de Clones — Plataforma White-Label / CMS (SDUI)",
      shortTitle: "Sistema de Clones (SDUI)",
      context: "P&D · Level33",
      period: "2023 – 2024",
      isPrivate: true,
      description:
        "Projeto interno (MVP) desenvolvido em equipe na Level33, com arquitetura inspirada no VTEX IO para gerar e personalizar sistemas web de clientes a partir de configurações JSON.",
      shortDescription:
        "Plataforma interna white-label (MVP) com motor de renderização front-end Server-Driven UI em Next.js, rotas dinâmicas, theming via JSON e validação Zod em runtime.",
      links: [],
      highlights: [
        {
          label: "Motor de Renderização (Front-end)",
          text: "atuação principal na aplicação cliente em Next.js (App Router) e TypeScript, estruturando uma arquitetura Server-Driven UI com rotas dinâmicas, registro declarativo de componentes (Radix UI Themes, @medusajs/ui e Tailwind CSS), mapas interativos (Leaflet) e theming dinâmico via JSON.",
        },
        {
          label: "Formulários & Integração",
          text: "implementação de tabelas e formulários dinâmicos com geração de schemas de validação em runtime via Zod e React Hook Form, autenticação com NextAuth, estado global (Recoil) e integração com APIs .NET e SQL Server (stored procedures).",
        },
        {
          label: "Ecossistema & Colaboração",
          text: "integração com painel CMS visual (Next.js) e API orquestradora (NestJS e MongoDB) para leitura de metadados do banco e publicação versionada das configurações (fluxo estilo GitOps), além de fluxo com feature branches e documentação técnica no GitLab.",
        },
      ],
    },
  ],
  courses: [
    {
      title: "System Design",
      institution: "LINUXtips",
      period: "2026",
      status: "Em andamento",
      meta: "Treinamento · 8 meses",
      featured: true,
      description:
        "Foco em escalabilidade, tolerância a falhas, alta disponibilidade e arquitetura de sistemas distribuídos.",
      currentFocus:
        "Protocolos de rede (TCP/IP, HTTP, DNS), storage, RAID e I/O.",
      syllabus: [
        "Redes, storage, RAID e padrões de I/O",
        "CAP, ACID, BASE, PACELC, modelagem e indexação",
        "Cache, load balancers, proxies reversos, API gateways, BFFs e service mesh",
        "Monólitos vs. microsserviços, concorrência e paralelismo",
        "Comunicação síncrona (HTTP, REST, RPC, gRPC) e assíncrona (filas, eventos, streaming)",
        "Scale Cube, sharding, particionamento e replicação de dados",
        "CQRS, Saga, Event Sourcing e padrões de resiliência",
        "Deployments (blue/green, canary), capacity planning, testes de carga, bulkhead, cell-based, SPOF/DR e observabilidade",
      ],
    },
    {
      title: "Formação Full Stack - Hiring Coders #3",
      institution: "Gama Academy, VTEX",
      period: "Jun 2022",
    },
  ] as readonly ResumeCourse[],
} as const;
