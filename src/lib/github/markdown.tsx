/** @jsxImportSource react */
// (Explicit so non-Next tooling — the Playwright unit tests — renders real React elements.)
// A small Markdown renderer for repository descriptions and release notes.
//
// Safe by construction: it never produces an HTML string and never uses
// dangerouslySetInnerHTML. Every piece of text becomes a React text node, so
// "<script>" in a changelog is shown as the characters "<script>". Links are
// kept only for http(s) addresses; images are shown as links (no third-party
// images are loaded into the page). Covers what GitHub release notes use:
// headings, lists, quotes, code, bold/italic/strike, links and bare URLs.

import { Fragment, type ReactNode } from "react";

function safeHref(raw: string): string | null {
  try {
    const url = new URL(raw.trim());
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : null;
  } catch {
    return null;
  }
}

// Inline tokens, tried left to right at every position.
const INLINE =
  /(`[^`\n]+`)|(!?\[[^\]\n]*\]\([^)\s]+(?:\s+"[^"]*")?\))|(\*\*[^*\n]+\*\*|__[^_\n]+__)|(~~[^~\n]+~~)|(\*[^*\s][^*\n]*\*|_[^_\s][^_\n]*_)|(https?:\/\/[^\s<>()]+[^\s<>().,;:!?"'])/g;

function inline(text: string, keyBase: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let i = 0;
  for (const m of text.matchAll(INLINE)) {
    const start = m.index ?? 0;
    if (start > last) out.push(text.slice(last, start));
    const key = `${keyBase}-${i++}`;
    const [token, code, link, strong, strike, em, bare] = m;
    if (code) {
      out.push(<code key={key}>{code.slice(1, -1)}</code>);
    } else if (link) {
      const parts = link.match(/^(!?)\[([^\]]*)\]\(([^)\s]+)/)!;
      const href = safeHref(parts[3]);
      const label = parts[2] || parts[3];
      out.push(
        href ? (
          <a key={key} href={href} target="_blank" rel="noopener noreferrer nofollow">
            {parts[1] ? `Изображение: ${label}` : inline(label, key)}
          </a>
        ) : (
          <Fragment key={key}>{label}</Fragment>
        ),
      );
    } else if (strong) {
      out.push(<strong key={key}>{inline(strong.slice(2, -2), key)}</strong>);
    } else if (strike) {
      out.push(<del key={key}>{inline(strike.slice(2, -2), key)}</del>);
    } else if (em) {
      out.push(<em key={key}>{inline(em.slice(1, -1), key)}</em>);
    } else if (bare) {
      const href = safeHref(bare);
      out.push(
        href ? (
          <a key={key} href={href} target="_blank" rel="noopener noreferrer nofollow">
            {bare.replace(/^https?:\/\/(www\.)?/, "")}
          </a>
        ) : (
          bare
        ),
      );
    } else {
      out.push(token);
    }
    last = start + token.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

type Block =
  | { type: "heading"; level: number; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; ordered: boolean; items: string[] }
  | { type: "quote"; text: string }
  | { type: "code"; text: string }
  | { type: "rule" };

const LIST_ITEM = /^\s{0,6}([-*+]|\d{1,3}[.)])\s+(.*)$/;

function parse(source: string): Block[] {
  // HTML comments (GitHub's release templates leave them) are not content.
  const lines = source.replace(/\r\n?/g, "\n").replace(/<!--[\s\S]*?-->/g, "").split("\n");
  const blocks: Block[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      i++;
      continue;
    }
    const fence = line.match(/^\s*(```|~~~)/);
    if (fence) {
      const body: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith(fence[1])) body.push(lines[i++]);
      i++;
      blocks.push({ type: "code", text: body.join("\n") });
      continue;
    }
    const heading = line.match(/^\s{0,3}(#{1,6})\s+(.*?)\s*#*\s*$/);
    if (heading) {
      blocks.push({ type: "heading", level: heading[1].length, text: heading[2] });
      i++;
      continue;
    }
    if (/^\s{0,3}([-*_])(\s*\1){2,}\s*$/.test(line)) {
      blocks.push({ type: "rule" });
      i++;
      continue;
    }
    if (/^\s{0,3}>/.test(line)) {
      const body: string[] = [];
      while (i < lines.length && /^\s{0,3}>/.test(lines[i])) body.push(lines[i++].replace(/^\s{0,3}>\s?/, ""));
      blocks.push({ type: "quote", text: body.join(" ") });
      continue;
    }
    const first = line.match(LIST_ITEM);
    if (first) {
      const ordered = /\d/.test(first[1]);
      const items: string[] = [];
      while (i < lines.length) {
        const item = lines[i].match(LIST_ITEM);
        if (item) {
          items.push(item[2]);
        } else if (lines[i].trim() && /^\s{2,}/.test(lines[i]) && items.length) {
          items[items.length - 1] += " " + lines[i].trim();
        } else {
          break;
        }
        i++;
      }
      blocks.push({ type: "list", ordered, items });
      continue;
    }
    const body: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !LIST_ITEM.test(lines[i]) &&
      !/^\s{0,3}(#{1,6}\s|>|```|~~~)/.test(lines[i])
    ) {
      body.push(lines[i++].trim());
    }
    blocks.push({ type: "paragraph", text: body.join(" ") });
  }
  return blocks;
}

/**
 * Renders Markdown as React elements. Headings start at `<h{baseLevel}>` so a
 * changelog's "# Title" never competes with the page's own headings.
 */
export function Markdown({ source, baseLevel = 4 }: { source: string; baseLevel?: number }) {
  const blocks = parse(source);
  return (
    <>
      {blocks.map((block, n) => {
        const key = `b${n}`;
        switch (block.type) {
          case "heading": {
            const level = Math.min(6, baseLevel + Math.max(0, block.level - 1));
            const Tag = `h${level}` as "h4" | "h5" | "h6";
            return <Tag key={key}>{inline(block.text, key)}</Tag>;
          }
          case "paragraph":
            return <p key={key}>{inline(block.text, key)}</p>;
          case "quote":
            return <blockquote key={key}>{inline(block.text, key)}</blockquote>;
          case "code":
            return (
              <pre key={key}>
                <code>{block.text}</code>
              </pre>
            );
          case "rule":
            return <hr key={key} />;
          case "list": {
            const items = block.items.map((item, k) => <li key={`${key}-${k}`}>{inline(item, `${key}-${k}`)}</li>);
            return block.ordered ? <ol key={key}>{items}</ol> : <ul key={key}>{items}</ul>;
          }
        }
      })}
    </>
  );
}

/** Plain-text first lines of a changelog, for short previews. */
export function markdownExcerpt(source: string, max = 160): string {
  const text = source
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/```[\s\S]*?```/g, "")
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_`~]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  return text.length > max ? text.slice(0, max - 1).trimEnd() + "…" : text;
}
