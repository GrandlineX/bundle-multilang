// eslint-disable-next-line max-classes-per-file
// eslint-disable-next-line max-classes-per-file
import type { LangData } from '../lib';

export class GlanScoped {
  private readonly scope: string;

  private readonly lang: GLang;

  constructor(scope: string, lang: GLang) {
    this.scope = scope;
    this.lang = lang;
  }

  get(key: string): string {
    return this.lang.get(`${this.scope}.${key}`);
  }

  btn(key: string): string {
    return this.lang.get(`${this.scope}.button.${key}`);
  }

  lb(key: string): string {
    return this.lang.get(`${this.scope}.label.${key}`);
  }

  insert(key: string, ...data: (string | number)[]): string {
    return this.lang.insert(`${this.scope}.${key}`, ...data);
  }
}
/**
 * GLang class for managing language data.
 */
export class GLang {
  code: string;

  map: Map<string, string>;

  doneSet: Set<string>;

  missingSet: Set<string>;

  /**
   * Creates an instance of GLang.
   * @param langDat - The language data to load.
   * @param isDev - Whether the instance is in development mode.
   */
  constructor(langDat: LangData | null) {
    this.code = '';
    this.map = new Map<string, string>();
    this.doneSet = new Set<string>();
    this.missingSet = new Set<string>();
    if (langDat) {
      this.loadLang(langDat);
    }
  }

  /**
   * Clears the language map.
   */
  clear() {
    this.map.clear();
  }

  /**
   * Loads a language data object into the GLang instance.
   * @param lang - The language data to load.
   */
  loadLang(lang: LangData): void {
    this.code = lang.code;
    lang.data.forEach(({ key, value, scope }) => {
      if (scope) {
        this.map.set(`${scope}:${key}`, value);
      } else {
        this.map.set(key, value);
      }
    });
  }

  /**
   * Loads a development language object into the GLang instance.
   * @param lang - The development language object to load, where keys are strings and values are translations.
   */
  loadDev(lang: Record<string, string>): void {
    Object.keys(lang).forEach((key) => {
      this.map.set(key, lang[key]);
    });
  }

  /**
   * Retrieves a translation for a given key.
   * If the key is not found, it returns the key itself.
   * @param key - The key to retrieve the translation for.
   * @returns The translation string or the key if not found.
   */
  get(key: string): string {
    const t = this.map.get(key);
    if (!this.doneSet.has(key) && t !== undefined) {
      this.doneSet.add(key);
    }
    if (!this.missingSet.has(key) && !t) {
      this.missingSet.add(key);
    }

    return t || key;
  }

  insert(key: string, ...data: (string | number)[]): string {
    let t = this.map.get(key);
    if (!this.doneSet.has(key) && t !== undefined) {
      this.doneSet.add(key);
    }
    if (!this.missingSet.has(key) && !t) {
      this.missingSet.add(key);
    }

    if (!t) return key;

    data.forEach((d, i) => {
      t = t!.replaceAll(new RegExp(`\\$${i + 1}`, 'gm'), String(d));
    });

    return t;
  }

  scope(score: string) {
    return new GlanScoped(score, this);
  }
}
