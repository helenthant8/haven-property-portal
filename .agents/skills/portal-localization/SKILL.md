---
name: portal-localization
description: Help author, correct, and maintain the Haven portal's English, Burmese, Arabic, Chinese, German, and French UI catalogs in editable JSON files. Use for localization work in this project.
---

# Portal localization

Help the user author and correct the portal's translations in their JSON files. Translation choices belong to the user: do not machine-translate or replace their wording unless they explicitly ask for a draft or translation. Keep every catalog editable so the user can revise it directly.

## Catalogs

- `frontend/src/locales/en.json` — English source copy. Keys are the canonical English UI strings; values normally repeat the key.
- `frontend/src/locales/my.json` — Burmese (Myanmar), language code `my`.
- `frontend/src/locales/ar.json` — Arabic, language code `ar` (right-to-left layout is enabled by the app).
- `frontend/src/locales/zh.json` — Chinese, language code `zh` (Simplified Chinese).
- `frontend/src/locales/de.json` — German, language code `de`.
- `frontend/src/locales/fr.json` — French, language code `fr`.

All catalogs map exact English source strings to display strings. The app uses the English text when a translated value is blank or missing. The language selector and supported codes are declared in `frontend/src/i18n.ts`.

## Authoring and corrections

- Preserve the English keys across all catalogs so the app can find each translation. If English UI wording changes, update the English key and value and synchronize that key in all five translation files.
- Do not invent or machine-translate Burmese. Leave user-owned Burmese text untouched; when asked to prepare a Burmese draft, clearly identify it as a draft for the user to review.
- For Arabic, preserve the meaning and punctuation naturally in Arabic and remember the app uses RTL layout. Do not reverse strings manually.
- For Chinese, use Simplified Chinese unless the user asks for another variant. Preserve names and product terms consistently.
- For German and French, use natural, concise UI wording and preserve the intended tone. Keep capitalization and punctuation appropriate for each language.
- Preserve numbers, placeholders, product names, symbols, and any interpolation tokens exactly unless the user requests a change. Do not translate user-entered property titles, descriptions, amenities, or contact details through these UI catalogs.
- When asked to edit or review a translation, work only in the requested language catalog unless the user requests broader changes. Preserve all other user-authored values.
- Keep the JSON valid UTF-8, use double-quoted keys and values, and escape embedded quotation marks. Do not add comments to JSON.

## Review

Confirm each requested source key exists with the exact same spelling in the target catalog, that JSON parses, and that blank values continue to fall back to English. Never claim a translation was reviewed by a native speaker unless the user says so.
