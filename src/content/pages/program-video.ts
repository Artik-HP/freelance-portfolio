import type { Locale } from "@/i18n/config";

// Interface texts of the program videos; what each video shows is in
// src/content/program-videos.ts.
export const programVideoCopy = {
  ru: {
    play: (name: string, seconds: number) => `Смотреть видео: ${name}, ${seconds} с`,
    label: (name: string) => `Видео о программе ${name}, без звука, с субтитрами`,
    badge: "Видео",
    seconds: (n: number) => `${n} с`,
    silent: "без звука, с субтитрами",
    disclosure: "Запись настоящей программы на тестовых данных. Интерфейс на русском.",
    shows: "Что показано",
    unsupported: "Браузер не воспроизводит видео. Содержание — в списке «Что показано».",
  },
  uk: {
    play: (name: string, seconds: number) => `Дивитися відео: ${name}, ${seconds} с`,
    label: (name: string) => `Відео про програму ${name}, без звуку, із субтитрами`,
    badge: "Відео",
    seconds: (n: number) => `${n} с`,
    silent: "без звуку, із субтитрами",
    disclosure: "Запис справжньої програми на тестових даних. Інтерфейс російською.",
    shows: "Що показано",
    unsupported: "Браузер не відтворює відео. Зміст — у списку «Що показано».",
  },
  en: {
    play: (name: string, seconds: number) => `Watch the video: ${name}, ${seconds} s`,
    label: (name: string) => `Video about ${name}, no sound, with subtitles`,
    badge: "Video",
    seconds: (n: number) => `${n} s`,
    silent: "no sound, with subtitles",
    disclosure: "A recording of the real program on test data. The interface is in Russian.",
    shows: "What is shown",
    unsupported: "Your browser cannot play the video. Its content is in the “What is shown” list.",
  },
} satisfies Record<Locale, unknown>;
