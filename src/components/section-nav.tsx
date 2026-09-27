"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { sitePages } from "@/content/site-map";

// Sub-navigation shown at the top of every page in the "skills & practice"
// cluster, so visitors don't have to scroll to the footer to see what else
// is here. The list comes from src/content/site-map.ts (section "practice").
const sections = sitePages
  .filter((p) => p.section === "practice")
  .map((p) => ({ label: p.title, href: p.href }));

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
