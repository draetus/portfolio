import { Language } from './language.model';

const en = {
  meta: {
    title: 'Maurício de Farias Jr. | Backend Developer',
    description: 'Maurício Macário de Farias Jr. — Backend Developer specialized in Java, Spring Boot, AWS and microservices. 7+ years building and scaling backend systems, open to remote and international opportunities.'
  },
  nav: {
    home: 'Home',
    experience: 'Experience',
    projects: 'Projects',
    skills: 'Skills',
    contact: 'Contact'
  },
  common: {
    downloadCv: 'Download CV'
  },
  navbar: {
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    languageSwitch: 'Choose language'
  },
  footer: {
    tagline: 'Backend Engineer building scalable systems with Java, Spring Boot and AWS.',
    location: 'Remote · Brazil (GMT-3) · Open to international opportunities',
    navigationLabel: 'Footer navigation',
    navigation: 'Navigation',
    getInTouch: 'Get in touch',
    rights: 'All rights reserved.',
    builtWith: 'Built with Angular & TailwindCSS'
  },
  home: {
    subtitle: 'Java Backend Engineer',
    greeting: "Hi, I'm",
    headline: 'Building scalable backend solutions with Java, Spring Boot and AWS.',
    introBefore: 'Backend Engineer with more than',
    introHighlight: '7 years of experience',
    introAfter: 'designing scalable backend solutions. Specialized in Java, Spring Boot, Microservices, REST APIs, AWS, Kafka, Docker, PostgreSQL and MongoDB. Currently developing backend services for a large-scale insurance platform, with hands-on experience taking systems from architecture to production across mobile apps, enterprise platforms and legacy modernization.',
    techStack: ['Java', 'Spring Boot', 'Microservices', 'REST APIs', 'AWS', 'Kafka', 'Docker', 'Kubernetes', 'PostgreSQL', 'MongoDB', 'Distributed Systems', 'CI/CD']
  },
  experience: {
    eyebrow: 'Experience',
    title: '7+ years of hands-on backend engineering for remote teams',
    intro: 'Java backend engineer with a consistent record of shipping and owning production systems — from a first mobile app backend to a large-scale insurance platform. This page covers the two companies where that experience was built, and how my responsibilities grew along the way.',
    cardTitle: 'International-ready profile',
    cardItems: [
      '7+ years of backend engineering experience',
      'Open to remote opportunities and international recruitment',
      'Focus on scalable Java, Spring Boot and cloud-native solutions',
      'Strong communication aligned with recruiter expectations'
    ],
    pills: ['Java', 'Spring Boot', 'AWS', 'Microservices', 'REST APIs'],
    companiesTitle: 'Companies',
    companiesDescription: 'Organized to make recruiter review fast and clear. Each entry highlights the company, role, location and measurable delivery results.',
    achievementsTitle: 'Key achievements',
    achievements: [
      'Delivered production backend systems across 7 projects in 7+ years, from mobile apps to enterprise insurance platforms.',
      'Supported systems handling 50k+ daily requests across distributed services.',
      'Reduced recurring incidents by 30–40% through reliable production troubleshooting.',
      'Co-founded and still help maintain a platform running 1,000+ connected devices in production.'
    ],
    summaryTitle: 'Recruiter-friendly summary',
    summary: [
      'Java & Spring Boot expert with strong AWS and backend architecture experience.',
      'Remote and international hiring ready, with clear, async-friendly communication.',
      'Hands-on backend developer across mobile, enterprise and legacy systems, comfortable owning a service end-to-end.'
    ]
  },
  projects: {
    eyebrow: 'Projects',
    title: 'Seven years of hands-on backend development, from Junior Developer to co-founding a production platform',
    intro: "A chronological look at the systems I've built, from my first mobile backend to a physical access-control platform I co-founded and a 15+ year-old insurance core I help evolve today. Each project reflects the technical decisions and trade-offs behind it.",
    cardTitle: 'Career at a glance',
    cardItems: [
      '7 production systems shipped across 2 companies over 7+ years',
      'Backend architecture ranging from mobile social apps to enterprise legacy platforms',
      'Hands-on with microservices, monoliths, async processing and REST/SOAP integration',
      'Co-founded and still help maintain a platform running 1,000+ connected devices in production'
    ],
    pills: ['Java', 'Spring Boot', 'Microservices', 'AWS', 'REST/SOAP'],
    tabsLabel: 'Projects by context',
    tabs: {
      sulamerica: {
        label: 'SulAmérica',
        description: 'Backend engineering on a large, highly regulated insurance and travel-insurance platform.'
      },
      palmsoft: {
        label: 'PalmSoft',
        description: 'Progression from Junior Developer to Senior Developer and Tech Lead, before co-founding Controle de Acesso.'
      },
      personal: {
        label: 'Personal Projects',
        description: 'Side projects where I explore technologies and architectures outside my day-to-day stack.'
      }
    },
    featured: 'Featured',
    liveDemo: 'Live demo',
    sourceCode: 'Source code'
  },
  skills: {
    eyebrow: 'Skills',
    title: 'Technical strengths for backend engineering and remote delivery',
    intro: 'A carefully organized skill set built for international roles and recruiter review. This page highlights the most relevant technologies and capabilities for backend, cloud and high-performance systems.',
    summaryTitle: 'Recruiter-ready coverage',
    summaryItems: [
      'Backend-first profile with strong Java + Spring Boot expertise',
      'Structured architecture and migration patterns for scalable systems',
      'Resilience practices like retry, circuit breaker and disaster recovery',
      'API documentation with Swagger / OpenAPI and clear operations culture',
      'Remote-friendly collaboration, DevOps and Zero Trust mindset'
    ]
  },
  contact: {
    eyebrow: 'Contact',
    title: "Let's talk about your next backend hire",
    intro: 'Open to remote and international opportunities as a Backend Engineer or FullStack Engineer. Reach out directly through any of the channels below — I typically respond within a day.',
    cardTitle: 'Ready when you are',
    cardItems: [
      'Open to remote roles and international recruitment',
      '7+ years in backend engineering across mobile, enterprise and legacy systems',
      'Comfortable with async communication across time zones'
    ],
    linkedinCta: 'Connect on LinkedIn',
    emailLabel: 'Email',
    emailCta: 'Send an email',
    phoneLabel: 'Phone',
    phoneCta: 'Call'
  },
  notFound: {
    title: 'Page not found',
    message: "The page you're looking for doesn't exist or may have moved. Use the links below to get back on track.",
    backHome: 'Back to Home',
    viewProjects: 'View Projects'
  }
};

export type Translations = typeof en;

const pt: Translations = {
  meta: {
    title: 'Maurício de Farias Jr. | Desenvolvedor Backend',
    description: 'Maurício Macário de Farias Jr. — Desenvolvedor Backend especializado em Java, Spring Boot, AWS e microsserviços. Mais de 7 anos construindo e escalando sistemas backend, aberto a oportunidades remotas e internacionais.'
  },
  nav: {
    home: 'Início',
    experience: 'Experiência',
    projects: 'Projetos',
    skills: 'Habilidades',
    contact: 'Contato'
  },
  common: {
    downloadCv: 'Baixar CV'
  },
  navbar: {
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    languageSwitch: 'Escolher idioma'
  },
  footer: {
    tagline: 'Engenheiro Backend construindo sistemas escaláveis com Java, Spring Boot e AWS.',
    location: 'Remoto · Brasil (GMT-3) · Aberto a oportunidades internacionais',
    navigationLabel: 'Navegação do rodapé',
    navigation: 'Navegação',
    getInTouch: 'Entre em contato',
    rights: 'Todos os direitos reservados.',
    builtWith: 'Feito com Angular & TailwindCSS'
  },
  home: {
    subtitle: 'Engenheiro Backend Java',
    greeting: 'Olá, eu sou',
    headline: 'Construindo soluções backend escaláveis com Java, Spring Boot e AWS.',
    introBefore: 'Engenheiro Backend com mais de',
    introHighlight: '7 anos de experiência',
    introAfter: 'projetando soluções backend escaláveis. Especializado em Java, Spring Boot, Microsserviços, APIs REST, AWS, Kafka, Docker, PostgreSQL e MongoDB. Atualmente desenvolvo serviços backend para uma plataforma de seguros de grande porte, com experiência prática levando sistemas da arquitetura à produção em apps mobile, plataformas corporativas e modernização de sistemas legados.',
    techStack: ['Java', 'Spring Boot', 'Microsserviços', 'APIs REST', 'AWS', 'Kafka', 'Docker', 'Kubernetes', 'PostgreSQL', 'MongoDB', 'Sistemas Distribuídos', 'CI/CD']
  },
  experience: {
    eyebrow: 'Experiência',
    title: 'Mais de 7 anos de engenharia backend na prática para times remotos',
    intro: 'Engenheiro backend Java com histórico consistente de entregar e assumir sistemas em produção — do backend do meu primeiro app mobile a uma plataforma de seguros de grande porte. Esta página cobre as duas empresas onde essa experiência foi construída e como minhas responsabilidades cresceram ao longo do caminho.',
    cardTitle: 'Perfil pronto para o mercado internacional',
    cardItems: [
      'Mais de 7 anos de experiência em engenharia backend',
      'Aberto a oportunidades remotas e recrutamento internacional',
      'Foco em soluções escaláveis com Java, Spring Boot e cloud-native',
      'Comunicação clara, alinhada às expectativas de recrutadores'
    ],
    pills: ['Java', 'Spring Boot', 'AWS', 'Microsserviços', 'APIs REST'],
    companiesTitle: 'Empresas',
    companiesDescription: 'Organizado para tornar a análise de recrutadores rápida e clara. Cada item destaca empresa, cargo, localização e resultados concretos de entrega.',
    achievementsTitle: 'Principais conquistas',
    achievements: [
      'Entreguei sistemas backend em produção em 7 projetos ao longo de mais de 7 anos, de apps mobile a plataformas corporativas de seguros.',
      'Dei suporte a sistemas que processam mais de 50 mil requisições diárias em serviços distribuídos.',
      'Reduzi incidentes recorrentes em 30–40% com investigação e correção consistentes em produção.',
      'Cofundei e ainda ajudo a manter uma plataforma com mais de 1.000 dispositivos conectados em produção.'
    ],
    summaryTitle: 'Resumo para recrutadores',
    summary: [
      'Especialista em Java e Spring Boot, com forte experiência em AWS e arquitetura backend.',
      'Pronto para contratação remota e internacional, com comunicação clara e adaptada ao trabalho assíncrono.',
      'Desenvolvedor backend prático em sistemas mobile, corporativos e legados, à vontade para assumir um serviço de ponta a ponta.'
    ]
  },
  projects: {
    eyebrow: 'Projetos',
    title: 'Sete anos de desenvolvimento backend na prática, de Desenvolvedor Júnior a cofundador de uma plataforma em produção',
    intro: 'Um olhar cronológico sobre os sistemas que construí, do meu primeiro backend mobile a uma plataforma de controle de acesso físico que cofundei e a um core de seguros com mais de 15 anos que ajudo a evoluir hoje. Cada projeto reflete as decisões técnicas e os trade-offs por trás dele.',
    cardTitle: 'Carreira em resumo',
    cardItems: [
      '7 sistemas entregues em produção em 2 empresas ao longo de mais de 7 anos',
      'Arquitetura backend de apps sociais mobile a plataformas corporativas legadas',
      'Experiência prática com microsserviços, monólitos, processamento assíncrono e integração REST/SOAP',
      'Cofundei e ainda ajudo a manter uma plataforma com mais de 1.000 dispositivos conectados em produção'
    ],
    pills: ['Java', 'Spring Boot', 'Microsserviços', 'AWS', 'REST/SOAP'],
    tabsLabel: 'Projetos por contexto',
    tabs: {
      sulamerica: {
        label: 'SulAmérica',
        description: 'Engenharia backend em uma plataforma de seguros e seguro viagem de grande porte e altamente regulada.'
      },
      palmsoft: {
        label: 'PalmSoft',
        description: 'Evolução de Desenvolvedor Júnior a Desenvolvedor Sênior e Tech Lead, antes de cofundar o Controle de Acesso.'
      },
      personal: {
        label: 'Projetos Pessoais',
        description: 'Projetos paralelos em que exploro tecnologias e arquiteturas fora da minha stack do dia a dia.'
      }
    },
    featured: 'Destaque',
    liveDemo: 'Ver demo',
    sourceCode: 'Código-fonte'
  },
  skills: {
    eyebrow: 'Habilidades',
    title: 'Pontos fortes técnicos para engenharia backend e trabalho remoto',
    intro: 'Um conjunto de habilidades organizado para vagas internacionais e para a análise de recrutadores. Esta página destaca as tecnologias e competências mais relevantes para sistemas backend, cloud e de alta performance.',
    summaryTitle: 'Cobertura para recrutadores',
    summaryItems: [
      'Perfil focado em backend, com forte domínio de Java + Spring Boot',
      'Padrões de arquitetura e de migração para sistemas escaláveis',
      'Práticas de resiliência como retry, circuit breaker e disaster recovery',
      'Documentação de APIs com Swagger / OpenAPI e cultura operacional clara',
      'Colaboração remota, DevOps e mentalidade Zero Trust'
    ]
  },
  contact: {
    eyebrow: 'Contato',
    title: 'Vamos conversar sobre a sua próxima contratação backend',
    intro: 'Aberto a oportunidades remotas e internacionais como Engenheiro Backend ou Engenheiro FullStack. Fale comigo diretamente por qualquer um dos canais abaixo — normalmente respondo em até um dia.',
    cardTitle: 'Pronto quando você estiver',
    cardItems: [
      'Aberto a vagas remotas e recrutamento internacional',
      'Mais de 7 anos em engenharia backend em sistemas mobile, corporativos e legados',
      'À vontade com comunicação assíncrona entre fusos horários'
    ],
    linkedinCta: 'Conectar no LinkedIn',
    emailLabel: 'E-mail',
    emailCta: 'Enviar um e-mail',
    phoneLabel: 'Telefone',
    phoneCta: 'Ligar'
  },
  notFound: {
    title: 'Página não encontrada',
    message: 'A página que você procura não existe ou foi movida. Use os links abaixo para voltar ao caminho certo.',
    backHome: 'Voltar ao início',
    viewProjects: 'Ver projetos'
  }
};

export const TRANSLATIONS: Record<Language, Translations> = { en, pt };
