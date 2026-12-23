# GrandLineX Multilang Bundle

> Translations from JSON files for GrandLineX

[![npm](https://img.shields.io/npm/v/@grandlinex/bundle-multilang?logo=npm)](https://www.npmjs.com/package/@grandlinex/bundle-multilang)
[![GitHub](https://img.shields.io/badge/GitHub-bundle--multilang-181717?logo=github)](https://github.com/GrandlineX/bundle-multilang)
[![License](https://img.shields.io/npm/l/@grandlinex/bundle-multilang)](LICENSE)

[![Quality Gate](https://sonarcloud.io/api/project_badges/measure?project=GrandlineX_bundle-multilang&metric=alert_status)](https://sonarcloud.io/summary/overall?id=GrandlineX_bundle-multilang)
[![Coverage](https://sonarcloud.io/api/project_badges/measure?project=GrandlineX_bundle-multilang&metric=coverage)](https://sonarcloud.io/summary/overall?id=GrandlineX_bundle-multilang)
[![Reliability](https://sonarcloud.io/api/project_badges/measure?project=GrandlineX_bundle-multilang&metric=reliability_rating)](https://sonarcloud.io/summary/overall?id=GrandlineX_bundle-multilang)
[![Security](https://sonarcloud.io/api/project_badges/measure?project=GrandlineX_bundle-multilang&metric=security_rating)](https://sonarcloud.io/summary/overall?id=GrandlineX_bundle-multilang)
[![Maintainability](https://sonarcloud.io/api/project_badges/measure?project=GrandlineX_bundle-multilang&metric=sqale_rating)](https://sonarcloud.io/summary/overall?id=GrandlineX_bundle-multilang)

**[Documentation](https://www.grandlinex.com/docs/packages/bundle-multilang/)** · [API reference](https://www.grandlinex.com/bundle-multilang/) · [Changelog](CHANGELOG.md) · [Migration](MIGRATION.md)

Part of [GrandLineX](https://www.grandlinex.com/), a modular TypeScript framework for servers and desktop apps.

> **Version 4 is an alpha version.** Install it with the tag `alpha`, without it npm installs
> the latest stable version. All GrandLineX packages need the same major and minor version.

## Install

```sh
npm install @grandlinex/core@alpha @grandlinex/bundle-multilang@alpha
```

## Usage

```typescript
import { CoreKernel, InMemDB } from '@grandlinex/core';
import { LangClient, LangModule } from '@grandlinex/bundle-multilang';

class TestKernel extends CoreKernel<any> {
  constructor(appName: string, appCode: string) {
    super({ appName, appCode });

    // ...

    /**
     * Set the root path for translations
     * -> alternatively you can pass the path in the .env file GLX_TRANSLATION_PATH=$PATH
     */
    const pathToTranslation = '/path/to/translations';
    const store = this.getConfigStore();
    store.set(LangClient.STORE_TRANSLATION_PATH, pathToTranslation);

    /**
     * Set the default language and the database for the translations
     */
    const defaultLangKey = 'en';
    this.addModule(
      new LangModule(this, defaultLangKey, (module) => new InMemDB(module)),
    );
  }
}
```

After the start, get a translator for the current language:

```typescript
const lang = kernel.getChildModule('lang') as LangModule;
const translator = await lang.getClient().getCurTranslator();

translator.get('default:test.key.first'); // helloWorldEn
```

| Setting | |
| --- | --- |
| `GLX_TRANSLATION_PATH` | Folder with the translations |

## Translation format

One folder per language, named after its code. Each JSON file in it is a scope,
and the scope is the first part of the key.

```text
translations
├── de
│   └── default.json
└── en
    └── default.json
```

```json
{
  "test.key.first": "helloWorldEn",
  "test.key.second": "helloWorld2En"
}
```

The files are read once, when the database is new.

## License

[BSD-3-Clause](LICENSE)
