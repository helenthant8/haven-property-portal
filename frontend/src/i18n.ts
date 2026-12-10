import en from "./locales/en.json";
import my from "./locales/my.json";
import zh from "./locales/zh.json";
import ar from "./locales/ar.json";
import de from "./locales/de.json";
import th from "./locales/th.json";

export type Language = "en" | "my" | "zh" | "ar" | "de" | "th";

export const languages: { code: Language; label: string; nativeLabel: string }[] = [
  { code: "en", label: "English", nativeLabel: "English" },
  { code: "my", label: "Myanmar", nativeLabel: "မြန်မာ" },
  { code: "zh", label: "Chinese", nativeLabel: "中文" },
  { code: "de", label: "German", nativeLabel: "Deutsch" },
  { code: "ar", label: "Arabic", nativeLabel: "العربية" },
  { code: "th", label: "Thai", nativeLabel: "ไทย" },
];

const messages: Record<Language, Record<string, string>> = { en, my, zh, ar, de, th };

export function initialLanguage(): Language {
  const saved = localStorage.getItem("haven-language");
  return saved === "my" || saved === "zh" || saved === "de" || saved === "ar" || saved === "th" ? saved : "en";
}

let activeLanguage: Language = "en";
export function setActiveLanguage(language: Language) { activeLanguage = language; }
export function t(text: string): string { return messages[activeLanguage][text] || messages.en[text] || text; }
