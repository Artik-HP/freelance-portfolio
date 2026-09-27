import type { externalProjects } from "@/content/profile";

type ExternalProject = (typeof externalProjects)[number];

// Generic line art, not screenshots: these projects have no UI worth
// capturing, and brand logos would imply an endorsement. Colours come from the
// card's --c1/--c2 (see "Real-project covers" in globals.css).
const svg = {
  viewBox: "0 0 240 160",
  width: 240,
  height: 160,
  fill: "none",
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

// One agent in the middle, its interfaces around it: CLI, Telegram, web and
// the PostgreSQL memory.
function AgentArt() {
  return (
    <svg {...svg} className="art-agent">
      <path
        className="art-link"
        d="M94.6 64.1 58.7 41.7M145.4 64.1l35.9-22.4M94.6 95.9l-35.9 22.4M145.4 95.9l35.9 22.4"
      />
      <g transform="translate(94.6 64.1) rotate(212)">
        <circle className="art-packet" r="2.6" />
      </g>
      <g transform="translate(145.4 64.1) rotate(328)">
        <circle className="art-packet" r="2.6" style={{ animationDelay: "-0.6s" }} />
      </g>
      <g transform="translate(94.6 95.9) rotate(148)">
        <circle className="art-packet" r="2.6" style={{ animationDelay: "-1.2s" }} />
      </g>
      <g transform="translate(145.4 95.9) rotate(32)">
        <circle className="art-packet" r="2.6" style={{ animationDelay: "-1.8s" }} />
      </g>

      <circle className="art-ring" cx="120" cy="80" r="42" />
      <circle className="art-ping" cx="120" cy="80" r="30" />
      <rect className="art-core" x="94" y="54" width="52" height="52" rx="15" />
      <path className="art-ink" d="M120 54v-8M111 90.5q9 6 18 0" />
      <circle className="art-spark" cx="120" cy="43" r="3.4" />
      <circle className="art-eye" cx="110" cy="77" r="3.4" />
      <circle className="art-eye" cx="130" cy="77" r="3.4" />

      <rect className="art-tile" x="22" y="12" width="36" height="36" rx="10" />
      <path className="art-glyph" d="m31 24.5 5.5 5.5-5.5 5.5M39.5 35.5H49" />
      <rect className="art-tile" x="182" y="12" width="36" height="36" rx="10" />
      <path className="art-glyph" d="M190 29.5 211 21l-7.5 19-4-8ZM199.5 32 211 21" />
      <rect className="art-tile" x="22" y="112" width="36" height="36" rx="10" />
      <g className="art-glyph">
        <ellipse cx="40" cy="121.5" rx="9" ry="3.2" />
        <path d="M31 121.5v17c0 1.8 4 3.2 9 3.2s9-1.4 9-3.2v-17M31 130c0 1.8 4 3.2 9 3.2s9-1.4 9-3.2" />
      </g>
      <rect className="art-tile" x="182" y="112" width="36" height="36" rx="10" />
      <g className="art-glyph">
        <rect x="189" y="120" width="22" height="20" rx="3" />
        <path d="M189 126h22M193.5 131.5h9M193.5 135.5h5" />
      </g>
    </svg>
  );
}

const waveform = [8, 14, 22, 12, 26, 16, 10, 20, 28, 14, 9, 17, 11];

// A voice message comes in, speech is recognised, the AI drafts a reply and
// waits for confirmation before sending.
function ChatArt() {
  return (
    <svg {...svg} className="art-chat">
      <rect className="art-tile" x="16" y="14" width="136" height="46" rx="16" />
      <circle className="art-core" cx="39" cy="37" r="12" />
      <path className="art-play" d="M35.5 31.5v11l9-5.5Z" />
      <g className="art-wave">
        {waveform.map((h, i) => (
          <path
            key={i}
            d={`M${60 + i * 6.5} ${37 - h / 2}v${h}`}
            style={{
              stroke: `color-mix(in srgb, var(--c2) ${Math.round((i / (waveform.length - 1)) * 100)}%, var(--c1))`,
              animationDelay: `${-i * 0.11}s`,
            }}
          />
        ))}
      </g>

      <circle className="art-ping" cx="196" cy="37" r="21" />
      <circle className="art-core" cx="196" cy="37" r="21" />
      <g className="art-ink">
        <rect x="191" y="25" width="10" height="16" rx="5" />
        <path d="M186 35a10 10 0 0 0 20 0M196 45v4M191 49h10" />
      </g>

      <rect className="art-tile" x="16" y="72" width="52" height="22" rx="11" />
      <g className="art-typing">
        <circle cx="30" cy="83" r="2.7" />
        <circle cx="42" cy="83" r="2.7" />
        <circle cx="54" cy="83" r="2.7" />
      </g>
      <path
        className="art-twinkle"
        d="M82 74.5 84.3 80.7 90.5 83 84.3 85.3 82 91.5 79.7 85.3 73.5 83 79.7 80.7Z"
      />

      <rect className="art-draft" x="88" y="102" width="136" height="46" rx="16" />
      <path className="art-ink" d="M104 119h70M104 131h46" />
      <g className="art-pop">
        <circle className="art-check-bg" cx="204" cy="125" r="11" />
        <path className="art-check" d="m198.5 125 3.8 3.8 7.2-7.6" />
      </g>
    </svg>
  );
}

// Client → gateway (API-key check) → Telegram, in polling or webhook mode.
function GatewayArt() {
  return (
    <svg {...svg} className="art-gateway">
      <path className="art-link" d="M68 60h20M152 60h20M120 92v10M81 112v-10h78v10" />
      <path className="art-arrow" d="m84 56 4 4-4 4M168 56l4 4-4 4" />
      <g transform="translate(68 60)">
        <circle className="art-packet" r="2.6" />
      </g>
      <g transform="translate(152 60)">
        <circle className="art-packet" r="2.6" style={{ animationDelay: "-1.2s" }} />
      </g>

      <rect className="art-tile" x="14" y="34" width="52" height="52" rx="14" />
      <path className="art-glyph" d="m33.5 53-6 7 6 7M46.5 53l6 7-6 7M42.5 51l-5 18" />

      <rect className="art-ping" x="90" y="30" width="60" height="60" rx="18" />
      <rect className="art-core" x="90" y="30" width="60" height="60" rx="18" />
      <g className="art-ink">
        <circle cx="112" cy="60" r="7" />
        <path d="M119 60h16M130 60v5M135 60v4" />
      </g>

      <rect className="art-tile" x="174" y="34" width="52" height="52" rx="14" />
      <path className="art-glyph" d="M186.5 59.5 213 49l-8.5 22.5-5-9.5ZM199.5 62 213 49" />

      <rect className="art-pill" x="46" y="112" width="70" height="24" rx="12" />
      <circle className="art-live" cx="58" cy="124" r="3" />
      <text className="art-label" x="66" y="127.6">
        polling
      </text>
      <rect className="art-pill" x="124" y="112" width="70" height="24" rx="12" />
      <circle className="art-live" cx="136" cy="124" r="3" style={{ animationDelay: "-0.8s" }} />
      <text className="art-label" x="144" y="127.6">
        webhook
      </text>
    </svg>
  );
}

function PlaneIcon() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" aria-hidden="true">
      <path
        d="M3.5 11 20.5 4l-6 16.5-3.5-7ZM11 13.5 20.5 4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const arts = { agent: AgentArt, chat: ChatArt, gateway: GatewayArt };

// A link can't contain another link, so the GitHub link is stretched over the
// whole card and the Telegram link sits above it.
export default function ProjectCover({
  project,
  index,
}: {
  project: ExternalProject;
  index: number;
}) {
  const Art = arts[project.cover];
  return (
    <div className={`project-cover external-cover cover-${project.cover}`}>
      <span className="cover-backdrop" aria-hidden="true" />
      <a
        className="cover-link"
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={"Открыть на GitHub: " + project.title}
      />
      <div className="cover-top">
        {project.telegram && (
          <a
            className="cover-tg"
            href={project.telegram.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={"Открыть Telegram-бота " + project.telegram.handle}
          >
            <PlaneIcon />
            <span>{project.telegram.handle}</span>
            <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
      <div className="external-cover-art" aria-hidden="true">
        <Art />
      </div>
      <div className="cover-bottom" aria-hidden="true">
        <span>0{index + 1}</span>
        <span>GitHub ↗</span>
      </div>
    </div>
  );
}
