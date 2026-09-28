"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path
        d="M23.52 12.27c0-.85-.08-1.66-.22-2.45H12v4.64h6.47c-.28 1.5-1.13 2.78-2.4 3.63v3.02h3.89c2.27-2.09 3.58-5.17 3.58-8.84Z"
        fill="#4285F4"
      />
      <path
        d="M12 24c3.24 0 5.96-1.07 7.95-2.9l-3.89-3.02c-1.08.72-2.46 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.94H1.27v3.11C3.25 21.3 7.31 24 12 24Z"
        fill="#34A853"
      />
      <path
        d="M5.29 14.29a7.14 7.14 0 0 1 0-4.58V6.6H1.27a11.98 11.98 0 0 0 0 10.8l4.02-3.11Z"
        fill="#FBBC05"
      />
      <path
        d="M12 4.77c1.76 0 3.35.61 4.6 1.8l3.45-3.45C17.95 1.19 15.24 0 12 0 7.31 0 3.25 2.7 1.27 6.6l4.02 3.11C6.23 6.88 8.88 4.77 12 4.77Z"
        fill="#EA4335"
      />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.4 7.86 10.93.58.1.79-.25.79-.56 0-.27-.01-1.17-.02-2.13-3.2.7-3.87-1.36-3.87-1.36-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.17.08 1.78 1.2 1.78 1.2 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.64 1.59.24 2.76.12 3.05.74.8 1.18 1.83 1.18 3.09 0 4.43-2.7 5.4-5.27 5.69.41.36.78 1.06.78 2.14 0 1.54-.01 2.79-.01 3.17 0 .31.21.67.8.56A10.52 10.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

export function OAuthButtons({ callbackUrl }: { callbackUrl?: string }) {
  const [pending, setPending] = useState<"google" | "github" | null>(null);

  async function handleSignIn(provider: "google" | "github") {
    setPending(provider);
    await signIn(provider, { callbackUrl: callbackUrl ?? "/profile" });
  }

  return (
    <div className="oauth-buttons">
      <button
        type="button"
        className="oauth-button"
        disabled={pending !== null}
        onClick={() => handleSignIn("google")}
      >
        <GoogleIcon />
        {pending === "google" ? "Подключаем Google…" : "Continue with Google"}
      </button>
      <button
        type="button"
        className="oauth-button"
        disabled={pending !== null}
        onClick={() => handleSignIn("github")}
      >
        <GitHubIcon />
        {pending === "github" ? "Подключаем GitHub…" : "Continue with GitHub"}
      </button>
    </div>
  );
}
