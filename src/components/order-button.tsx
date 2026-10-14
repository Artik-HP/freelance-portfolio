"use client";

import { useId, useRef, useState } from "react";
import { flushSync } from "react-dom";
import LeadForm from "@/components/lead-form";
import type { LeadSource } from "@/lib/leads/options";

// "Заказать разработку": a button that opens the order form in a modal dialog.
//
// It is a native <dialog> opened with showModal(), which brings what a
// hand-made modal has to fake: the page behind becomes inert (no tabbing out,
// no clicks through), Escape closes it, focus returns to this button when it
// closes, and it sits in the top layer above the chat button and the header.
//
// The form is mounted on the first opening and then kept, so closing the
// window by accident does not throw away a half-written task description.
export default function OrderButton({
  source,
  className = "button",
  children = "Заказать разработку",
}: {
  source: LeadSource;
  className?: string;
  children?: React.ReactNode;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [mounted, setMounted] = useState(false);
  // A click that starts inside the card (selecting text) and ends on the dim
  // backdrop is reported on the <dialog> itself — it must not close the window.
  const pressStartedOnBackdrop = useRef(false);

  function open() {
    // Render the form first so showModal() finds it, then focus the first field.
    flushSync(() => setMounted(true));
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.showModal();
    dialog.querySelector<HTMLElement>('[name="name"]')?.focus();
  }

  function close() {
    dialogRef.current?.close();
  }

  return (
    <>
      <button type="button" className={className} onClick={open} aria-haspopup="dialog">
        {children}
      </button>
      <dialog
        ref={dialogRef}
        className="order-dialog no-print"
        aria-labelledby={titleId}
        onMouseDown={(e) => {
          pressStartedOnBackdrop.current = e.target === e.currentTarget;
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget && pressStartedOnBackdrop.current) close();
        }}
      >
        <div className="order-dialog-card">
          <header className="order-dialog-head">
            <h2 id={titleId}>Заказать разработку</h2>
            <button type="button" className="order-dialog-close" onClick={close} aria-label="Закрыть окно">
              <span aria-hidden="true">×</span>
            </button>
          </header>
          {mounted && (
            <LeadForm
              source={source}
              onDone={close}
              intro={
                <p className="lead-intro">
                  Опишите задачу своими словами — заявка придёт Артёму в Telegram. Цену и сроки обсуждают после того,
                  как он прочитает описание.
                </p>
              }
            />
          )}
        </div>
      </dialog>
    </>
  );
}
