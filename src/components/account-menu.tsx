"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { Session } from "next-auth";
import { logoutAction } from "@/lib/actions/auth";

export function AccountMenu({ user }: { user: NonNullable<Session["user"]> }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const label = user.username ?? user.email ?? "Аккаунт";

  useEffect(() => {
    if (!open) return;

    function onPointerDown(e: PointerEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div className="account-menu" ref={rootRef}>
      <button
        type="button"
        className="account-menu-trigger"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {user.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={user.image} alt="" className="account-avatar" width={28} height={28} />
        ) : (
          <span className="account-avatar account-avatar-placeholder" aria-hidden="true">
            {label[0]?.toUpperCase()}
          </span>
        )}
        <span>{label}</span>
      </button>

      {open && (
        <div className="account-menu-panel" role="menu">
          <Link href="/profile" role="menuitem" onClick={() => setOpen(false)}>
            Профиль
          </Link>
          <form action={logoutAction}>
            <button type="submit" role="menuitem" className="account-menu-item-button">
              Выйти
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
