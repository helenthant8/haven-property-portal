import en from "./locales/en.json";
import my from "./locales/my.json";
import zh from "./locales/zh.json";
import ar from "./locales/ar.json";
import de from "./locales/de.json";
import fr from "./locales/fr.json";

export type Language = "en" | "my" | "ar" | "zh" | "de" | "fr";

export const languages: { code: Language; label: string; nativeLabel: string }[] = [
  { code: "en", label: "English", nativeLabel: "English" },
  { code: "my", label: "Myanmar", nativeLabel: "မြန်မာ" },
  { code: "ar", label: "Arabic", nativeLabel: "العربية" },
  { code: "zh", label: "Chinese", nativeLabel: "中文" },
  { code: "de", label: "German", nativeLabel: "Deutsch" },
  { code: "fr", label: "French", nativeLabel: "Français" },
];

const messages: Record<Language, Record<string, string>> = { en, my, ar, zh, de, fr };

export function initialLanguage(): Language {
  const saved = localStorage.getItem("haven-language");
  return saved === "my" || saved === "ar" || saved === "zh" || saved === "de" || saved === "fr" ? saved : "en";
}

let activeLanguage: Language = "en";
export function setActiveLanguage(language: Language) { activeLanguage = language; }
export function t(text: string): string { return messages[activeLanguage][text] || messages.en[text] || text; }
