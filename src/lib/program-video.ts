import manifest from "../../public/video/manifest.json";
import { programVideoTexts } from "@/content/program-videos";
import type { Locale } from "@/i18n/config";

export type ProgramVideo = {
  slug: string;
  seconds: number;
  width: number;
  height: number;
  note: string | null;
  /** What is shown, in order, with the second it starts at. */
  steps: { id: string; at: number; text: string }[];
};

type Entry = { seconds: number; width: number; height: number; steps: { id: string; at: number }[] };

/** The video of a curated project (by its slug), or null when it has none. */
export function programVideo(slug: string | undefined, locale: Locale): ProgramVideo | null {
  const entry = slug ? (manifest as Record<string, Entry>)[slug] : undefined;
  const text = slug ? programVideoTexts[slug] : undefined;
  if (!slug || !entry || !text) return null;
  return {
    slug,
    seconds: entry.seconds,
    width: entry.width,
    height: entry.height,
    note: text.note?.[locale] ?? null,
    steps: entry.steps.map(({ id, at }) => ({ id, at, text: text.steps.find((s) => s.id === id)?.[locale] ?? "" })),
  };
}
