"use client";

import { useActionState, useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { profile } from "@/content/profile";
import { submitLeadAction } from "@/lib/actions/lead";
import {
  DEADLINES,
  LEAD_LIMITS,
  PROJECT_TYPES,
  type LeadActionState,
  type LeadField,
  type LeadKind,
  type LeadSource,
  type LeadValues,
  type ProjectTypeId,
} from "@/lib/leads/options";

// The order form, used in three places: the dialog behind "Заказать разработку"
// (OrderButton), the /order page, and — with kind="estimate" — as the last step
// of the cost-estimate assistant, where the description is the brief it drafted.
//
// Rules this component keeps (see the 2026-10-14 exception in AGENTS.md):
//  - "sent" is shown only when the server says Telegram accepted the message;
//  - on any other outcome the visitor is told so, keeps what they typed, and is
//    given direct ways to reach the owner;
//  - nothing is stored in the browser.

const FIELD_ORDER: LeadField[] = ["name", "contact", "projectType", "description", "deadline", "budget", "consent"];

export interface LeadFormProps {
  source: LeadSource;
  kind?: LeadKind;
  /** Pre-filled text: the brief for kind="estimate". */
  initialDescription?: string;
  initialProjectType?: ProjectTypeId | "";
  /** Shown instead of the default heading-less intro. */
  intro?: React.ReactNode;
  /** Called by the "Закрыть" button of the success panel (the dialog closes itself). */
  onDone?: () => void;
}

export default function LeadForm(props: LeadFormProps) {
  // Bumping the key throws the finished form away and starts a blank one.
  const [epoch, setEpoch] = useState(0);
  return <LeadFormBody key={epoch} {...props} onAnother={() => setEpoch((n) => n + 1)} />;
}

function LeadFormBody({
  source,
  kind = "order",
  initialDescription = "",
  initialProjectType = "",
  intro,
  onDone,
  onAnother,
}: LeadFormProps & { onAnother: () => void }) {
  const isEstimate = kind === "estimate";
  const descriptionLimit = isEstimate ? LEAD_LIMITS.brief : LEAD_LIMITS.description;
  const [state, action, pending] = useActionState<LeadActionState, FormData>(submitLeadAction, undefined);
  const prefix = useId();
  const id = (field: string) => `${prefix}-${field}`;

  // When the visitor started on the form. The server rejects a "submission"
  // that arrives within a couple of seconds of it — a script, not a person.
  // Written straight into the hidden field (the DOM is the external system
  // here): the form is rendered on the server too, and a timestamp put into
  // the markup would differ from the browser's. React clears the fields of a
  // form once its action settles, so the effect runs again for every result.
  const openedAt = useRef(0);
  const startedAtField = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (!openedAt.current) openedAt.current = Date.now();
    if (startedAtField.current) startedAtField.current.value = String(openedAt.current);
  }, [state]);

  const values: LeadValues =
    state && state.status !== "sent"
      ? state.values
      : { description: initialDescription, projectType: initialProjectType };
  const errors = state?.status === "invalid" ? state.errors : {};
  const [length, setLength] = useState(values.description?.length ?? 0);

  // Send the visitor to the first thing that needs their attention. The submit
  // button sits at the bottom of the form, the messages at the top: without this
  // a notice would appear out of sight.
  const headingRef = useRef<HTMLHeadingElement>(null);
  const failureRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (state?.status === "invalid") {
      const first = FIELD_ORDER.find((f) => state.errors[f]);
      if (first) document.getElementById(`${prefix}-${first}`)?.focus();
    } else if (state?.status === "failed") {
      failureRef.current?.focus();
    } else if (state?.status === "sent") {
      headingRef.current?.focus();
    }
  }, [state, prefix]);

  if (state?.status === "sent") {
    return (
      <div className="lead-sent" role="status">
        <h3 ref={headingRef} tabIndex={-1}>
          {state.duplicate ? "Эта заявка уже отправлена" : "Заявка отправлена"}
        </h3>
        <p>
          {state.duplicate
            ? "Такая же заявка отправлена несколько минут назад — повторно она не уходит, дубль Артёму не нужен."
            : "Артём получит её в Telegram и свяжется с вами по контакту, который вы указали."}
        </p>
        <p className="lead-sent-note">
          Пока ждёте — можно посмотреть{" "}
          <Link className="plain-link" href="/demo">
            демонстрацию
          </Link>{" "}
          или{" "}
          <Link className="plain-link" href="/process">
            как проходит работа
          </Link>
          .
        </p>
        <div className="lead-actions">
          {onDone && (
            <button type="button" className="button" onClick={onDone}>
              Закрыть
            </button>
          )}
          <button type="button" className="lead-link-button" onClick={onAnother}>
            Отправить ещё одну заявку
          </button>
        </div>
      </div>
    );
  }

  const fieldProps = (field: LeadField) => ({
    id: id(field),
    name: field,
    "aria-invalid": errors[field] ? (true as const) : undefined,
    "aria-describedby": errors[field] ? `${id(field)}-error` : undefined,
  });
  const error = (field: LeadField) =>
    errors[field] ? (
      <p className="lead-error" id={`${id(field)}-error`}>
        {errors[field]}
      </p>
    ) : null;

  return (
    <form action={action} className="lead-form" noValidate>
      {intro}
      <input type="hidden" name="kind" value={kind} />
      <input type="hidden" name="source" value={source} />
      <input ref={startedAtField} type="hidden" name="startedAt" defaultValue="" />
      {/* Honeypot: a real visitor never sees this field, a form-filling script does. */}
      <div className="lead-hp" aria-hidden="true">
        <label>
          Не заполняйте это поле
          <input type="text" name="hp_note" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {isEstimate && (
        <>
          <input type="hidden" name="deadline" value={values.deadline ?? "unknown"} />
          <input type="hidden" name="budget" value={values.budget ?? ""} />
        </>
      )}

      {state?.status === "invalid" && (
        <p className="lead-summary" role="alert">
          Проверьте отмеченные поля — заявка пока не отправлена.
        </p>
      )}
      {state?.status === "failed" && (
        <FailureNotice noticeRef={failureRef} message={state.message} values={state.values} kind={kind} />
      )}

      <div className="lead-row">
        <div className="lead-field">
          <label htmlFor={id("name")}>
            Как вас зовут <span aria-hidden="true">*</span>
          </label>
          <input
            {...fieldProps("name")}
            type="text"
            autoComplete="name"
            maxLength={LEAD_LIMITS.name.max}
            defaultValue={values.name}
            placeholder="Например, Анна"
            required
          />
          {error("name")}
        </div>
        <div className="lead-field">
          <label htmlFor={id("contact")}>
            Как с вами связаться <span aria-hidden="true">*</span>
          </label>
          <input
            {...fieldProps("contact")}
            type="text"
            autoComplete="email"
            maxLength={LEAD_LIMITS.contact.max}
            defaultValue={values.contact}
            placeholder="@username, email или телефон"
            required
          />
          {error("contact")}
        </div>
      </div>

      <div className="lead-field">
        <label htmlFor={id("projectType")}>
          Что нужно сделать <span aria-hidden="true">*</span>
        </label>
        {/* key: React does not update a <select>'s default after the first render, and the form
            is reset when an action settles — a new key makes it start from the echoed value. */}
        <select
          key={"type-" + (values.projectType ?? "")}
          {...fieldProps("projectType")}
          defaultValue={values.projectType ?? ""}
          required
        >
          <option value="" disabled>
            Выберите…
          </option>
          {PROJECT_TYPES.map((t) => (
            <option key={t.id} value={t.id}>
              {t.label}
            </option>
          ))}
        </select>
        {error("projectType")}
      </div>

      <div className="lead-field">
        <label htmlFor={id("description")}>
          {isEstimate ? "Предварительное описание проекта (можно править)" : "Опишите задачу"}{" "}
          <span aria-hidden="true">*</span>
        </label>
        <textarea
          {...fieldProps("description")}
          rows={isEstimate ? 14 : 6}
          maxLength={descriptionLimit.max}
          defaultValue={values.description}
          onChange={(e) => setLength(e.target.value.length)}
          placeholder={
            isEstimate
              ? undefined
              : "Что должно получиться, для кого, какие файлы и сервисы участвуют. Чем подробнее, тем точнее оценка."
          }
          required
        />
        <p className="lead-hint" aria-live="off">
          {length} / {descriptionLimit.max}
        </p>
        {error("description")}
      </div>

      {!isEstimate && (
        <div className="lead-row">
          <div className="lead-field">
            <label htmlFor={id("deadline")}>Когда нужно</label>
            <select
              key={"deadline-" + (values.deadline ?? "")}
              {...fieldProps("deadline")}
              defaultValue={values.deadline ?? "unknown"}
            >
              {DEADLINES.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.label}
                </option>
              ))}
            </select>
            {error("deadline")}
          </div>
          <div className="lead-field">
            <label htmlFor={id("budget")}>Бюджет (необязательно)</label>
            <input
              {...fieldProps("budget")}
              type="text"
              maxLength={LEAD_LIMITS.budget.max}
              defaultValue={values.budget}
              placeholder="Например, до 30 000 ₽"
            />
            {error("budget")}
          </div>
        </div>
      )}

      <div className="lead-consent">
        <label htmlFor={id("consent")}>
          <input {...fieldProps("consent")} type="checkbox" defaultChecked={values.consent === "on"} required />
          <span>
            Согласен(на) на передачу этой заявки Артёму через Telegram и на её обработку, чтобы он мог мне ответить.
            Подробнее — в{" "}
            <Link className="plain-link" href="/privacy" target="_blank" rel="noopener noreferrer">
              политике конфиденциальности
            </Link>
            .
          </span>
        </label>
        {error("consent")}
      </div>

      <div className="lead-actions">
        <button type="submit" className="button" disabled={pending}>
          {pending ? "Отправляем…" : "Отправить заявку"}
        </button>
        <p className="lead-fineprint">
          Без регистрации и оплаты. Сайт заявку не хранит: она сразу уходит в Telegram.
        </p>
      </div>
    </form>
  );
}

// When delivery fails the visitor must not be left with nothing: the same text
// can go out by e-mail from their own mail program, or be copied.
function FailureNotice({
  noticeRef,
  message,
  values,
  kind,
}: {
  noticeRef: React.Ref<HTMLDivElement>;
  message: string;
  values: LeadValues;
  kind: LeadKind;
}) {
  const [copied, setCopied] = useState("");
  const typeLabel = PROJECT_TYPES.find((t) => t.id === values.projectType)?.label ?? "не выбран";
  const text = [
    kind === "estimate" ? "Заявка после расчёта стоимости" : "Заявка на разработку",
    `Имя: ${values.name || "—"}`,
    `Связь: ${values.contact || "—"}`,
    `Тип проекта: ${typeLabel}`,
    values.budget ? `Бюджет: ${values.budget}` : "",
    "",
    values.description || "",
  ]
    .filter((line, i, all) => line !== "" || all[i - 1] !== "")
    .join("\n");

  // A very long mailto: link is cut off by some mail programs; the full text
  // stays available through the copy button.
  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent("Заявка с сайта-портфолио")}&body=${encodeURIComponent(text.slice(0, 1500))}`;

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied("Текст заявки скопирован.");
    } catch {
      setCopied("Не удалось скопировать — выделите текст в форме вручную.");
    }
  }

  return (
    <div className="lead-failure" role="alert" ref={noticeRef} tabIndex={-1}>
      <p>{message}</p>
      <ul>
        <li>
          <a className="plain-link" href={mailto}>
            Написать письмом ({profile.email})
          </a>
        </li>
        <li>
          <button type="button" className="lead-link-button" onClick={copy}>
            Скопировать текст заявки
          </button>
        </li>
        {profile.phone && (
          <li>
            <a className="plain-link" href={"tel:" + profile.phone.replace(/\s+/g, "")}>
              Позвонить: {profile.phone}
            </a>
          </li>
        )}
        {profile.freelance && (
          <li>
            <a className="plain-link" href={profile.freelance} target="_blank" rel="noopener noreferrer">
              Написать на Freelancehunt ↗
            </a>
          </li>
        )}
      </ul>
      <p className="lead-copied" role="status">
        {copied}
      </p>
    </div>
  );
}
