import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/content/profile";
import { Header, Footer } from "@/components/header";
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = projects.find((p) => p.slug === slug);
  return {
    title: p ? p.title : "Проект не найден",
    description: p?.description,
  };
}
export default async function Case({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = projects.find((p) => p.slug === slug);
  if (!p) notFound();
  return (
    <>
      <Header />
      <main className="case section">
        <p className="eyebrow">ДЕМОНСТРАЦИОННЫЙ ПРОЕКТ / {p.number}</p>
        <h1>{p.title}</h1>
        <p className="lead">{p.description}</p>
        <Link className="button" href={"/demos/" + p.slug}>
          Попробовать демонстрацию ↗
        </Link>
        <div className="case-grid">
          <section>
            <h2>Задача</h2>
            <p>{p.description}</p>
          </section>
          <section>
            <h2>Решение</h2>
            <p>{p.solution}</p>
          </section>
          <section>
            <h2>Технологии</h2>
            <p>
              TypeScript, React, Next.js. Адаптивная вёрстка и доступные
              элементы управления.
            </p>
          </section>
          <section>
            <h2>Границы проекта</h2>
            <p>
              {p.limitation} Это учебная работа, а не заказ реального клиента.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
