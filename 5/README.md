# React with Vite, translations loaded from Locize, type-safe keys

The last example of the blog post
[Supercharge Your TypeScript App: Mastering i18next for Type-Safe Translations](https://www.locize.com/blog/i18next-typescript?from=i18next-typescript-examples#no-app-bundledprovided-translations-):
the translations stay outside the repository, in Locize, and the keys are still type-checked.

Stack: React 19 · Vite 8 · TypeScript · i18next 27 · react-i18next 18 · i18next-locize-backend 10 ·
i18next-browser-languagedetector 8 · locize (InContext editor) · luxon.

## Getting started

1. Node 22 or newer, then `npm install`
2. Keep the demo project id in `.env` to try it out, or put in your own (`VITE_LOCIZE_PROJECTID`).
   The demo project is on the Pro CDN, hence `cdnType: 'pro'` in `src/i18n.ts` and `--cdn-type=pro`
   in the `downloadEn` script; for a new project (Standard CDN, the default) remove both.
3. No API key is in the repository. To save new keys with `saveMissing`, put yours into
   `.env.development.local` (gitignored) as `VITE_LOCIZE_APIKEY=...`. Never put it where you build for
   production: Vite inlines `VITE_*` values into the bundle.
4. `npm run dev`, then open the app; append `?incontext=true` to the URL for the InContext editor.

## Type-safe keys

`npm run update-interface` downloads the reference language from Locize, writes
`src/@types/resources.d.ts` with [i18next-resources-for-ts](https://github.com/i18next/i18next-resources-for-ts)
and deletes the download. `src/@types/i18next.d.ts` hands that interface to i18next, and maps the custom
`DATE_HUGE` formatter to `Date`.

## Keys the app no longer uses

[i18next-cli](https://www.i18next.com/cli) finds the keys your code no longer uses by comparing your code
(it reads TypeScript and TSX) with your translation files. This example keeps its translations only in
Locize, so there are no files to compare with. How to find unused keys in each setup:
[remove unused keys](https://www.locize.com/docs/best-practices?from=i18next-typescript-examples#6-remove-unused-keys).
