import type { Metadata } from "next";
import Link from "@/components/locale-link";
import { Header, Footer } from "@/components/header";
import OpenChatButton from "@/components/open-chat-button";
import OrderButton from "@/components/order-button";
import Reveal from "@/components/reveal";
import { getDemo, type DemoVideo } from "@/content/demo";
import { getLocale, pageMetadata } from "@/i18n/server";

export async function generateMetadata({ params }: PageProps<"/[lang]/demo">): Promise<Metadata> {
  const locale = await getLocale(params);
  const t = getDemo(locale).page;
  return pageMetadata(locale, "/demo", { title: t.metaTitle, description: t.metaDescription });
}

type Demo = ReturnType<typeof getDemo>;

function DemoCard({ video, demo }: { video: DemoVideo; demo: Demo }) {
  const id = video.id;
  const t = demo.page;
  const seconds = t.seconds;
  return (
    <article className="demo-card" aria-labelledby={`${id}-title`}>
      <figure className="demo-media">
        {/* No autoplay and preload="none": nothing is downloaded until the visitor
            presses play, and the poster (one frame of the scene) fills the box. */}
        <video
          className="demo-video"
          controls
          playsInline
          preload="none"
          width={1280}
          height={720}
          poster={`/demo/${id}.webp`}
          aria-label={t.videoLabel(video.title, seconds(video.seconds))}
          aria-describedby={`${id}-disclosure ${id}-transcript`}
        >
          <source src={`/demo/${id}.mp4`} type="video/mp4" />
          <source src={`/demo/${id}.webm`} type="video/webm" />
          {t.unsupported}
        </video>
        <figcaption className="demo-meta">
          {video.label} · {seconds(video.seconds)} · {t.noSound}
        </figcaption>
      </figure>

      <div className="demo-body">
        <h2 id={`${id}-title`}>{video.title}</h2>
        <p className="demo-summary">{video.summary}</p>
        <h3 className="sr-only">{t.shows}</h3>
        <ul className="demo-shows">
          {video.shows.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <p className="demo-disclosure" id={`${id}-disclosure`}>
          {video.disclosure}
        </p>
        <details className="demo-transcript" id={`${id}-transcript`}>
          <summary>{t.transcript}</summary>
          {demo.transcriptLanguage && <p className="demo-transcript-note">{demo.transcriptLanguage}</p>}
          <ol lang="ru">
            {video.transcript.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ol>
        </details>
        <div className="demo-live">
          {video.live.openChat ? (
            <OpenChatButton>{video.live.label}</OpenChatButton>
          ) : video.live.href ? (
            <a className="plain-link" href={video.live.href} target="_blank" rel="noopener noreferrer">
              {video.live.label}
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export default async function DemoPage({ params }: PageProps<"/[lang]/demo">) {
  const locale = await getLocale(params);
  const demo = getDemo(locale);
  const t = demo.page;
  return (
    <>
      <Header />
      <main data-page="demo" className="section page-intro demo-page">
        <Reveal>
          <p className="eyebrow">{t.eyebrow}</p>
          <h1>{t.title}</h1>
          <p className="lead">{demo.intro.lead}</p>
          <p className="demo-note" role="note">
            <strong>{t.important}</strong> {demo.intro.note}
          </p>
        </Reveal>

        <div className="demo-list">
          {demo.videos.map((video) => (
            <Reveal key={video.id}>
              <DemoCard video={video} demo={demo} />
            </Reveal>
          ))}
        </div>

        <Reveal className="actions services-cta">
          <OrderButton source="demo">{t.order}</OrderButton>
          <Link className="plain-link" href="/order#estimate">
            {t.estimate}
          </Link>
          <Link className="plain-link" href="/skills">
            {t.skills}
          </Link>
        </Reveal>
      </main>
      <Footer />
    </>
  );
}
