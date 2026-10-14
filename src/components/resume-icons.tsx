// Small line icons for the resume skill cards. Deliberately generic
// (brackets, a server rack, a chat bubble…) rather than brand logos — no
// icon library dependency, and no implied endorsement from any brand.
const shared = {
  viewBox: "0 0 24 24",
  width: 22,
  height: 22,
  fill: "none",
  "aria-hidden": true,
} as const;
const stroke = {
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function CodeIcon() {
  return (
    <svg {...shared}>
      <path d="M9 8 4 12l5 4M15 8l5 4-5 4" {...stroke} />
    </svg>
  );
}

function ServerIcon() {
  return (
    <svg {...shared}>
      <rect x="4" y="4.5" width="16" height="6" rx="1.5" {...stroke} />
      <rect x="4" y="13.5" width="16" height="6" rx="1.5" {...stroke} />
      <path d="M7.5 7.5h.01M7.5 16.5h.01" {...stroke} />
    </svg>
  );
}

function BotIcon() {
  return (
    <svg {...shared}>
      <rect x="5" y="8" width="14" height="11" rx="3" {...stroke} />
      <path d="M12 8V4.5M9.5 4.5h5" {...stroke} />
      <path d="M9 13.2v1.1M15 13.2v1.1" {...stroke} />
      <path d="M9.5 17h5" {...stroke} />
    </svg>
  );
}

function DatabaseIcon() {
  return (
    <svg {...shared}>
      <ellipse cx="12" cy="6" rx="7" ry="2.6" {...stroke} />
      <path d="M5 6v6c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6V6" {...stroke} />
      <path d="M5 12v6c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6v-6" {...stroke} />
    </svg>
  );
}

function DeployIcon() {
  return (
    <svg {...shared}>
      <path d="M12 3c2.8 2.4 4.2 5.6 4.2 9.2 0 2-.5 3.6-1 4.8l-3.2-2-3.2 2c-.5-1.2-1-2.8-1-4.8C7.8 8.6 9.2 5.4 12 3Z" {...stroke} />
      <path d="M9.3 15.8 7 20l3.2-1M14.7 15.8 17 20l-3.2-1" {...stroke} />
      <path d="M12 10.2h.01" {...stroke} />
    </svg>
  );
}

// A globe: domains, DNS and tunnels all end up at an address on the network.
function NetworkIcon() {
  return (
    <svg {...shared}>
      <circle cx="12" cy="12" r="8" {...stroke} />
      <path d="M4 12h16" {...stroke} />
      <path d="M12 4c2.3 2.2 3.5 4.9 3.5 8s-1.2 5.8-3.5 8c-2.3-2.2-3.5-4.9-3.5-8S9.7 6.2 12 4Z" {...stroke} />
    </svg>
  );
}

function SparkleIcon() {
  return (
    <svg {...shared}>
      <path d="M12 4v4M12 16v4M4 12h4M16 12h4" {...stroke} />
      <path d="M9.5 9.5 12 12l2.5-2.5M9.5 14.5 12 12l2.5 2.5" {...stroke} />
    </svg>
  );
}

export const resumeIcons = {
  code: CodeIcon,
  server: ServerIcon,
  bot: BotIcon,
  database: DatabaseIcon,
  deploy: DeployIcon,
  network: NetworkIcon,
  sparkle: SparkleIcon,
};

export type ResumeIconName = keyof typeof resumeIcons;
