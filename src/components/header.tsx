import Link from "next/link";
import { profile } from "@/content/profile";
export function Header() {
  return (
    <header className="header">
      <Link href="/" className="brand" aria-label="Главная">
        {profile.name}
        <span> / </span>ПОРТФОЛИО
      </Link>
      <nav aria-label="Основная навигация">
        <Link href="/#projects">Работы</Link>
        <Link href="/#services">Услуги</Link>
        <Link href="/resume">Резюме</Link>
        <Link href="/#contact" className="nav-contact">
          Обсудить проект ↗
        </Link>
      </nav>
    </header>
  );
}
export function Footer() {
  return (
    <footer className="footer">
      <span>{profile.name} · Веб-разработчик</span>
      <span>Продумано. Сделано. Проверено.</span>
      <Link href="/resume">Резюме ↗</Link>
    </footer>
  );
}
