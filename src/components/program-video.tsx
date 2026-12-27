"use client";

import Image from "next/image";
import { useState } from "react";
import { programVideoCopy } from "@/content/pages/program-video";
import type { Locale } from "@/i18n/config";
import type { ProgramVideo } from "@/lib/program-video";

const TRACKS: { locale: Locale; label: string }[] = [
  { locale: "ru", label: "Русский" },
  { locale: "uk", label: "Українська" },
  { locale: "en", label: "English" },
];

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/**
 * The short video of a program. Until the visitor presses play there is only a
 * lazy poster on the page: a catalog of ten cards must not download ten videos.
 */
export function ProgramVideoPlayer({ video, name, locale }: { video: ProgramVideo; name: string; locale: Locale }) {
  const [playing, setPlaying] = useState(false);
  const t = programVideoCopy[locale];
  const { slug, width, height } = video;
  const seconds = Math.round(video.seconds);
  return (
    <div className="program-video" data-video={slug}>
      <div className="program-video-frame">
        {playing ? (
          <video
            controls
            autoPlay
            muted
            playsInline
            width={width}
            height={height}
            poster={`/video/${slug}.webp`}
            aria-label={t.label(name)}
            // the pressed button is gone: keep the keyboard focus where it was
            ref={(el) => el?.focus({ preventScroll: true })}
          >
            <source src={`/video/${slug}.mp4`} type="video/mp4" />
            {TRACKS.map((track) => (
              <track
                key={track.locale}
                kind="subtitles"
                src={`/video/${slug}.${track.locale}.vtt`}
                srcLang={track.locale}
                label={track.label}
                default={track.locale === locale}
              />
            ))}
            {t.unsupported}
          </video>
        ) : (
          <button type="button" className="program-video-play" onClick={() => setPlaying(true)} aria-label={t.play(name, seconds)}>
            <Image src={`/video/${slug}.webp`} alt="" width={width} height={height} sizes="(max-width: 740px) 90vw, 600px" />
            <span className="program-video-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor">
                <path d="M8 5.2v13.6a.8.8 0 0 0 1.2.7l10.9-6.8a.8.8 0 0 0 0-1.4L9.2 4.5A.8.8 0 0 0 8 5.2Z" />
              </svg>
            </span>
            <span className="program-video-badge" aria-hidden="true">{t.badge} · {t.seconds(seconds)}</span>
          </button>
        )}
      </div>
      <p className="program-video-note">
        {t.disclosure}{video.note && ` ${video.note}`}
      </p>
      <details className="program-video-steps">
        <summary>{t.shows}</summary>
        <ol>
          {video.steps.map((step) => (
            <li key={step.id}><span className="program-video-time">{clock(step.at)}</span> {step.text}</li>
          ))}
        </ol>
      </details>
    </div>
  );
}
