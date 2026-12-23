import { useState, type FormEvent } from "react";
import { MessageCircle, Send, X } from "lucide-react";
import { t } from "../i18n";

type ChatMessage = { id: number; from: "visitor" | "haven"; text: string };

const answers: { keywords: string[]; question: string; answer: string }[] = [
  { keywords: ["account", "register", "sign up", "guest"], question: "How do I create an account?", answer: "Choose Create account in the header. Guest accounts can save favorites; owners can also create and manage their own listings." },
  { keywords: ["favorite", "save", "saved"], question: "How do favorites work?", answer: "Sign in or create a Guest account, then select the heart on a published listing. Your saved homes are available from Favorites." },
  { keywords: ["draft", "publish", "owner", "list", "listing"], question: "How do I list a property?", answer: "Sign in with an Owner account and open My listings. You can publish a listing right away or save it as a draft." },
  { keywords: ["search", "buy", "rent", "city", "yangon", "mandalay"], question: "How do I search for a home?", answer: "Choose Buy or Rent, then narrow results by city, property type, price, and bedrooms. You can combine filters." },
];

function getAnswer(message: string): string {
  const normalized = message.toLowerCase();
  const match = answers.find(item => item.keywords.some(keyword => normalized.includes(keyword)));
  return match?.answer ?? "I don’t have an example answer for that yet. Try asking about accounts, favorites, listing a property, or searching homes.";
}

export function SupportChat() {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([{ id: 0, from: "haven", text: "Hi! I’m Haven’s example support chat. What can I help you find?" }]);

  const ask = (question: string) => {
    const clean = question.trim();
    if (!clean) return;
    const id = Date.now();
    setMessages(current => [...current, { id, from: "visitor", text: clean }, { id: id + 1, from: "haven", text: getAnswer(clean) }]);
    setDraft("");
  };

  const submit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); ask(draft); };

  return <aside className="support-chat" aria-label={t("Customer support chat")}>
    {open && <section className="support-panel" aria-label={t("Haven support chat")}>
      <header className="support-header"><div><strong>{t("Haven support")}</strong><small>{t("Example answers · no agent connected")}</small></div><button type="button" className="support-close" onClick={() => setOpen(false)} aria-label={t("Close support chat")}><X size={18}/></button></header>
      <div className="support-messages" aria-live="polite" aria-relevant="additions">
        {messages.map(message => <p className={`support-message ${message.from}`} key={message.id}>{message.text}</p>)}
      </div>
      <div className="support-prompts" aria-label={t("Example questions")}>{answers.map(item => <button type="button" key={item.question} onClick={() => ask(item.question)}>{t(item.question)}</button>)}</div>
      <form className="support-form" onSubmit={submit}><label className="sr-only" htmlFor="support-question">{t("Ask a question")}</label><input id="support-question" value={draft} onChange={event => setDraft(event.target.value)} placeholder={t("Type your question…")} maxLength={500}/><button type="submit" aria-label={t("Send question")} disabled={!draft.trim()}><Send size={17}/></button></form>
    </section>}
    <button type="button" className="support-launcher" aria-expanded={open} onClick={() => setOpen(value => !value)} aria-label={open ? t("Close support chat") : t("Open support chat")}><MessageCircle size={20}/><span>{t("Help")}</span></button>
  </aside>;
}
