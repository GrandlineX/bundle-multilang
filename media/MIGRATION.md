# Migration

## From 3.0 to 4.0

Update `@grandlinex/core` and this bundle together, they need the same version. The bundle
stays as it is. Changes to the database behind it are in
[the migration of `core`](https://github.com/GrandlineX/core/blob/master/MIGRATION.md).

## From 2.0 to 3.0

Update `@grandlinex/core` to 3.0.0 as well. The changes of `core` apply as well, see its
[MIGRATION.md](https://github.com/GrandlineX/core/blob/HEAD/MIGRATION.md).

### Named imports only

```ts
// Before
import LangModule from '@grandlinex/bundle-multilang';

// After
import { LangModule } from '@grandlinex/bundle-multilang';
```

### One folder per language

A language is now a folder with one or more files. The name of a file is the
scope of its keys.

| Before                         | After                          |
| ------------------------------ | ------------------------------ |
| `translations/en-English.json` | `translations/en/default.json` |
| `translations/de-German.json`  | `translations/de/default.json` |

The bundle finds the name of a language by its code. Files directly in the
translation folder are ignored.

### Keys start with their scope

```ts
// Before
translator.get('greeting');

// After
translator.get('default:greeting');
```

Texts that version 2 stored in a database have the scope `default`. If you name
your files `default.json`, old and new databases use the same keys. Languages that
are already in the database are not read again.

`loadLangFromFolder(path)` has no `scope` argument any more.

### Translator

- `GLang.missing` is now `GLang.missingSet`. `doneSet` contains the keys that were
  found.
- Missing texts are no longer logged, and the constructor takes no logger.

## From 1.3 to 2.0

Only the required version of `core` changed.
