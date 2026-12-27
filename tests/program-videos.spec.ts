import { test, expect } from "@playwright/test";
import manifest from "../public/video/manifest.json";
import { getPortfolioProjects } from "../src/content/portfolio";
import { programVideoTexts } from "../src/content/program-videos";

// The short videos of the programs on /projects, /programs and a program's page.
// Playback itself is not tested: Playwright's Chromium has no H.264. The length
// is read from the file's own header instead.
const LOCALES = ["ru", "uk", "en"] as const;
const prefix = { ru: "", uk: "/uk", en: "/en" };
const slugs = getPortfolioProjects("ru").map((p) => p.slug);
type Entry = { seconds: number; width: number; height: number; steps: { id: string; at: number }[] };
const videos = manifest as Record<string, Entry>;

test("every project has a video of 30–90 seconds, and its texts match the recording", () => {
  expect(Object.keys(videos).sort()).toEqual([...slugs].sort());
  for (const slug of slugs) {
    const { seconds, steps } = videos[slug];
    expect(seconds, slug).toBeGreaterThanOrEqual(30);
    expect(seconds, slug).toBeLessThanOrEqual(90);
    expect(steps.map((s) => s.id), slug).toEqual(programVideoTexts[slug].steps.map((s) => s.id));
    for (const step of programVideoTexts[slug].steps) for (const locale of LOCALES) expect(step[locale], `${slug} ${step.id} ${locale}`).not.toBe("");
  }
});

test("the video files, posters and subtitles are there and can start streaming", async ({ request }) => {
  for (const slug of slugs) {
    const mp4 = await request.get(`/video/${slug}.mp4`);
    expect(mp4.headers()["content-type"]).toContain("video/mp4");
    const body = await mp4.body();
    expect(body.subarray(4, 8).toString("latin1"), slug).toBe("ftyp");
    const mvhd = body.indexOf("mvhd");
    expect(mvhd, `${slug}: the index comes before the pictures`).toBeLessThan(body.indexOf("mdat"));
    // version 0 header: time scale and duration are 16 and 20 bytes in
    const seconds = body.readUInt32BE(mvhd + 20) / body.readUInt32BE(mvhd + 16);
    expect(Math.abs(seconds - videos[slug].seconds), `${slug}: ${seconds}s in the file`).toBeLessThan(0.2);
    expect((await request.get(`/video/${slug}.webp`)).headers()["content-type"]).toContain("image/webp");
    for (const locale of LOCALES) {
      const vtt = await request.get(`/video/${slug}.${locale}.vtt`);
      expect(vtt.headers()["content-type"], slug).toContain("text/vtt");
      const text = await vtt.text();
      expect(text.startsWith("WEBVTT")).toBe(true);
      for (const step of programVideoTexts[slug].steps) expect(text, `${slug}.${locale}`).toContain(step[locale]);
    }
  }
});

for (const locale of LOCALES) {
  test(`/projects (${locale}): posters only, the video comes with a press and has subtitles in the page's language`, async ({ page }) => {
    const media: string[] = [];
    page.on("request", (r) => /\/video\/.*\.(mp4|webm|vtt)/.test(r.url()) && media.push(r.url()));
    await page.goto(`${prefix[locale]}/projects`);
    const players = page.locator(".program-video");
    await expect(players).toHaveCount(slugs.length);
    await expect(page.locator(".program-video video")).toHaveCount(0);
    expect(media, "nothing is downloaded before play").toEqual([]);

    const player = page.locator('[data-video="pulsedesk"]');
    const play = player.getByRole("button");
    await play.focus();
    await page.keyboard.press("Enter");
    const video = player.locator("video");
    await expect(video).toBeFocused();
    await expect(video).toHaveAttribute("controls", "");
    await expect(video.locator("track")).toHaveCount(3);
    await expect(video.locator("track[default]")).toHaveAttribute("srclang", locale);
    await expect(page.locator(".program-video video"), "only the pressed one").toHaveCount(1);
    await expect(player.locator(".program-video-note")).not.toBeEmpty();

    await player.locator("summary").click();
    await expect(player.locator("li").first()).toContainText(programVideoTexts.pulsedesk.steps[0][locale]);
  });
}

test("/programs and a program's own page show the same videos", async ({ page }) => {
  await page.goto("/programs");
  const cards = page.locator(".program-card");
  test.skip((await cards.count()) === 0, "GitHub catalog is unavailable");
  await expect(page.locator(".program-card .program-video")).toHaveCount(await cards.count());
  await page.goto("/en/programs/RingShift_android");
  await expect(page.locator('[data-video="ringshift"]').getByRole("button")).toBeVisible();
});

test("the bot's repository is recognised under its new and its former name", async () => {
  const { projectForRepo } = await import("../src/content/portfolio");
  for (const name of ["Spark-for-ideas-Bot", "AI_BOT"]) expect(projectForRepo(name)?.slug).toBe("ai-bot");
});
