import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CONTACT_INFO } from '../../core/constants/contact-info';
import { LanguageService } from '../../core/i18n/language.service';

interface ContactMethod {
  label: string;
  value: string;
  href: string;
  cta: string;
  external?: boolean;
  secondaryHref?: string;
  secondaryCta?: string;
}

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ContactComponent {

  readonly t = inject(LanguageService).t;

  readonly contactMethods = computed<ContactMethod[]>(() => {
    const t = this.t().contact;

    return [
      {
        label: 'LinkedIn',
        value: CONTACT_INFO.linkedinHandle,
        href: CONTACT_INFO.linkedinUrl,
        cta: t.linkedinCta,
        external: true
      },
      {
        label: t.emailLabel,
        value: CONTACT_INFO.email,
        href: `mailto:${CONTACT_INFO.email}`,
        cta: t.emailCta
      },
      {
        label: t.phoneLabel,
        value: CONTACT_INFO.phoneDisplay,
        href: CONTACT_INFO.phoneHref,
        cta: t.phoneCta,
        secondaryHref: CONTACT_INFO.whatsappUrl,
        secondaryCta: 'WhatsApp'
      }
    ];
  });
}
