import { Header, Footer } from "@/components/header";
import { profile, projects } from "@/content/profile";
import PrintButton from "@/components/print-button";
import Link from "next/link";
export const metadata = {
  title: "Резюме",
  description:
    "Artem — начинающий веб-разработчик. Навыки, демонстрационные проекты и контакты.",
};
export default function Resume() {
  return (
    <>
      <Header />
      <main className="resume section">
        <p className="eyebrow">РЕЗЮМЕ</p>
        <h1>{profile.name}</h1>
        <p className="lead">
          Лендинги, сайты услуг и небольшие веб-интерфейсы.
        </p>
        <PrintButton />
        <section>
          <h2>Обо мне</h2>
          <p>{profile.about}</p>
        </section>
        <section>
          <h2>Навыки</h2>
          <p>{profile.skills}</p>
        </section>
        <section>
          <h2>Демонстрационные проекты</h2>
          {projects.map((p) => (
            <article key={p.slug}>
              <h3>
                <Link href={"/projects/" + p.slug}>{p.title} ↗</Link>
              </h3>
              <p>{p.solution}</p>
            </article>
          ))}
        </section>
        <section>
          <h2>Языки</h2>
          <p>{profile.languages}</p>
        </section>
        <section>
          <h2>Контакты</h2>
          {profile.email && (
            <p>
              <a href={"mailto:" + profile.email}>{profile.email}</a>
            </p>
          )}
          <div className="social-links">
            {profile.github && <a href={profile.github}>GitHub: Artik-HP</a>}
            {profile.freelance && (
              <a href={profile.freelance}>Freelancehunt: ArtikXXX</a>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
