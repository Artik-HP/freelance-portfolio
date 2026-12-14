import type { Locale } from "@/i18n/config";

// The GitHub catalog is built once on the server (and cached) with Russian
// labels for release files ("Windows — установщик"). Rather than rebuilding
// it per language, the pages translate those fixed labels when they render
// them. Unknown text (a release title, a changelog) passes through unchanged:
// it is the author's own text from GitHub.

const exact: Record<string, { uk: string; en: string }> = {
  "Служебный файл автообновления": { uk: "Службовий файл автооновлення", en: "Auto-update service file" },
  "Контрольные суммы": { uk: "Контрольні суми", en: "Checksums" },
  "Для проверки, что файл скачался без повреждений.": {
    uk: "Щоб перевірити, що файл завантажився без пошкоджень.",
    en: "To check that the file downloaded without damage.",
  },
  "Цифровая подпись": { uk: "Цифровий підпис", en: "Digital signature" },
  "Иконка программы": { uk: "Іконка програми", en: "Program icon" },
  "Windows — установщик MSI": { uk: "Windows — інсталятор MSI", en: "Windows — MSI installer" },
  "Windows — пакет MSIX": { uk: "Windows — пакет MSIX", en: "Windows — MSIX package" },
  "Windows — портативная версия": { uk: "Windows — портативна версія", en: "Windows — portable version" },
  "Windows — установщик": { uk: "Windows — інсталятор", en: "Windows — installer" },
  "Windows — программа (.exe)": { uk: "Windows — програма (.exe)", en: "Windows — program (.exe)" },
  "Android — APK": { uk: "Android — APK", en: "Android — APK" },
  "Отладочная (debug) сборка.": { uk: "Налагоджувальна (debug) збірка.", en: "Debug build." },
  "Android App Bundle (AAB)": { uk: "Android App Bundle (AAB)", en: "Android App Bundle (AAB)" },
  "Пакет для публикации в Google Play — на телефон напрямую не устанавливается. Для установки нужен APK.": {
    uk: "Пакет для публікації в Google Play — на телефон напряму не встановлюється. Для встановлення потрібен APK.",
    en: "A package for publishing on Google Play — it cannot be installed on a phone directly. You need the APK to install.",
  },
  "macOS — образ диска (.dmg)": { uk: "macOS — образ диска (.dmg)", en: "macOS — disk image (.dmg)" },
  "macOS — установщик (.pkg)": { uk: "macOS — інсталятор (.pkg)", en: "macOS — installer (.pkg)" },
  "Linux — пакет .deb (Debian, Ubuntu)": { uk: "Linux — пакет .deb (Debian, Ubuntu)", en: "Linux — .deb package (Debian, Ubuntu)" },
  "Linux — пакет .rpm (Fedora, openSUSE)": { uk: "Linux — пакет .rpm (Fedora, openSUSE)", en: "Linux — .rpm package (Fedora, openSUSE)" },
  "Linux — AppImage": { uk: "Linux — AppImage", en: "Linux — AppImage" },
  "Файл": { uk: "Файл", en: "File" },
  "x86 (32-бит)": { uk: "x86 (32-біт)", en: "x86 (32-bit)" },
};

const patterns: [RegExp, { uk: string; en: string }][] = [
  [/^macOS — приложение в архиве \((\.[^)]+)\)$/, { uk: "macOS — застосунок в архіві ($1)", en: "macOS — app in an archive ($1)" }],
  [/^(\S+) — портативная версия \((\.[^)]+)\)$/, { uk: "$1 — портативна версія ($2)", en: "$1 — portable version ($2)" }],
  [/^(\S+) — архив \((\.[^)]+)\)$/, { uk: "$1 — архів ($2)", en: "$1 — archive ($2)" }],
  [/^Архив \((\.[^)]+)\)$/, { uk: "Архів ($1)", en: "Archive ($1)" }],
];

/** Translates a catalog label built in Russian by src/lib/github/assets.ts. */
export function catalogText(text: string, locale: Locale): string;
export function catalogText(text: string | null, locale: Locale): string | null;
export function catalogText(text: string | null, locale: Locale): string | null {
  if (text === null || locale === "ru") return text;
  const hit = exact[text];
  if (hit) return hit[locale];
  for (const [re, out] of patterns) {
    if (re.test(text)) return text.replace(re, out[locale]);
  }
  return text;
}
