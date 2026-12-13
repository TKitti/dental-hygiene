import { Pipe, PipeTransform } from '@angular/core';
import { LanguageService } from '../services/language.service';

// impure so the text updates as soon as the language is switched
@Pipe({ name: 't', pure: false })
export class TranslatePipe implements PipeTransform {
  constructor(private language: LanguageService) {}

  transform(key: string): string {
    return this.language.translate(key);
  }
}

@Pipe({ name: 'localize', pure: false })
export class LocalizePipe implements PipeTransform {
  constructor(private language: LanguageService) {}

  transform(item: object, field: string): string {
    return this.language.localize(item, field);
  }
}

@Pipe({ name: 'price', pure: false })
export class PricePipe implements PipeTransform {
  constructor(private language: LanguageService) {}

  transform(price: string): string {
    return this.language.formatPrice(price);
  }
}
