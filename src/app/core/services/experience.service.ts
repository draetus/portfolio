import { Injectable, computed, inject } from '@angular/core';
import { Localized, localize } from '../i18n/language.model';
import { LanguageService } from '../i18n/language.service';
import { ExperienceItem, ExperienceShared, ExperienceText } from '../models/experience.model';

@Injectable({
  providedIn: 'root'
})
export class ExperienceService {

  private readonly language = inject(LanguageService);

  private readonly experienceItems: Localized<ExperienceShared, ExperienceText>[] = [
    {
      company: 'PalmSoft Tecnologia',
      en: {
        role: 'Backend Developer',
        location: 'Remote, Brazil',
        period: 'Mar 2019 — Present',
        description: 'Backend developer across five different products, taking on progressively more ownership of architecture, integrations and delivery over time — while staying hands-on with code throughout.',
        progression: ['Junior Developer', 'Mid-Level Developer', 'Senior Developer', 'Tech Lead', 'Tech Lead & Partner'],
        highlights: [
          'Delivered backend services for 5 production systems: a mobile community app, a sales and reporting platform, a 6-vertical modular platform, a hospitality access-control system, and a physical access-control platform I co-founded.',
          'Built 20+ third-party integrations across payment gateways, smart locks, facial recognition, hospital systems and hotel PMS platforms.',
          'Designed microservices architectures for high-volume asynchronous processing (batch jobs, retries, per-vendor fallback policies) across two access-control platforms.',
          'Responsibilities grew organically with the projects — my day-to-day focus has stayed on backend architecture and hands-on development.'
        ]
      },
      pt: {
        role: 'Desenvolvedor Backend',
        location: 'Remoto, Brasil',
        period: 'Mar 2019 — Atual',
        description: 'Desenvolvedor backend em cinco produtos diferentes, assumindo progressivamente mais responsabilidade sobre arquitetura, integrações e entregas — sempre com a mão no código.',
        progression: ['Desenvolvedor Júnior', 'Desenvolvedor Pleno', 'Desenvolvedor Sênior', 'Tech Lead', 'Tech Lead & Sócio'],
        highlights: [
          'Entreguei serviços backend para 5 sistemas em produção: um app comunitário mobile, uma plataforma de vendas e relatórios, uma plataforma modular com 6 verticais, um sistema de controle de acesso para hotelaria e uma plataforma de controle de acesso físico que cofundei.',
          'Construí mais de 20 integrações com terceiros, entre gateways de pagamento, fechaduras inteligentes, reconhecimento facial, sistemas hospitalares e PMS de hotéis.',
          'Projetei arquiteturas de microsserviços para processamento assíncrono de alto volume (jobs em lote, retries, políticas de fallback por fabricante) em duas plataformas de controle de acesso.',
          'As responsabilidades cresceram naturalmente com os projetos — meu foco no dia a dia continua sendo arquitetura backend e desenvolvimento prático.'
        ]
      }
    },
    {
      company: 'SulAmérica',
      en: {
        role: 'Backend Developer',
        location: 'Remote, Brazil',
        period: 'Aug 2021 — Present',
        description: 'Backend developer on ControlVP, SulAmérica\'s 15+ year core insurance and travel-insurance platform, plus Seguro Viagem REST, a satellite modernization project built alongside it.',
        highlights: [
          'Work across policies, claims, billing and commissioning inside a large, highly regulated legacy Java codebase (Spring, Hibernate, JSF/PrimeFaces, REST/SOAP, Oracle, DB2).',
          'Built a REST-to-SOAP translation layer and Kafka-based asynchronous flows for Seguro Viagem REST, a middleware modernizing access to the legacy travel-insurance services.',
          'Contribute to technical decisions within a culture that encourages developers to speak up beyond the formal scope of the role.'
        ]
      },
      pt: {
        role: 'Desenvolvedor Backend',
        location: 'Remoto, Brasil',
        period: 'Ago 2021 — Atual',
        description: 'Desenvolvedor backend no ControlVP, a plataforma core de seguros e seguro viagem da SulAmérica com mais de 15 anos, e no Seguro Viagem REST, um projeto satélite de modernização construído ao lado dela.',
        highlights: [
          'Atuo em apólices, sinistros, cobrança e comissionamento em uma grande base de código Java legada e altamente regulada (Spring, Hibernate, JSF/PrimeFaces, REST/SOAP, Oracle, DB2).',
          'Construí uma camada de tradução REST para SOAP e fluxos assíncronos com Kafka para o Seguro Viagem REST, um middleware que moderniza o acesso aos serviços legados de seguro viagem.',
          'Contribuo com decisões técnicas em uma cultura que incentiva os desenvolvedores a se posicionarem além do escopo formal da função.'
        ]
      }
    }
  ];

  readonly experiences = computed<ExperienceItem[]>(() => {
    const language = this.language.language();
    return this.experienceItems.map(item => localize(item, language));
  });
}
