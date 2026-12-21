# Parked

Dutch (`nl`) dictionary, parked while the site is Spanish + English.

To bring a language back:
1. Move the file back to `lib/i18n/`.
2. Make it satisfy the current `Dict` type (import it from `@/lib/i18n`) — new sections (`sectors`, `gestoria`) must be translated.
3. Add the locale to `lib/i18n/index.ts` (`locales`, `localeLabels`, `speechLocales`, `dictionaries`).
