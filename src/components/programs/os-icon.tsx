import type { Platform } from "@/lib/github/types";
import { platformName } from "@/lib/github/assets";

// Simple monochrome marks drawn for this site (not the vendors' logos), so
// they inherit the text colour and stay crisp at 14–18 px.
const PATHS: Record<Platform, React.ReactNode> = {
  windows: (
    <path d="M3 5.2 10.4 4v7.3H3V5.2Zm8.6-1.4L21 2.5v8.8h-9.4V3.8ZM3 12.7h7.4V20L3 18.8v-6.1Zm8.6 0H21v8.8l-9.4-1.3v-7.5Z" fill="currentColor" />
  ),
  android: (
    <path
      d="M6.5 10h11v7.5a1.5 1.5 0 0 1-1.5 1.5H8a1.5 1.5 0 0 1-1.5-1.5V10Zm0-1a5.5 5.5 0 0 1 11 0h-11ZM9.5 6.6 8.2 4.4m6.3 2.2 1.3-2.2M10 7.6h.01m3.99 0h.01M4 11v5m16-5v5M10 19v2.5m4-2.5v2.5"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      fill="none"
    />
  ),
  macos: (
    <path
      d="M15.6 3.5c.2 1.3-.4 2.5-1.2 3.3-.8.8-1.9 1.3-3 1.2-.2-1.2.4-2.4 1.2-3.2.8-.8 2-1.3 3-1.3ZM19.4 16.6c-.5 1.1-.8 1.6-1.4 2.6-.9 1.4-2.2 3.1-3.8 3.1-1.4 0-1.8-.9-3.7-.9s-2.3.9-3.7.9c-1.6 0-2.8-1.5-3.7-2.9-2.5-3.9-2.8-8.4-1.2-10.8 1.1-1.7 2.9-2.7 4.6-2.7s2.8.9 4.2.9c1.4 0 2.2-.9 4.2-.9 1.5 0 3.1.8 4.2 2.2-3.7 2-3.1 7.3.3 8.5Z"
      fill="currentColor"
    />
  ),
  linux: (
    <path
      d="M12 3c-2.2 0-3.4 1.8-3.4 4.2 0 1.6-.5 2.6-1.4 3.9-1 1.4-2 3-2 5.2 0 .7.1 1.3.4 1.8-.8.3-1.4.8-1.4 1.4 0 1 1.8 1.5 3.8 1.5 1.1 0 1.9-.3 2.4-.7h3.2c.5.4 1.3.7 2.4.7 2 0 3.8-.5 3.8-1.5 0-.6-.6-1.1-1.4-1.4.3-.5.4-1.1.4-1.8 0-2.2-1-3.8-2-5.2-.9-1.3-1.4-2.3-1.4-3.9C15.4 4.8 14.2 3 12 3Zm-1.3 4h.01m2.59 0h.01M10.7 9.4h2.6L12 10.6l-1.3-1.2Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
      strokeLinecap="round"
      fill="none"
    />
  ),
};

export function OsIcon({ platform, size = 16 }: { platform: Platform; size?: number }) {
  return (
    <svg className="os-icon" viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" focusable="false">
      {PATHS[platform]}
    </svg>
  );
}

/** `unknown` is the "not specified" text in the page's language. */
export function PlatformList({ platforms, unknown }: { platforms: Platform[]; unknown: string }) {
  if (platforms.length === 0) return <span className="programs-muted">{unknown}</span>;
  return (
    <span className="programs-platforms">
      {platforms.map((p) => (
        <span key={p} className="programs-platform">
          <OsIcon platform={p} size={14} />
          {platformName(p)}
        </span>
      ))}
    </span>
  );
}
