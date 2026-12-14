"use client";
import Link, { useLocale } from "@/components/locale-link";
import { usePathname } from "next/navigation";
import { siteSections, sitePagesByLocale } from "@/content/site-map";
import { splitLocale } from "@/i18n/config";

// Sub-navigation shown at the top of every page in the "skills & practice"
// cluster, so visitors don't have to scroll to the footer to see what else
// is here. The list comes from src/content/site-map.ts (section "practice").
export default function SectionNav() {
  const locale = useLocale();
  const path = splitLocale(usePathname()).path;
  const sections = sitePagesByLocale[locale].filter((p) => p.section === "practice");
  return (
    <nav className="section-tabs no-print" aria-label={siteSections[locale].practice}>
      {sections.map((s) => (
        <Link
          key={s.href}
          href={s.href}
          className="section-tab"
          aria-current={path === s.href ? "page" : undefined}
        >
          {s.title}
        </Link>
      ))}
    </nav>
  );
}
