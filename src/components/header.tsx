"use client";
import { useEffect, useRef, useState } from "react";
import Link, { useLocale } from "@/components/locale-link";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import { profile, profileText } from "@/content/profile";
import { getPortfolioProjects } from "@/content/portfolio";
import { ui } from "@/content/i18n/ui";
import { AccountMenu } from "@/components/account-menu";
import { localeLabels, localeNames, splitLocale, switcherLocales } from "@/i18n/config";

/** The current address without the language prefix: "/uk/about" → "/about". */
function useBarePath() {
  return splitLocale(usePathname()).path;
}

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
  const path = useBarePath();
  const active = path === href || path.startsWith(href + "/");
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

/**
 * "Язык: UA · RU · ENG". Each button keeps the visitor on the same page in
 * the other language. Plain links (not a <select>): they work without
 * JavaScript, are reachable with Tab, and the current one is marked with
 * aria-current like the rest of the navigation.
 */
function LanguageSwitcher() {
  const locale = useLocale();
  const path = useBarePath();
  const t = ui[locale].header;
  return (
    <div className="lang-switch" role="group" aria-label={t.languageNav}>
      <span className="lang-switch-label" aria-hidden="true">
        {t.language}:
      </span>
      {switcherLocales.map((code) => (
        <Link
          key={code}
          href={path}
          locale={code}
          hrefLang={code}
          lang={code}
          className="lang-switch-option"
          aria-label={localeNames[code]}
          aria-current={code === locale ? "true" : undefined}
          translate="no"
        >
          {localeLabels[code]}
        </Link>
      ))}
    </div>
  );
}

export function Header() {
  const locale = useLocale();
  const path = useBarePath();
  const t = ui[locale];
  const [scrolled, setScrolled] = useState(false);
  const { data: session, status } = useSession();
  const headerRef = useRef<HTMLElement>(null);

  // The sticky header is ~100px tall on a laptop and ~210px on a phone (the
  // toolbar, the name and two rows of menu). Anchored sections read its real
  // height from --header-h, so /order#estimate or /skills#tools never land
  // underneath it.
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const root = document.documentElement;
    const update = () => root.style.setProperty("--header-h", Math.ceil(header.getBoundingClientRect().height) + "px");
    update();
    const observer = new ResizeObserver(update);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header ref={headerRef} className={"header" + (scrolled ? " is-scrolled" : "")}>
      {/* translate="no" on the wordmark: the site has its own languages now,
          and a browser translator would otherwise rewrite the owner's name
          letter by letter (see docs/progress.md, the "decode" incident). */}
      <Link
        href="/"
        className="brand"
        translate="no"
        aria-label={t.owner.name + " — " + t.header.home}
        aria-current={path === "/" ? "page" : undefined}
      >
        <span className="brand-name">{t.owner.name}</span>
        <span className="brand-sep" aria-hidden="true">
          —
        </span>
        <span className="brand-role">{t.owner.role}</span>
      </Link>
      <nav aria-label={t.header.nav}>
        {/* The programs catalog is the header's one filled button and the
            first thing in the menu. */}
        <NavLink href="/programs" className="nav-programs">
          <svg viewBox="0 0 24 24" width="17" height="17" fill="none" aria-hidden="true">
            <path d="M12 4v10m0 0-4-4m4 4 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M5 15.5v2A2.5 2.5 0 0 0 7.5 20h9a2.5 2.5 0 0 0 2.5-2.5v-2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          {t.header.programs}
        </NavLink>
        <NavLink href="/projects">{t.header.projects}</NavLink>
        <NavLink href="/about">{t.header.about}</NavLink>
        <NavLink href="/skills">{t.header.skills}</NavLink>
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
          {t.header.resume}
        </NavLink>
        <NavLink href="/order" className="nav-contact">
          {t.header.order} ↗
        </NavLink>
      </nav>
      {/* Top right, above the menu: the account and the language. Kept out of
          <nav> on purpose: they are not pages of the site, and a fixed spot of
          their own means the menu row never wraps because of them. */}
      <div className="header-tools">
        {status === "authenticated" && session.user ? (
          <AccountMenu user={session.user} />
        ) : status === "unauthenticated" ? (
          <Link href="/login" className="nav-login">
            {t.header.login}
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
        <LanguageSwitcher />
      </div>
    </header>
  );
}

export function Footer() {
  const locale = useLocale();
  const t = ui[locale];
  const f = t.footer;
  const projects = getPortfolioProjects(locale);
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <span className="brand" translate="no">
            <span className="brand-name">{t.owner.name}</span>
            <span className="brand-sep" aria-hidden="true">
              —
            </span>
            <span className="brand-role">{t.owner.role}</span>
          </span>
          <p>{profileText[locale].title}</p>
        </div>
        <div>
          <h4>{f.portfolio}</h4>
          <ul>
            <li><Link href="/">{f.home}</Link></li>
            <li><Link href="/programs">{f.programs}</Link></li>
            <li><Link href="/projects">{f.projects}</Link></li>
            <li><Link href="/about">{f.about}</Link></li>
            <li><Link href="/services">{f.services}</Link></li>
            <li><Link href="/process">{f.process}</Link></li>
            <li><Link href="/demo">{f.demo}</Link></li>
            <li><Link href="/resume">{f.resume}</Link></li>
          </ul>
        </div>
        <div>
          <h4>{f.practice}</h4>
          <ul>
            <li><Link href="/skills">{f.skills}</Link></li>
            <li><Link href="/automation">{f.automation}</Link></li>
            <li>
              <Link href="/ai-lab" translate="no">
                AI Lab
              </Link>
            </li>
            <li><Link href="/playground">{f.playground}</Link></li>
            <li><Link href="/code">{f.code}</Link></li>
            <li><Link href="/shop">{f.shop}</Link></li>
          </ul>
        </div>
        <div>
          <h4>{f.projectsColumn}</h4>
          <ul>
            {projects.slice(0, 7).map(({ slug, name }) => (
              <li key={slug}><Link href={"/projects#" + slug}>{name}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4>{f.contacts}</h4>
          <ul>
            <li><Link href="/order">{f.order}</Link></li>
            <li><Link href="/order#estimate">{f.estimate}</Link></li>
            <li><Link href="/order#contacts">{f.direct}</Link></li>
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
            <li><Link href="/privacy">{f.privacy}</Link></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <span translate="no">
          {t.owner.name} · {t.owner.title}
        </span>
        <span>{f.motto}</span>
        <Link href="/resume">{f.resumeLink}</Link>
      </div>
    </footer>
  );
}
