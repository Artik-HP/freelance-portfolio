"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import { profile } from "@/content/profile";
import { portfolioProjects } from "@/content/portfolio";
import { AccountMenu } from "@/components/account-menu";

function NavLink({
  href,
  children,
  className = "",
  translate,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  translate?: "yes" | "no";
}) {
  const pathname = usePathname();
  const active = pathname === href || pathname.startsWith(href + "/");
  return (
    <Link
      href={href}
      className={className}
      translate={translate}
      aria-current={active ? "page" : undefined}
    >
      {children}
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const { data: session, status } = useSession();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={"header" + (scrolled ? " is-scrolled" : "")}>
      {/* translate="no" on the wordmark and on the "AI Lab" name: a browser
          translator turns "Artem" into "Артем" and "AI Lab" into "Лаборатория
          искусственного интеллекта" — a 37-character label in a nav that has
          no room for it. */}
      <Link
        href="/"
        className="brand"
        translate="no"
        aria-label="Главная"
        aria-current={pathname === "/" ? "page" : undefined}
      >
        {profile.name}
        <span> / </span>ПОРТФОЛИО
      </Link>
      <nav aria-label="Основная навигация">
        {/* The programs catalog is the header's one filled button: the first
            thing in the menu. /projects stays reachable from the home page,
            the footer, the command palette and the catalog itself. */}
        <NavLink href="/programs" className="nav-programs">
          <svg viewBox="0 0 24 24" width="17" height="17" fill="none" aria-hidden="true">
            <path d="M12 4v10m0 0-4-4m4 4 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M5 15.5v2A2.5 2.5 0 0 0 7.5 20h9a2.5 2.5 0 0 0 2.5-2.5v-2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          Программы
        </NavLink>
        <NavLink href="/about">О себе</NavLink>
        <NavLink href="/skills">Навыки</NavLink>
        <NavLink href="/ai-lab" translate="no">
          AI Lab
        </NavLink>
        <NavLink href="/resume" className="nav-resume">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
            <path
              d="M7 3.5h7l4 4v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-16a1 1 0 0 1 1-1Z"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
            <path d="M14 3.5V8h4M9 13h6M9 16.5h6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          </svg>
          Резюме
        </NavLink>
        <NavLink href="/shop" className="nav-shop">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
            <path
              d="M6 8h12l-1 12H7L6 8Z"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
            <path d="M9 8V6a3 3 0 0 1 6 0v2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          </svg>
          Магазин (демо)
        </NavLink>
        <Link href="/contact" className="nav-contact">
          Обсудить проект ↗
        </Link>
        {status === "authenticated" && session.user ? (
          <AccountMenu user={session.user} />
        ) : status === "unauthenticated" ? (
          <Link href="/login" className="nav-login">
            Войти
            <svg
              className="nav-login-squiggle"
              viewBox="0 0 90 16"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path d="M2 9c8-8 14 6 22-1s14-6 22 1 14 6 22-1 14 6 20-1" />
            </svg>
          </Link>
        ) : null}
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <span className="brand" translate="no">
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
              <Link href="/demo">Демонстрация</Link>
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
              <Link href="/ai-lab" translate="no">
                AI Lab
              </Link>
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
            <li>
              <Link href="/shop">Магазин (демо)</Link>
            </li>
          </ul>
        </div>
        <div>
          <h4>Проекты</h4>
          <ul>
            <li><Link href="/projects">Все проекты и загрузки</Link></li>
            <li><Link href="/programs">Программы и релизы</Link></li>
            {portfolioProjects.slice(0, 6).map(({ slug, name }) => (
              <li key={slug}><Link href={"/projects#" + slug}>{name}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Контакты</h4>
          <ul>
            <li>
              <Link href="/contact">Как связаться</Link>
            </li>
            <li>
              <Link href="/order">Заказать разработку</Link>
            </li>
            <li>
              <Link href="/estimate">Рассчитать стоимость</Link>
            </li>
            {profile.email && (
              <li>
                <a href={"mailto:" + profile.email}>{profile.email}</a>
              </li>
            )}
            {profile.phone && (
              <li>
                <a href={"tel:" + profile.phone.replace(/\s+/g, "")}>{profile.phone}</a>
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
