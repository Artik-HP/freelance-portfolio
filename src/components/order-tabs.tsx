"use client";

import { useId, useRef, useSyncExternalStore } from "react";

// Tabs of the /order hub. The tab lives in the address (#estimate,
// #contacts), so links from other pages, the footer and the chat open the
// right one, and the browser's Back button returns to the previous tab.
//
// Every panel is rendered on the server and kept mounted; inactive ones are
// only `hidden`. Switching tabs therefore never throws away a half-written
// request or the conversation with the estimate assistant.

export interface OrderTab {
  id: string;
  label: string;
  hint: string;
  panel: React.ReactNode;
}

// The address is the store. It changes on Back/Forward (popstate), on a typed
// hash (hashchange), and after a <Link> to "/order#contacts" on this same page —
// Next.js changes such an address with history.pushState, which fires no
// event, so clicks are re-read a tick later.
function subscribe(onChange: () => void) {
  const later = () => window.setTimeout(onChange, 0);
  window.addEventListener("hashchange", onChange);
  window.addEventListener("popstate", onChange);
  document.addEventListener("click", later);
  return () => {
    window.removeEventListener("hashchange", onChange);
    window.removeEventListener("popstate", onChange);
    document.removeEventListener("click", later);
  };
}
// Tab ids are plain ASCII, so the raw hash is compared as is: decoding it
// could throw on a malformed "%" typed by hand.
const readHash = () => window.location.hash.slice(1);
// The server (and the first client render) shows the first tab.
const noHash = () => "";

export default function OrderTabs({ tabs, label }: { tabs: OrderTab[]; label: string }) {
  const hash = useSyncExternalStore(subscribe, readHash, noHash);
  const active = tabs.some((t) => t.id === hash) ? hash : tabs[0].id;
  const prefix = useId();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  function select(id: string, focus = false) {
    // The first tab is the page itself: its address carries no hash.
    const url = id === tabs[0].id ? window.location.pathname + window.location.search : "#" + id;
    window.history.replaceState(window.history.state, "", url);
    // replaceState is silent too; tell the store the address changed.
    window.dispatchEvent(new HashChangeEvent("hashchange"));
    if (focus) buttons.current[tabs.findIndex((t) => t.id === id)]?.focus();
  }

  function onKeyDown(e: React.KeyboardEvent, index: number) {
    const last = tabs.length - 1;
    const next =
      e.key === "ArrowRight" ? (index === last ? 0 : index + 1)
      : e.key === "ArrowLeft" ? (index === 0 ? last : index - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    select(tabs[next].id, true);
  }

  return (
    <div className="order-tabs">
      <div className="order-tablist" role="tablist" aria-label={label}>
        {tabs.map((tab, i) => {
          const selected = tab.id === active;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                buttons.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${prefix}-tab-${tab.id}`}
              aria-controls={tab.id}
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              className="order-tab"
              onClick={() => select(tab.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
            >
              <span className="order-tab-label">{tab.label}</span>
              <span className="order-tab-hint">{tab.hint}</span>
            </button>
          );
        })}
      </div>
      {tabs.map((tab) => (
        <section
          key={tab.id}
          id={tab.id}
          role="tabpanel"
          aria-labelledby={`${prefix}-tab-${tab.id}`}
          className="order-panel"
          hidden={tab.id !== active}
          tabIndex={-1}
        >
          {tab.panel}
        </section>
      ))}
    </div>
  );
}
