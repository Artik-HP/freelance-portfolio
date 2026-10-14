"use client";

import { OPEN_CHAT_EVENT } from "@/lib/chat";

// A button anywhere on the site that opens the floating chat widget (which lives
// in the root layout and listens for this event) — "try the assistant right here".
export default function OpenChatButton({
  className = "button button-ghost",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(OPEN_CHAT_EVENT))}>
      {children}
    </button>
  );
}
