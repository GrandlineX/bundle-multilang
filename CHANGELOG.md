# Changelog
All notable changes to this project will be documented in this file.

## [Unreleased]
### Changed
- The npm package no longer contains `MIGRATION.md`, it is in the repository

## [4.0.0-alpha.1] - Unreleased
### Changed
- Breaking: needs exactly `@grandlinex/core` 4.0.0-alpha.1
- The README describes installation, use and settings, and links to the new documentation
- The npm package no longer contains the settings of the build
### Fixed
- README: the example passes the database that `LangModule` requires, and the
  translation format shows one folder per language.

## [3.0.0] - 2026-08-22
Contains breaking changes, see [MIGRATION.md](MIGRATION.md).
### Added
- `GLang.insert`: replaces `$1`, `$2` and so on with values
- `GLang.scope` and `GlanScoped`: a translator for one part of the keys
- `GLang.loadDev`: adds translations from an object
- `LangMap`: names of languages by their code
### Changed
- Breaking: no default export any more, use `import { LangModule }`
- Breaking: translations are read from one folder per language, each file is a scope
- Breaking: keys start with their scope, such as `app:greeting`
- Breaking: `GLang.missing` is now `missingSet`, missing texts are no longer logged
- Breaking: needs exactly `@grandlinex/core` 3.0.0

## [2.0.0] - 2026-06-02
### Changed
- Breaking: needs exactly `@grandlinex/core` 2.0.0

## [1.3.0 - 1.3.1] - 2026-01-07
### Changed
- `@grandlinex/core` is a peer dependency, install it yourself

## Older versions
See the Git history.
