"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { profile, externalProjects } from "@/content/profile";

function NavLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  const pathname = usePathname();
  const active = pathname === href || pathname.startsWith(href + "/");
  return (
    <Link href={href} className={className} aria-current={active ? "page" : undefined}>
      {children}
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={"header" + (scrolled ? " is-scrolled" : "")}>
      <Link
        href="/"
        className="brand"
        aria-label="Главная"
        aria-current={pathname === "/" ? "page" : undefined}
      >
        {profile.name}
        <span> / </span>ПОРТФОЛИО
      </Link>
      <nav aria-label="Основная навигация">
        <Link href="/#projects">Работы</Link>
        <NavLink href="/about">О себе</NavLink>
        <NavLink href="/skills">Навыки</NavLink>
        <NavLink href="/ai-lab">AI Lab</NavLink>
        <NavLink href="/resume">Резюме</NavLink>
        <Link href="/contact" className="nav-contact">
          Обсудить проект ↗
        </Link>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <span className="brand">
            {profile.name}
            <span> / </span>ПОРТФОЛИО
          </span>
          <p>{profile.title}</p>
        </div>
        <div>
          <h4>Портфолио</h4>
          <ul>
            <li>
              <Link href="/">Главная</Link>
            </li>
            <li>
              <Link href="/about">О себе</Link>
            </li>
            <li>
              <Link href="/services">Услуги</Link>
            </li>
            <li>
              <Link href="/process">Процесс работы</Link>
            </li>
            <li>
              <Link href="/resume">Резюме</Link>
            </li>
          </ul>
        </div>
        <div>
          <h4>Навыки и практика</h4>
          <ul>
            <li>
              <Link href="/skills">Навыки</Link>
            </li>
            <li>
              <Link href="/automation">Автоматизация и AI</Link>
            </li>
            <li>
              <Link href="/stack">Карта стека</Link>
            </li>
            <li>
              <Link href="/tools">Инструменты</Link>
            </li>
            <li>
              <Link href="/experience">Опыт</Link>
            </li>
            <li>
              <Link href="/ai-lab">AI Lab</Link>
            </li>
            <li>
              <Link href="/playground">Песочница</Link>
            </li>
            <li>
              <Link href="/code">Код</Link>
            </li>
            <li>
              <Link href="/now">Сейчас</Link>
            </li>
          </ul>
        </div>
        <div>
          <h4>Проекты</h4>
          <ul>
            {externalProjects.map((p) => (
              <li key={p.title}>
                <a href={p.url} target="_blank" rel="noopener noreferrer">
                  {p.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Контакты</h4>
          <ul>
            <li>
              <Link href="/contact">Как связаться</Link>
            </li>
            {profile.email && (
              <li>
                <a href={"mailto:" + profile.email}>{profile.email}</a>
              </li>
            )}
            {profile.github && (
              <li>
                <a href={profile.github} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              </li>
            )}
            {profile.freelance && (
              <li>
                <a href={profile.freelance} target="_blank" rel="noopener noreferrer">
                  Freelancehunt
                </a>
              </li>
            )}
            <li>
              <Link href="/privacy">Политика конфиденциальности</Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <span>{profile.name} · Веб-разработчик</span>
        <span>Продумано. Сделано. Проверено.</span>
        <Link href="/resume">Резюме ↗</Link>
      </div>
    </footer>
  );
}
