import { Injectable, computed, inject } from '@angular/core';
import { Localized, localize } from '../i18n/language.model';
import { LanguageService } from '../i18n/language.service';
import { SkillCategory, SkillShared, SkillText } from '../models/skill.model';

@Injectable({
  providedIn: 'root'
})
export class SkillsService {

  private readonly language = inject(LanguageService);

  private readonly categoryItems: Localized<SkillShared, SkillText>[] = [
    {
      en: {
        title: 'Programming & Backend',
        summary: 'Core backend languages and frameworks for enterprise-grade Java-based systems.'
      },
      pt: {
        title: 'Programação & Backend',
        summary: 'Linguagens e frameworks backend essenciais para sistemas corporativos baseados em Java.'
      },
      keywords: [
        'Java',
        'TypeScript',
        'JavaScript',
        'Spring Boot',
        'Spring Data JPA',
        'Spring Security',
        'Hibernate'
      ]
    },
    {
      en: {
        title: 'API & Integration',
        summary: 'Service design skills for API-first systems, internal integrations and legacy modernization.'
      },
      pt: {
        title: 'APIs & Integração',
        summary: 'Design de serviços para sistemas API-first, integrações internas e modernização de legados.'
      },
      keywords: [
        'REST APIs',
        'SOAP',
        'Microservices',
        'Kafka',
        'SQS',
        'SNS'
      ]
    },
    {
      en: {
        title: 'Architecture & Patterns',
        summary: 'Software architecture styles and design patterns for maintainable, scalable backend platforms.'
      },
      pt: {
        title: 'Arquitetura & Padrões',
        summary: 'Estilos de arquitetura de software e padrões de projeto para plataformas backend sustentáveis e escaláveis.'
      },
      keywords: [
        'Monolithic',
        'Layered Architecture',
        'Hexagonal Architecture',
        'Clean Architecture',
        'Microkernel',
        'Space-Based Architecture',
        'Cell-Based Architecture',
        'Event-Driven Architecture'
      ]
    },
    {
      en: {
        title: 'Transition Architecture',
        summary: 'Migration and modernization patterns used to evolve systems without business disruption.'
      },
      pt: {
        title: 'Arquitetura de Transição',
        summary: 'Padrões de migração e modernização para evoluir sistemas sem interromper o negócio.'
      },
      keywords: [
        'Strangler Fig',
        'Anti-Corruption Layer',
        'Change Data Capture',
        'Dark Launch',
        'Migration Patterns'
      ]
    },
    {
      en: {
        title: 'Resilience & Reliability',
        summary: 'Operational resilience practices that protect services from failure and improve availability.'
      },
      pt: {
        title: 'Resiliência & Confiabilidade',
        summary: 'Práticas de resiliência operacional que protegem os serviços contra falhas e aumentam a disponibilidade.'
      },
      keywords: [
        'Retry',
        'Timeout',
        'Circuit Breaker',
        'Bulkhead',
        'Backup',
        'Disaster Recovery',
        'High Availability'
      ]
    },
    {
      en: {
        title: 'Documentation & Quality',
        summary: 'API documentation and delivery practices that help teams release safe, well-defined software.'
      },
      pt: {
        title: 'Documentação & Qualidade',
        summary: 'Documentação de APIs e práticas de entrega que ajudam times a lançar software seguro e bem definido.'
      },
      keywords: [
        'Swagger',
        'OpenAPI',
        'CI/CD',
        'Unit Testing',
        'Integration Testing',
        'Functional Testing',
        'TDD',
        'Design Patterns'
      ]
    },
    {
      en: {
        title: 'Observability & Monitoring',
        summary: 'Monitoring, metrics and observability tools for production telemetry and alerting.'
      },
      pt: {
        title: 'Observabilidade & Monitoramento',
        summary: 'Ferramentas de monitoramento, métricas e observabilidade para telemetria e alertas em produção.'
      },
      keywords: [
        'Prometheus',
        'Grafana',
        'OpenTelemetry',
        'Metrics',
        'Tracing',
        'Logging'
      ]
    },
    {
      en: {
        title: 'Cloud & Deployment',
        summary: 'Modern cloud-native tooling and deployment practices that increase scalability and reliability.'
      },
      pt: {
        title: 'Cloud & Deploy',
        summary: 'Ferramentas cloud-native e práticas de deploy modernas que aumentam escalabilidade e confiabilidade.'
      },
      keywords: [
        'AWS',
        'Docker',
        'Kubernetes',
        'CI/CD'
      ]
    },
    {
      en: {
        title: 'Databases & Storage',
        summary: 'Relational and NoSQL storage expertise for high-throughput backend services.'
      },
      pt: {
        title: 'Bancos de Dados & Armazenamento',
        summary: 'Experiência com armazenamento relacional e NoSQL para serviços backend de alto volume.'
      },
      keywords: [
        'PostgreSQL',
        'MySQL',
        'Oracle',
        'MongoDB',
        'DynamoDB'
      ]
    },
    {
      en: {
        title: 'Culture & Collaboration',
        summary: 'Remote-friendly engineering culture, DevOps practices and modern collaboration methods.'
      },
      pt: {
        title: 'Cultura & Colaboração',
        summary: 'Cultura de engenharia remota, práticas DevOps e métodos modernos de colaboração.'
      },
      keywords: [
        'Git',
        'GitHub',
        'GitHub Copilot',
        'Jira',
        'Confluence',
        'AI-assisted development',
        'ChatGPT',
        'Claude',
        'Gemini',
        'DevOps',
        'Zero Trust'
      ]
    }
  ];

  readonly categories = computed<SkillCategory[]>(() => {
    const language = this.language.language();
    return this.categoryItems.map(item => localize(item, language));
  });
}
