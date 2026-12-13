import { Injectable } from '@angular/core';
import { TRANSLATIONS } from '../i18n/translations';

export type Language = 'hu' | 'en';

const STORAGE_KEY = 'language';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  current: Language = 'hu';

  constructor() {
    let saved = null;
    try {
      saved = localStorage.getItem(STORAGE_KEY);
    } catch (e) {}

    this.setLanguage(saved === 'en' ? 'en' : 'hu');
  }

  setLanguage(language: Language) {
    this.current = language;
    document.documentElement.lang = language;
    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch (e) {}
  }

  // falls back to Hungarian, then to the key itself (so plain values such as
  // a phone number can be passed through unchanged)
  translate(key: string): string {
    const texts = TRANSLATIONS[this.current];
    if (texts[key] !== undefined) {
      return texts[key];
    }
    if (TRANSLATIONS.hu[key] !== undefined) {
      return TRANSLATIONS.hu[key];
    }
    return key;
  }

  // picks "<field>_en" from a data object when English is active and it exists
  localize(item: object, field: string): string {
    if (!item) {
      return '';
    }
    if (this.current === 'en' && item[field + '_en']) {
      return item[field + '_en'];
    }
    return item[field];
  }

  formatPrice(price: string): string {
    return this.current === 'en'
      ? price.replace(/\./g, ',') + ' HUF'
      : price + ',- Ft';
  }
}
