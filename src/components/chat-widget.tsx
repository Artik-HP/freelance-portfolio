"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CHAT_MAX_MESSAGE_LENGTH, OPEN_CHAT_EVENT, type ChatMessage } from "@/lib/chat";
import { sitePages } from "@/content/site-map";
import { profile } from "@/content/profile";
import { portfolioProjects, repositoryUrl } from "@/content/portfolio";

// Links the bot is allowed to produce. Only exact site routes and the URLs /
// email that are already on the site become clickable — anything else the
// model writes stays plain text, so a manipulated answer can't turn into a
// phishing link.
const INTERNAL_LINKS = sitePages.map((p) => p.href).filter((href) => href !== "/");
const EXTERNAL_LINKS = [
  profile.github,
  profile.freelance,
  ...portfolioProjects.flatMap((p) => p.actions.map(({ href }) => href).filter((href) => href.startsWith("https://"))),
  ...portfolioProjects.map(({ slug }) => "/projects#" + slug),
  // Each project's release page and source code (versions and downloads live there).
  ...portfolioProjects.flatMap(({ repo }) => (repo ? ["/programs/" + repo, repositoryUrl(repo)] : [])),
].filter(Boolean);
const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const LINK_RE = new RegExp(
  `(?<![\\w/.-])(${[...EXTERNAL_LINKS, profile.email, ...INTERNAL_LINKS]
    .sort((a, b) => b.length - a.length)
    .map(escapeRe)
    .join("|")})(?![\\w/-])`,
  "g",
);

// The prompt asks for plain text, but models slip into markdown now and then.
function stripMarkdown(text: string) {
  return text
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/\[([^\]\n]+)\]\(([^)\s]+)\)/g, "$1 ($2)")
    .replace(/`([^`\n]+)`/g, "$1");
}

function renderReply(raw: string) {
  const text = stripMarkdown(raw);
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(LINK_RE)) {
    const token = m[0];
    const at = m.index ?? 0;
    if (at > last) parts.push(text.slice(last, at));
    if (token === profile.email) {
      parts.push(
        <a key={at} href={"mailto:" + token}>
          {token}
        </a>,
      );
    } else if (token.startsWith("/")) {
      parts.push(
        <Link key={at} href={token}>
          {token}
        </Link>,
      );
    } else {
      parts.push(
        <a key={at} href={token} target="_blank" rel="noopener noreferrer">
          {token}
        </a>,
      );
    }
    last = at + token.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

// Floating widget, mounted once in the root layout so it's present on every
// route. Deliberately keeps no server-side memory: the whole transcript
// lives in this component's state and is resent to /api/chat on every turn.
// Reloading the page clears it — see AGENTS.md's chat-widget exception for
// why that trade-off (no database, this stage) is the point, not a bug.
export default function ChatWidget() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const openRef = useRef(open);

  useEffect(() => {
    openRef.current = open;
  }, [open]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && openRef.current) setOpen(false);
    }
    // Other parts of the site (the "try it live" button on /demo) can open the
    // chat by dispatching this event instead of reaching into its state.
    const onOpenRequest = () => setOpen(true);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener(OPEN_CHAT_EVENT, onOpenRequest);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener(OPEN_CHAT_EVENT, onOpenRequest);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const id = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(id);
  }, [open]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages, pending]);

  async function send() {
    const text = input.trim();
    if (!text || pending) return;
    if (text.length > CHAT_MAX_MESSAGE_LENGTH) {
      setError(
        `Сообщение слишком длинное (максимум ${CHAT_MAX_MESSAGE_LENGTH} символов).`,
      );
      return;
    }
    const next: ChatMessage[] = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    setError("");
    setPending(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // `page` lets the bot answer "what's on this page?"; the server only
        // accepts paths that exist in the site map.
        body: JSON.stringify({ messages: next, page: pathname }),
      });
      const data = (await res.json()) as { reply?: string; error?: string };
      const reply = data.reply;
      if (!res.ok || typeof reply !== "string" || !reply) {
        setError(data.error || "Что-то пошло не так. Попробуйте ещё раз.");
        return;
      }
      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    } catch {
      setError("Нет связи с сервером. Проверьте подключение.");
    } finally {
      setPending(false);
    }
  }

  function onInputKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      void send();
    }
  }

  if (!open) {
    return (
      <button
        type="button"
        className="chat-widget-trigger no-print"
        onClick={() => setOpen(true)}
        aria-label="Открыть чат с ИИ"
      >
        <ChatIcon />
      </button>
    );
  }

  return (
    <div
      className="chat-widget-panel no-print"
      role="dialog"
      aria-modal="false"
      aria-label="Чат с ИИ-моделью"
    >
      <header className="chat-widget-header">
        <div>
          <p className="chat-widget-title">Чат с ИИ</p>
          <p className="chat-widget-subtitle">
            DeepSeek через OpenRouter — не Артём
          </p>
        </div>
        <button
          type="button"
          className="chat-widget-close"
          onClick={() => setOpen(false)}
          aria-label="Закрыть чат"
        >
          ×
        </button>
      </header>

      <div className="chat-widget-messages" ref={listRef} aria-live="polite">
        {messages.length === 0 && (
          <p className="chat-widget-empty">
            Это языковая модель, а не Артём и не запись его ответов. С ней
            можно поговорить о чём угодно — а ещё она знает содержимое этого
            сайта: услуги, проекты, навыки, резюме — и подскажет, где что
            найти. Заказ принимает только Артём: через форму «Заказать
            разработку» или напрямую. История разговора не сохраняется на
            сервере — она живёт только в этой открытой вкладке.
          </p>
        )}
        {messages.map((m, i) => (
          <div key={i} className={"chat-message chat-message-" + m.role}>
            {m.role === "assistant" ? renderReply(m.content) : m.content}
          </div>
        ))}
        {pending && (
          <div className="chat-message chat-message-assistant chat-message-pending">
            Печатает
            <span className="typing-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </div>
        )}
      </div>

      {error && (
        <p className="chat-widget-error" role="alert">
          {error}
        </p>
      )}

      <div className="chat-widget-input-row">
        <textarea
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onInputKeyDown}
          maxLength={CHAT_MAX_MESSAGE_LENGTH}
          placeholder="Сообщение… (Enter — отправить, Shift+Enter — новая строка)"
          aria-label="Текст сообщения"
          rows={1}
        />
        <button
          type="button"
          onClick={() => void send()}
          disabled={pending || !input.trim()}
          aria-label="Отправить сообщение"
        >
          <ArrowIcon />
        </button>
      </div>
    </div>
  );
}

function ChatIcon() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
      <path
        d="M4 5.5C4 4.67 4.67 4 5.5 4h13c.83 0 1.5.67 1.5 1.5v10c0 .83-.67 1.5-1.5 1.5H9l-4 3.5v-3.5H5.5A1.5 1.5 0 0 1 4 15.5v-10Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
      <path
        d="M12 19V5M12 5l-6 6M12 5l6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
