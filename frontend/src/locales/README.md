# Editing portal translations

Edit the JSON files in this folder to write or correct the interface text:

- `en.json` — English
- `my.json` — Burmese (Myanmar)
- `ar.json` — Arabic
- `zh.json` — Chinese
- `de.json` — German
- `fr.json` — French

Each English phrase is a lookup key. Edit its **value** in the language JSON file to write or correct that translation; keep the key unchanged so the app can find it. If you update English wording, synchronize that key in every catalog. Blank or missing values display the English value. Burmese values are yours to author and correct. French, Arabic, and German start blank for you to translate; Chinese translations are editable too. The retained `th.json` is not used by the app.

Keep the JSON valid: use double quotes, escape any quotes inside text, and put commas between entries. See `.agents/skills/portal-localization/SKILL.md` for the project workflow and language-specific guidance.
