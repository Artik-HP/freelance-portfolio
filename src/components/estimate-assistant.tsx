"use client";

import { useEffect, useRef, useState } from "react";
import LeadForm from "@/components/lead-form";
import OrderButton from "@/components/order-button";
import { useLocale } from "@/components/locale-link";
import { assistantsCopy } from "@/content/i18n/assistants";
import { leadCopy } from "@/content/i18n/lead";
import { CHAT_MAX_HISTORY_MESSAGES, CHAT_MAX_MESSAGE_LENGTH, type ChatMessage } from "@/lib/chat";
import { PROJECT_TYPES, type ProjectTypeId } from "@/lib/leads/options";

// "Рассчитать стоимость": a conversation in which an AI model asks clarifying
// questions, then — on the visitor's own button press — drafts a brief that the
// visitor can edit and send to the owner through the same form as /order.
//
// Like the chat widget, it keeps no server-side memory: the whole transcript
// lives in this component and is resent on every call to /api/estimate. The
// assistant never names a price (see src/lib/estimate-prompt.ts) — the owner
// prices the brief — and the brief goes nowhere until "Отправить заявку" is
// pressed in the form below it.

// Answers needed before a brief is worth drafting: one is too little to say
// anything about the project beyond the first sentence.
const MIN_ANSWERS_FOR_BRIEF = 2;

type Busy = "chat" | "brief" | null;

export default function EstimateAssistant() {
  const locale = useLocale();
  const t = assistantsCopy[locale];
  const e = t.estimate;
  const typeLabels = leadCopy[locale].projectTypes;
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState<Busy>(null);
  const [error, setError] = useState("");
  const [unavailable, setUnavailable] = useState(false);
  const [projectType, setProjectType] = useState<ProjectTypeId | "">("");
  const [brief, setBrief] = useState<{ text: string; version: number } | null>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const briefHeadingRef = useRef<HTMLHeadingElement>(null);

  const answers = messages.filter((m) => m.role === "user").length;
  const conversationFull = messages.length >= CHAT_MAX_HISTORY_MESSAGES - 1;

  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [messages, busy]);

  useEffect(() => {
    if (brief) briefHeadingRef.current?.focus();
  }, [brief]);

  async function call(body: Record<string, unknown>): Promise<{ ok: true; data: Record<string, string> } | { ok: false }> {
    try {
      const res = await fetch("/api/estimate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...body, locale }),
      });
      const data = (await res.json()) as Record<string, string>;
      if (!res.ok) {
        setError(data.error || t.common.failed);
        setUnavailable(res.status === 503);
        return { ok: false };
      }
      return { ok: true, data };
    } catch {
      setError(t.common.offline);
      return { ok: false };
    }
  }

  async function send(raw: string, type: ProjectTypeId | "" = projectType) {
    const text = raw.trim();
    if (!text || busy || conversationFull) return;
    if (text.length > CHAT_MAX_MESSAGE_LENGTH) {
      setError(t.common.tooLong(CHAT_MAX_MESSAGE_LENGTH));
      return;
    }
    const next: ChatMessage[] = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    setError("");
    setBusy("chat");
    const result = await call({ mode: "chat", messages: next, projectType: type || undefined });
    setBusy(null);
    if (result.ok && result.data.reply) {
      const reply = result.data.reply;
      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    }
  }

  async function makeBrief() {
    if (busy || answers < MIN_ANSWERS_FOR_BRIEF) return;
    setError("");
    setBusy("brief");
    const result = await call({ mode: "brief", messages });
    setBusy(null);
    if (result.ok && result.data.brief) {
      const text = result.data.brief;
      setBrief((prev) => ({ text, version: (prev?.version ?? 0) + 1 }));
    }
  }

  function restart() {
    setMessages([]);
    setInput("");
    setError("");
    setUnavailable(false);
    setProjectType("");
    setBrief(null);
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      void send(input);
    }
  }

  return (
    <div className="estimate">
      <section className="estimate-chat" aria-label={e.conversation}>
        <div
          className="estimate-log"
          ref={logRef}
          role="log"
          aria-live="polite"
          aria-relevant="additions"
          aria-label={e.log}
        >
          <div className="estimate-msg estimate-msg-assistant">{e.greeting}</div>
          {messages.map((m, i) => (
            <div key={i} className={"estimate-msg estimate-msg-" + m.role}>
              {m.content}
            </div>
          ))}
          {busy && (
            <div className="estimate-msg estimate-msg-assistant estimate-msg-pending">
              {busy === "brief" ? e.drafting : t.common.typing}
              <span className="typing-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </div>
          )}
        </div>

        {messages.length === 0 && (
          <div className="estimate-chips" role="group" aria-label={e.quick}>
            {PROJECT_TYPES.map(({ id }) => (
              <button
                key={id}
                type="button"
                className="estimate-chip"
                disabled={busy !== null}
                onClick={() => {
                  setProjectType(id);
                  void send(typeLabels[id], id);
                }}
              >
                {typeLabels[id]}
              </button>
            ))}
          </div>
        )}

        {error && (
          <div className="estimate-error" role="alert">
            <p>{error}</p>
            {/* a <div>, not a <p>: OrderButton renders a <dialog> next to its button,
                and a <dialog> cannot sit inside a paragraph (the HTML parser would
                close the <p> early and the page would fail to hydrate) */}
            {unavailable && (
              <div className="estimate-error-more">
                {e.unavailable}{" "}
                <OrderButton source="estimate" className="lead-link-button">
                  {e.order}
                </OrderButton>
              </div>
            )}
          </div>
        )}

        {conversationFull && (
          <p className="estimate-note">
            {e.full}
          </p>
        )}

        <div className="estimate-input">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            maxLength={CHAT_MAX_MESSAGE_LENGTH}
            rows={2}
            disabled={conversationFull}
            aria-label={e.answer}
            placeholder={e.answerPlaceholder}
          />
          <button
            type="button"
            className="button"
            onClick={() => void send(input)}
            disabled={busy !== null || conversationFull || !input.trim()}
          >
            {e.send}
          </button>
        </div>

        <div className="estimate-toolbar">
          <button
            type="button"
            className="estimate-brief-button"
            onClick={() => void makeBrief()}
            disabled={busy !== null || answers < MIN_ANSWERS_FOR_BRIEF}
            aria-describedby="estimate-brief-hint"
          >
            {brief ? e.redraft : e.draft}
          </button>
          {messages.length > 0 && (
            <button type="button" className="lead-link-button" onClick={restart}>
              {e.restart}
            </button>
          )}
          <p className="estimate-hint" id="estimate-brief-hint">
            {answers < MIN_ANSWERS_FOR_BRIEF
              ? e.hintWait
              : brief
                ? e.hintReplace
                : e.hintReady}
          </p>
        </div>
      </section>

      <aside className="estimate-aside" aria-label={e.aside}>
        {brief ? (
          <div className="estimate-brief">
            <h2 ref={briefHeadingRef} tabIndex={-1}>
              {e.briefTitle}
            </h2>
            <p className="estimate-brief-note">{e.briefNote}</p>
            <LeadForm
              key={brief.version}
              kind="estimate"
              source="estimate"
              initialDescription={brief.text}
              initialProjectType={projectType}
            />
          </div>
        ) : (
          <div className="estimate-steps">
            <h2>{e.howTitle}</h2>
            <ol>
              {e.steps.map(([title, text], i) => (
                <li key={title}>
                  <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="estimate-steps-note">
              {e.manual}{" "}
              <OrderButton source="estimate" className="lead-link-button">
                {e.order}
              </OrderButton>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
