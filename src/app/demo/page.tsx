import Link from "next/link";
import { Header, Footer } from "@/components/header";
import OpenChatButton from "@/components/open-chat-button";
import OrderButton from "@/components/order-button";
import Reveal from "@/components/reveal";
import { demoIntro, demoVideos, type DemoVideo } from "@/content/demo";

export const metadata = {
  title: "Демонстрация",
  description:
    "Три коротких ролика: Excel-агент, Telegram-бот и AI-ассистент. Сценарии на тестовых данных, не записи работы систем клиентов.",
};

const seconds = (s: number) => `${String(s).replace(".", ",")} с`;

function DemoCard({ video }: { video: DemoVideo }) {
  const id = video.id;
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
          aria-label={`Ролик «${video.title}», ${seconds(video.seconds)}, без звука`}
          aria-describedby={`${id}-disclosure ${id}-transcript`}
        >
          <source src={`/demo/${id}.mp4`} type="video/mp4" />
          <source src={`/demo/${id}.webm`} type="video/webm" />
          Ваш браузер не воспроизводит видео. Текстовая версия сценария — под роликом.
        </video>
        <figcaption className="demo-meta">
          {video.label} · {seconds(video.seconds)} · без звука
        </figcaption>
      </figure>

      <div className="demo-body">
        <h2 id={`${id}-title`}>{video.title}</h2>
        <p className="demo-summary">{video.summary}</p>
        <h3 className="sr-only">Что показано в ролике</h3>
        <ul className="demo-shows">
          {video.shows.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <p className="demo-disclosure" id={`${id}-disclosure`}>
          {video.disclosure}
        </p>
        <details className="demo-transcript" id={`${id}-transcript`}>
          <summary>Текстовая версия сценария</summary>
          <ol>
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

export default function DemoPage() {
  return (
    <>
      <Header />
      <main data-page="demo" className="section page-intro demo-page">
        <Reveal>
          <p className="eyebrow">ДЕМОНСТРАЦИЯ</p>
          <h1>Как это работает</h1>
          <p className="lead">{demoIntro.lead}</p>
          <p className="demo-note" role="note">
            <strong>Важно.</strong> {demoIntro.note}
          </p>
        </Reveal>

        <div className="demo-list">
          {demoVideos.map((video) => (
            <Reveal key={video.id}>
              <DemoCard video={video} />
            </Reveal>
          ))}
        </div>

        <Reveal className="actions services-cta">
          <OrderButton source="demo">Заказать разработку</OrderButton>
          <Link className="plain-link" href="/estimate">
            Рассчитать стоимость ↗
          </Link>
          <Link className="plain-link" href="/skills">
            Навыки и где они применены ↗
          </Link>
        </Reveal>
      </main>
      <Footer />
    </>
  );
}
