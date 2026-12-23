---
name: burmese-translation
description: Help the user author, review, and maintain Burmese interface translations in this project. Use when editing Burmese localization or adding Burmese UI strings; do not translate unrelated content.
---

# Burmese translation for this project

Help the user write and maintain the portal's Burmese interface copy while leaving translation choices to them. Unless the user explicitly asks for a draft translation, do not invent or machine-translate Burmese strings. When a translation is missing, show the English source key and leave the Burmese value for the user to provide.

## Project localization setup

- The web portal's language catalog is `frontend/src/i18n.ts`.
- Supported codes are `en`, `my`, `zh`, `ar`, `de`, and `fr`; use `my` for Burmese.
- The `my` object maps exact English source strings to Burmese strings. `t(text)` returns the active-language value and falls back to the original text when a key is missing.
- The header language selector persists the chosen language in `localStorage` as `haven-language`.

## Working with translation entries

- Keep English source keys exact and edit only the `my` catalog unless the user asks for broader localization changes. For other languages, follow `.agents/skills/portal-localization/SKILL.md`.
- Preserve punctuation, numbers, product names, interpolation tokens, and JSX boundaries so translations render safely and retain their intended meaning.
- For new interface copy, add the English key to the translation lookup and show the user the exact key whose Burmese value is needed. Do not silently fill it with English or a guessed translation.
- If the user supplies Burmese text, preserve it verbatim, including their preferred spelling, wording, and punctuation. Ask only when a key or its intended meaning is genuinely ambiguous.
- Keep user-entered property titles, descriptions, amenities, and contact details as entered; the UI catalog does not translate listing content.
- Do not add a translation library, change language codes, or alter English and Chinese copy as part of a Burmese-only request.

## Review

Check that each requested English key has a matching entry in `my`, that no Burmese text was altered or replaced, and that the fallback still works for untranslated strings. Run the frontend production build when the user asks for verification or when a code change needs compilation validation.
