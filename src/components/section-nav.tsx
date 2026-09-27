"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

// Sub-navigation shown at the top of every page in the "skills & practice"
// cluster, so visitors don't have to scroll to the footer to see what else
// is here. Order matches the footer/command-palette listing.
const sections = [
  { label: "Навыки", href: "/skills" },
  { label: "Автоматизация и AI", href: "/automation" },
  { label: "Карта стека", href: "/stack" },
  { label: "Инструменты", href: "/tools" },
  { label: "Опыт", href: "/experience" },
  { label: "AI Lab", href: "/ai-lab" },
  { label: "Песочница", href: "/playground" },
  { label: "Код", href: "/code" },
  { label: "Сейчас", href: "/now" },
];

export default function SectionNav() {
  const pathname = usePathname();
  return (
    <nav className="section-tabs no-print" aria-label="Разделы «Навыки и практика»">
      {sections.map((s) => {
        const active = pathname === s.href;
        return (
          <Link
            key={s.href}
            href={s.href}
            className="section-tab"
            aria-current={active ? "page" : undefined}
          >
            {s.label}
          </Link>
        );
      })}
    </nav>
  );
}
