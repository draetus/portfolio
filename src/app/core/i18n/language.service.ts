import { DOCUMENT } from '@angular/common';
import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { DEFAULT_LANGUAGE, LANGUAGES, Language } from './language.model';
import { TRANSLATIONS } from './translations';

const STORAGE_KEY = 'portfolio.language';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {

  private readonly document = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  readonly languages = LANGUAGES;
  readonly language = signal<Language>(this.detectInitialLanguage());
  readonly t = computed(() => TRANSLATIONS[this.language()]);

  constructor() {
    effect(() => {
      const language = this.language();
      const t = TRANSLATIONS[language];

      this.document.documentElement.lang = LANGUAGES.find(option => option.code === language)?.htmlLang ?? language;
      this.title.setTitle(t.meta.title);
      this.meta.updateTag({ name: 'description', content: t.meta.description });
    });
  }

  setLanguage(language: Language): void {
    this.language.set(language);

    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Storage can be unavailable (private mode, blocked cookies); the choice just won't persist.
    }
  }

  /** A saved choice wins; otherwise Portuguese browsers get Portuguese and everyone else English. */
  private detectInitialLanguage(): Language {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'pt') {
        return saved;
      }
    } catch {
      // Ignore storage errors and fall back to the browser language.
    }

    const navigator = this.document.defaultView?.navigator;
    const preferred = navigator?.languages?.[0] ?? navigator?.language ?? '';

    return preferred.toLowerCase().startsWith('pt') ? 'pt' : DEFAULT_LANGUAGE;
  }
}
