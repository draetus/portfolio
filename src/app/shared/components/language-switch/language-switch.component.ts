import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Language } from '../../../core/i18n/language.model';
import { LanguageService } from '../../../core/i18n/language.service';

@Component({
  selector: 'app-language-switch',
  standalone: true,
  templateUrl: './language-switch.component.html',
  styleUrl: './language-switch.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LanguageSwitchComponent {

  private readonly languageService = inject(LanguageService);

  readonly languages = this.languageService.languages;
  readonly language = this.languageService.language;
  readonly t = this.languageService.t;

  select(language: Language): void {
    this.languageService.setLanguage(language);
  }
}
