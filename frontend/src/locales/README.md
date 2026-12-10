# Editing portal translations

Edit the JSON files in this folder to write or correct the interface text:

- `en.json` — English
- `my.json` — Burmese (Myanmar)
- `zh.json` — Chinese
- `de.json` — German
- `ar.json` — Arabic
- `th.json` — Thai

Each English phrase is a lookup key. Change its **value** to edit the displayed copy; keep the key unchanged so the app can find the translation. For example:

```json
{
  "Find a home": "Write your translation here"
}
```

Arabic, German, and Thai values are blank until you write them. Blank or missing translations display the English value from `en.json`. Keep the JSON valid: use double quotes, escape any quotes inside text, and put commas between entries.
