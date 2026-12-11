import { Injectable, computed, inject } from '@angular/core';
import { Localized, localize } from '../i18n/language.model';
import { LanguageService } from '../i18n/language.service';
import { ProjectItem, ProjectShared, ProjectText } from '../models/project.model';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {

  private readonly language = inject(LanguageService);

  private readonly projectItems: Localized<ProjectShared, ProjectText>[] = [
    {
      slug: 'happyhelp',
      group: 'palmsoft',
      stack: ['Java', 'Spring Boot', 'Spring Data JPA', 'JWT', 'WebSocket/STOMP', 'React', 'Ionic/Cordova', 'Redux-Saga', 'Firebase'],
      featured: false,
      en: {
        name: 'HappyHelp',
        company: 'PalmSoft Tecnologia',
        role: 'Junior Developer',
        summary: 'Mobile community help network (React + Ionic/Cordova) connecting people offering and seeking help nearby, backed by a Java/Spring Boot API. My first professional project — started as a Junior Developer supported by a senior engineer and grew into full backend ownership.',
        highlights: [
          'Implemented Haversine-based geolocation queries to search and rank users and places by proximity — first hands-on work with geospatial data.',
          'Built a real-time chat feature with WebSocket + STOMP, including connection-handshake authentication, presence tracking and paginated message history.',
          'Delivered gamification (challenges, in-app currency), subscription plans with payment checkout, and an admin moderation module.'
        ]
      },
      pt: {
        name: 'HappyHelp',
        company: 'PalmSoft Tecnologia',
        role: 'Desenvolvedor Júnior',
        summary: 'Rede comunitária de ajuda mobile (React + Ionic/Cordova) que conecta pessoas que oferecem e procuram ajuda por perto, com uma API em Java/Spring Boot. Meu primeiro projeto profissional — comecei como Desenvolvedor Júnior com apoio de um engenheiro sênior e passei a ser responsável por todo o backend.',
        highlights: [
          'Implementei consultas de geolocalização com a fórmula de Haversine para buscar e ordenar usuários e locais por proximidade — meu primeiro contato prático com dados geoespaciais.',
          'Construí um chat em tempo real com WebSocket + STOMP, incluindo autenticação no handshake da conexão, controle de presença e histórico de mensagens paginado.',
          'Entreguei gamificação (desafios, moeda interna), planos de assinatura com checkout de pagamento e um módulo administrativo de moderação.'
        ]
      }
    },
    {
      slug: 'arca',
      group: 'palmsoft',
      stack: ['Java', 'Spring Boot', 'Spring Data JPA', 'Spring Security', 'PostgreSQL', 'AWS S3', 'React'],
      featured: false,
      en: {
        name: 'Arca',
        company: 'PalmSoft Tecnologia',
        role: 'Mid-Level Developer',
        summary: 'Reporting and dashboard platform for intercity bus ticket sales and route management, built with Java/Spring Boot and a React frontend, consolidating sales, operations and financial data into analytics views.',
        highlights: [
          'Integrated and queried multiple independent databases (operations, sales, finance) inside a single application, each with its own connection pool, EntityManager and TransactionManager.',
          'Optimized native analytical queries for sales and financial dashboards aggregated by route, carrier, product and period.',
          'Tuned HikariCP connection pools to support concurrent access across multiple data sources without bottlenecks.'
        ]
      },
      pt: {
        name: 'Arca',
        company: 'PalmSoft Tecnologia',
        role: 'Desenvolvedor Pleno',
        summary: 'Plataforma de relatórios e dashboards para venda de passagens rodoviárias intermunicipais e gestão de rotas, construída com Java/Spring Boot e frontend em React, consolidando dados de vendas, operação e financeiro em visões analíticas.',
        highlights: [
          'Integrei e consultei múltiplos bancos de dados independentes (operação, vendas, financeiro) em uma única aplicação, cada um com seu próprio pool de conexões, EntityManager e TransactionManager.',
          'Otimizei consultas analíticas nativas para dashboards de vendas e financeiro agregados por rota, operadora, produto e período.',
          'Ajustei os pools de conexão do HikariCP para suportar acesso concorrente a várias fontes de dados sem gargalos.'
        ]
      }
    },
    {
      slug: 'bewiki',
      group: 'palmsoft',
      stack: ['Java 11', 'Spring Boot', 'Spring Data JPA', 'Spring Security', 'PostgreSQL', 'Liquibase', 'OpenAPI/Swagger', 'AWS S3'],
      featured: false,
      en: {
        name: 'Bewiki',
        company: 'PalmSoft Tecnologia',
        role: 'Senior Developer',
        summary: 'Modular backend platform serving six independent business verticals — healthcare scheduling, short/long-stay rentals, marketplace, car rental, parking and coworking — as sole backend developer and de facto technical owner.',
        highlights: [
          'Owned backend architecture and data modeling for 6 business modules sharing common auth, billing and infrastructure.',
          'Delivered 15+ third-party integrations: payment gateways, digital signature, smart locks, WhatsApp/push notifications, address lookup and hotel PMS sync.',
          'Built a satellite service integrating with the Tasy hospital system, automating doctor-registry sync and patient budget processing via scheduled jobs.'
        ]
      },
      pt: {
        name: 'Bewiki',
        company: 'PalmSoft Tecnologia',
        role: 'Desenvolvedor Sênior',
        summary: 'Plataforma backend modular atendendo seis verticais de negócio independentes — agendamento de saúde, locação de curta e longa temporada, marketplace, aluguel de carros, estacionamento e coworking — como único desenvolvedor backend e responsável técnico de fato.',
        highlights: [
          'Fui responsável pela arquitetura backend e pela modelagem de dados de 6 módulos de negócio que compartilham autenticação, cobrança e infraestrutura.',
          'Entreguei mais de 15 integrações com terceiros: gateways de pagamento, assinatura digital, fechaduras inteligentes, notificações por WhatsApp/push, busca de endereço e sincronização com PMS de hotéis.',
          'Construí um serviço satélite integrado ao sistema hospitalar Tasy, automatizando a sincronização do cadastro de médicos e o processamento de orçamentos de pacientes com jobs agendados.'
        ]
      }
    },
    {
      slug: 'habitat',
      group: 'palmsoft',
      stack: ['Java', 'Spring Boot', 'Microservices', 'Azure Face API', 'Tuya', 'Segware', 'AWS EC2/S3', 'React', 'React Native'],
      featured: false,
      en: {
        name: 'Habitat',
        company: 'PalmSoft Tecnologia',
        role: 'Tech Lead',
        summary: 'Hospitality access and guest-management platform with facial check-in and smart-lock access control — my first project as Tech Lead, sole backend developer and owner of every technical decision.',
        highlights: [
          'Designed a 4-service microservices architecture (REST API, async batch processor, email sender, S3 gateway) to handle high-volume asynchronous processing.',
          'Integrated smart locks (Tuya) and facial recognition (Segware, Azure Face API) for a facial check-in flow, plus Stays PMS synchronization.',
          'Led infrastructure sizing and cost decisions on AWS EC2, learning to balance architectural ambition against real team capacity.'
        ]
      },
      pt: {
        name: 'Habitat',
        company: 'PalmSoft Tecnologia',
        role: 'Tech Lead',
        summary: 'Plataforma de acesso e gestão de hóspedes para hotelaria, com check-in facial e controle de acesso por fechaduras inteligentes — meu primeiro projeto como Tech Lead, único desenvolvedor backend e responsável por todas as decisões técnicas.',
        highlights: [
          'Projetei uma arquitetura de 4 microsserviços (API REST, processador assíncrono em lote, envio de e-mails, gateway para S3) para processamento assíncrono de alto volume.',
          'Integrei fechaduras inteligentes (Tuya) e reconhecimento facial (Segware, Azure Face API) em um fluxo de check-in facial, além da sincronização com o PMS Stays.',
          'Conduzi o dimensionamento da infraestrutura e as decisões de custo na AWS EC2, aprendendo a equilibrar a ambição da arquitetura com a capacidade real do time.'
        ]
      }
    },
    {
      slug: 'controle-de-acesso',
      group: 'palmsoft',
      stack: ['Java', 'Spring Boot', 'Microservices', 'Tuya', 'Hikvision', 'Segware', 'VPN', 'Prometheus', 'Micrometer', 'AWS'],
      featured: true,
      en: {
        name: 'Aegis - Access Control',
        company: 'PalmSoft Tecnologia',
        role: 'Tech Lead & Partner',
        summary: 'Founder and Technical Lead of a physical access-control integration platform connecting dozens of lock, turnstile and facial-recognition vendors behind a single configurable interface — now running with 1,000+ devices simultaneously connected in production.',
        highlights: [
          'Planned and led the product from concept, including migrating the entire client base from the previous platform (Habitat).',
          'Designed a 5-service microservices architecture, including a dedicated service isolating sensitive VPN/hardware communication from the rest of the backend.',
          'Built per-vendor fallback and retry policies for unreliable hardware (locks, turnstiles, cameras), backed by Prometheus/Micrometer monitoring.',
          'Own technical decisions plus business strategy: performance/cost trade-offs, security risk assessment, and a roadmap toward SQS/EventBridge, Kubernetes and an independent spin-off company.'
        ]
      },
      pt: {
        name: 'Aegis - Controle de Acesso',
        company: 'PalmSoft Tecnologia',
        role: 'Tech Lead & Sócio',
        summary: 'Fundador e Líder Técnico de uma plataforma de integração para controle de acesso físico que conecta dezenas de fabricantes de fechaduras, catracas e reconhecimento facial em uma única interface configurável — hoje com mais de 1.000 dispositivos conectados simultaneamente em produção.',
        highlights: [
          'Planejei e conduzi o produto desde a concepção, incluindo a migração de toda a base de clientes da plataforma anterior (Habitat).',
          'Projetei uma arquitetura de 5 microsserviços, incluindo um serviço dedicado que isola a comunicação sensível com VPN e hardware do restante do backend.',
          'Construí políticas de fallback e retry por fabricante para hardware instável (fechaduras, catracas, câmeras), com monitoramento via Prometheus/Micrometer.',
          'Sou responsável pelas decisões técnicas e pela estratégia de negócio: trade-offs de performance e custo, avaliação de riscos de segurança e um roadmap rumo a SQS/EventBridge, Kubernetes e uma empresa spin-off independente.'
        ]
      }
    },
    {
      slug: 'controlvp',
      group: 'sulamerica',
      stack: ['Spring Framework', 'Hibernate', 'ActiveMQ', 'JSF/PrimeFaces', 'REST', 'SOAP', 'Oracle', 'DB2', 'JasperReports', 'Docker', 'Jenkins'],
      featured: true,
      en: {
        name: 'ControlVP',
        company: 'SulAmérica',
        role: 'Mid-Level Developer',
        summary: 'Core insurance, pension and travel-insurance platform at SulAmérica with 15+ years in production — a large multi-module Java system supporting policies, claims, redemptions, billing, commissioning and regulatory compliance.',
        highlights: [
          'Work transversally across business domains (policies, claims, billing, commissioning) inside a large, highly critical legacy codebase.',
          'Contribute to technical decisions within a culture that encourages developer input beyond the formal scope of the role.',
          'Navigate and safely evolve a 15+ year-old system covering regulatory compliance (FATCA, PEP, LGPD, SUSEP) and integrations with PeopleSoft and external partners.'
        ]
      },
      pt: {
        name: 'ControlVP',
        company: 'SulAmérica',
        role: 'Desenvolvedor Pleno',
        summary: 'Plataforma core de seguros, previdência e seguro viagem da SulAmérica, com mais de 15 anos em produção — um grande sistema Java multimódulo que sustenta apólices, sinistros, resgates, cobrança, comissionamento e conformidade regulatória.',
        highlights: [
          'Atuo de forma transversal entre domínios de negócio (apólices, sinistros, cobrança, comissionamento) em uma base de código legada grande e altamente crítica.',
          'Contribuo com decisões técnicas em uma cultura que incentiva a participação dos desenvolvedores além do escopo formal da função.',
          'Navego e evoluo com segurança um sistema de mais de 15 anos que cobre conformidade regulatória (FATCA, PEP, LGPD, SUSEP) e integrações com PeopleSoft e parceiros externos.'
        ]
      }
    },
    {
      slug: 'seguroviagem-rest',
      group: 'sulamerica',
      stack: ['Spring Boot', 'Swagger/OpenAPI', 'Keycloak', 'Apache Kafka', 'REST', 'SOAP', 'BDD'],
      featured: false,
      en: {
        name: 'Seguro Viagem REST',
        company: 'SulAmérica',
        role: 'Mid-Level Developer',
        summary: 'Satellite middleware modernizing access to SulAmérica’s travel-insurance core by exposing a modern, documented REST API that translates and forwards requests to the legacy SOAP services.',
        highlights: [
          'Led development jointly with a junior developer, working directly with senior architects on architecture decisions.',
          'Built a REST-to-SOAP translation layer with intermediate response-code validation and consistent error handling for REST consumers.',
          'Used Apache Kafka to add asynchronous variants for heavier operations (bulk policy issuance, cancellations) alongside the original synchronous flows.'
        ]
      },
      pt: {
        name: 'Seguro Viagem REST',
        company: 'SulAmérica',
        role: 'Desenvolvedor Pleno',
        summary: 'Middleware satélite que moderniza o acesso ao core de seguro viagem da SulAmérica, expondo uma API REST moderna e documentada que traduz e encaminha as requisições para os serviços SOAP legados.',
        highlights: [
          'Conduzi o desenvolvimento junto com um desenvolvedor júnior, trabalhando diretamente com arquitetos seniores nas decisões de arquitetura.',
          'Construí uma camada de tradução REST para SOAP com validação intermediária dos códigos de resposta e tratamento de erros consistente para os consumidores REST.',
          'Usei Apache Kafka para criar variantes assíncronas das operações mais pesadas (emissão de apólices em lote, cancelamentos) ao lado dos fluxos síncronos originais.'
        ]
      }
    },
    {
      slug: 'live-poll',
      group: 'personal',
      stack: ['Node.js', 'TypeScript', 'Express 5', 'WebSocket (ws)', 'Zod', 'React 19', 'Vite', 'Tailwind CSS', 'Vitest', 'GitHub Actions'],
      featured: false,
      url: 'https://live-poll-express.vercel.app',
      repositoryUrl: 'https://github.com/draetus/live-poll-express',
      en: {
        name: 'Live Poll',
        company: 'Personal Project',
        role: 'Full-Stack Developer',
        summary: 'Real-time polling app: create a poll, share the link or QR code, and watch votes update on every open screen with no refresh. Express 5 and the plain ws library on the backend, React 19 on the frontend, deployed on Render and Vercel.',
        highlights: [
          'Hand-wrote the WebSocket layer on plain ws instead of Socket.IO: rooms, heartbeat, Origin check, per-connection message limits and close codes.',
          'Used ports and adapters: REST handles commands (create, vote, close) while the socket only pushes events, keeping the business rules testable without sockets.',
          'Built a resilient client with exponential backoff, jitter and automatic re-subscription, plus a cold-start banner for the free-tier API.',
          'Covered with ~265 Vitest tests (unit, integration against a real server, and full page tests with a fake WebSocket), validated by mutation testing and run in GitHub Actions CI.'
        ]
      },
      pt: {
        name: 'Live Poll',
        company: 'Projeto Pessoal',
        role: 'Desenvolvedor Full-Stack',
        summary: 'App de enquetes em tempo real: crie uma enquete, compartilhe o link ou o QR code e veja os votos atualizarem em todas as telas abertas, sem recarregar a página. Express 5 e a biblioteca ws pura no backend, React 19 no frontend, publicado no Render e na Vercel.',
        highlights: [
          'Escrevi à mão a camada WebSocket sobre a biblioteca ws, sem Socket.IO: salas, heartbeat, verificação de Origin, limite de mensagens por conexão e códigos de fechamento.',
          'Usei portas e adaptadores: o REST cuida dos comandos (criar, votar, encerrar) e o socket só envia eventos, mantendo as regras de negócio testáveis sem sockets.',
          'Construí um cliente resiliente com backoff exponencial, jitter e reinscrição automática, além de um aviso de cold start para a API no plano gratuito.',
          'Coberto por ~265 testes com Vitest (unitários, de integração contra um servidor real e de página completa com um WebSocket falso), validados por testes de mutação e executados no CI do GitHub Actions.'
        ]
      }
    }
  ];

  readonly projects = computed<ProjectItem[]>(() => {
    const language = this.language.language();
    return this.projectItems.map(item => localize(item, language));
  });
}
