import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { createHmac } from "node:crypto";
import { test, expect } from "@playwright/test";
import { renderToStaticMarkup } from "react-dom/server";
import { classifyFileName, defaultAsset, detectArch, detectChannel, otherPlatformBuilds, pickRecommended } from "@/lib/github/assets";
import { fetchCatalogFromGitHub } from "@/lib/github/catalog";
import { Markdown } from "@/lib/github/markdown";
import { verifySignature } from "@/lib/github/webhook";
import { githubOwner } from "@/content/github-catalog";

// Logic of the GitHub programs catalog, without a browser: file
// classification, release channels, safe Markdown, webhook signatures, and a
// full sync against a local GitHub stand-in (pagination, ETag/304, drafts,
// forks and private repositories). The stand-in's repositories are test data.

test.describe("release file classification", () => {
  test("installers, portable builds and packages are told apart", () => {
    expect(classifyFileName("Perestanovshchik-Setup-1.4.0.exe")).toMatchObject({ kind: "installer", platform: "windows", isProgram: true });
    expect(classifyFileName("Perestanovshchik-Portable-1.4.0.exe")).toMatchObject({ kind: "portable", platform: "windows" });
    expect(classifyFileName("PromptForge-AI-Windows-v1.7.1.msi")).toMatchObject({ kind: "msi", platform: "windows" });
    expect(classifyFileName("PromptForge-AI-Windows-v1.7.1.zip")).toMatchObject({ kind: "archive", platform: "windows", isProgram: true });
    expect(classifyFileName("PromptForge-AI-v1.7.1.apk")).toMatchObject({ kind: "apk", platform: "android" });
    expect(classifyFileName("app-release.aab")).toMatchObject({ kind: "aab", platform: "android", isProgram: false });
    expect(classifyFileName("App-1.0.dmg")).toMatchObject({ kind: "dmg", platform: "macos" });
    expect(classifyFileName("app_1.0_amd64.deb")).toMatchObject({ kind: "deb", platform: "linux" });
    expect(classifyFileName("app-1.0.x86_64.rpm")).toMatchObject({ kind: "rpm", platform: "linux" });
    expect(classifyFileName("App-1.0.AppImage")).toMatchObject({ kind: "appimage", platform: "linux" });
    expect(classifyFileName("tool-linux.tar.gz")).toMatchObject({ kind: "archive", platform: "linux" });
    expect(classifyFileName("docs.7z")).toMatchObject({ kind: "archive", platform: null });
  });

  test("service files are never offered as the program", () => {
    for (const name of ["SHA256SUMS-1.4.0.txt", "app.exe.sha256", "latest.yml", "latest-mac.yml", "App-Setup-1.0.exe.blockmap", "app.sig"]) {
      expect(classifyFileName(name).isProgram, name).toBe(false);
    }
    expect(classifyFileName("icon.png").kind).toBe("icon");
  });

  test("the AAB note says it is not installable", () => {
    expect(classifyFileName("app.aab").note).toMatch(/не устанавливается/);
  });

  test("CPU architecture is read from file names", () => {
    expect(detectArch("app-x64.exe")).toBe("x64");
    expect(detectArch("app_1.0_amd64.deb")).toBe("x64");
    expect(detectArch("app-1.0.x86_64.rpm")).toBe("x64");
    expect(detectArch("app-win32-ia32.zip")).toBe("x86");
    expect(detectArch("app-arm64-v8a.apk")).toBe("arm64");
    expect(detectArch("app-aarch64.AppImage")).toBe("arm64");
    expect(detectArch("app-armeabi-v7a.apk")).toBe("arm");
    expect(detectArch("app-universal.dmg")).toBe("universal");
    expect(detectArch("Perestanovshchik-Setup-1.4.0.exe")).toBeNull();
    expect(detectArch("firmware-winner.zip")).toBeNull();
  });

  test("release channels come from the tag, the title and the pre-release flag", () => {
    expect(detectChannel("v1.0.0", "Version 1.0", false)).toBe("stable");
    expect(detectChannel("v2.0.0-beta.1", "", true)).toBe("beta");
    expect(detectChannel("v2.0.0", "2.0 Beta", false)).toBe("beta");
    expect(detectChannel("v3.0.0-alpha", "", true)).toBe("alpha");
    expect(detectChannel("v3.0.0-rc.2", "", true)).toBe("rc");
    expect(detectChannel("v3.0.0-rc2", "", true)).toBe("rc");
    expect(detectChannel("v4.0.0-next", "", true)).toBe("prerelease");
    expect(detectChannel("v1.2.0", "RingShift 1.2.0", false)).toBe("stable");
  });

  test("the recommended build matches the visitor's system", () => {
    const asset = (name: string, id: number) => ({
      id,
      name,
      size: 1,
      downloadCount: 0,
      url: `https://github.com/o/r/releases/download/v1/${name}`,
      updatedAt: "2026-01-01T00:00:00Z",
      arch: detectArch(name),
      ...classifyFileName(name),
    });
    const assets = [
      asset("App-Portable-1.0.exe", 1),
      asset("App-Setup-1.0.exe", 2),
      asset("App-1.0.apk", 3),
      asset("app.aab", 4),
      asset("SHA256SUMS.txt", 5),
    ];
    expect(pickRecommended(assets, { os: "android", arch: null })?.name).toBe("App-1.0.apk");
    expect(pickRecommended(assets, { os: "windows", arch: "x64" })?.name).toBe("App-Setup-1.0.exe");
    const linux = [asset("app_1.0_amd64.deb", 6), asset("App-1.0-arm64.AppImage", 7), asset("App-1.0-x86_64.AppImage", 8)];
    expect(pickRecommended(linux, { os: "linux", arch: "x64" })?.name).toBe("App-1.0-x86_64.AppImage");
    expect(pickRecommended(linux, { os: "linux", arch: "arm64" })?.name).toBe("App-1.0-arm64.AppImage");
    expect(pickRecommended(assets, { os: "macos", arch: null })).toBeNull();
    expect(pickRecommended(assets, { os: "ios", arch: null })).toBeNull();
    expect(defaultAsset(assets)?.platform).toBe("windows");
    expect(defaultAsset([assets[3], assets[4]])).toBeNull();
  });

  test("a build for another platform gets its own button", () => {
    const asset = (name: string, id: number) => ({
      id,
      name,
      size: 1,
      downloadCount: 0,
      url: `https://github.com/o/r/releases/download/v1/${name}`,
      updatedAt: "2026-01-01T00:00:00Z",
      arch: detectArch(name),
      ...classifyFileName(name),
    });
    // The files of PromptForge AI 1.7.1.
    const assets = [
      asset("PromptForge-AI-v1.7.1.apk", 1),
      asset("PromptForge-AI-Windows-v1.7.1.msi", 2),
      asset("PromptForge-AI-Windows-v1.7.1.zip", 3),
    ];
    const windows = defaultAsset(assets);
    expect(windows?.name).toBe("PromptForge-AI-Windows-v1.7.1.msi");
    expect(otherPlatformBuilds(assets, windows).map((a) => a.name)).toEqual(["PromptForge-AI-v1.7.1.apk"]);
    // On a phone the APK is the main button and the installer the second one.
    const android = pickRecommended(assets, { os: "android", arch: null });
    expect(otherPlatformBuilds(assets, android).map((a) => a.name)).toEqual(["PromptForge-AI-Windows-v1.7.1.msi"]);
    // A program for one platform keeps a single button.
    expect(otherPlatformBuilds(assets.slice(1), windows)).toEqual([]);
  });
});

test.describe("changelog Markdown", () => {
  test("renders structure and keeps raw HTML as text", () => {
    const html = renderToStaticMarkup(
      Markdown({
        source: [
          "# Title",
          "<script>alert(1)</script>",
          "<img src=x onerror=alert(1)>",
          "- **bold** and `code`",
          "- [safe](https://example.com) [bad](javascript:alert(1))",
          "Bare https://github.com/Artik-HP link.",
        ].join("\n"),
      }),
    );
    expect(html).toContain("<h4>Title</h4>");
    expect(html).toContain("<strong>bold</strong>");
    expect(html).toContain("<code>code</code>");
    expect(html).toContain('href="https://example.com/"');
    expect(html).not.toContain("<script");
    expect(html).not.toContain("<img");
    expect(html).not.toContain("javascript:");
    expect(html).toContain("&lt;script&gt;");
    expect(html).toContain('href="https://github.com/Artik-HP"');
  });
});

test.describe("webhook signature", () => {
  test("accepts GitHub's HMAC and rejects anything else", () => {
    const body = JSON.stringify({ action: "published" });
    const good = "sha256=" + createHmac("sha256", "s3cret").update(body).digest("hex");
    expect(verifySignature("s3cret", body, good)).toBe(true);
    expect(verifySignature("other", body, good)).toBe(false);
    expect(verifySignature("s3cret", body + " ", good)).toBe(false);
    expect(verifySignature("s3cret", body, null)).toBe(false);
    expect(verifySignature("s3cret", body, "sha1=abc")).toBe(false);
  });
});

// ---------------------------------------------------------------------------
// Full sync against a local GitHub stand-in.

const repo = (name: string, extra: Record<string, unknown> = {}) => ({
  name,
  full_name: `${githubOwner}/${name}`,
  description: `Test repository ${name}`,
  html_url: `https://github.com/${githubOwner}/${name}`,
  homepage: null,
  language: "TypeScript",
  topics: [],
  stargazers_count: 2,
  license: null,
  created_at: "2026-01-01T00:00:00Z",
  updated_at: "2026-02-01T00:00:00Z",
  pushed_at: "2026-02-02T00:00:00Z",
  archived: false,
  fork: false,
  private: false,
  visibility: "public",
  default_branch: "main",
  ...extra,
});

const release = (id: number, tag: string, extra: Record<string, unknown> = {}) => ({
  id,
  tag_name: tag,
  name: tag,
  draft: false,
  prerelease: false,
  published_at: `2026-0${id}-01T00:00:00Z`,
  created_at: `2026-0${id}-01T00:00:00Z`,
  html_url: `https://github.com/${githubOwner}/alpha-app/releases/tag/${tag}`,
  body: `## ${tag}\n- change`,
  assets: [
    {
      id: id * 10,
      name: `Alpha-Setup-${tag}.exe`,
      size: 2048,
      download_count: id,
      browser_download_url: `https://github.com/${githubOwner}/alpha-app/releases/download/${tag}/Alpha-Setup-${tag}.exe`,
      updated_at: "2026-01-01T00:00:00Z",
      state: "uploaded",
    },
  ],
  ...extra,
});

const REPOS = [
  repo("alpha-app"),
  repo("no-releases", { pushed_at: "2026-03-01T00:00:00Z" }),
  repo("someone-elses", { fork: true }),
  repo("secret", { private: true, visibility: "private" }),
  repo("old-tool", { archived: true }),
];

function startGitHubStandIn(): Promise<{ server: Server; base: string; hits: string[] }> {
  const hits: string[] = [];
  const server = createServer((req, res) => {
    const url = new URL(req.url ?? "/", "http://localhost");
    const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
    hits.push(`${req.headers["if-none-match"] ? "COND " : ""}${url.pathname}${url.search}`);
    res.setHeader("x-ratelimit-remaining", "4000");
    res.setHeader("x-ratelimit-limit", "5000");

    if (url.pathname === `/users/${githubOwner}/repos`) {
      // Two repositories a page, to prove the client follows rel="next".
      const page = Number(url.searchParams.get("page") ?? "1");
      const slice = REPOS.slice((page - 1) * 2, page * 2);
      const etag = `"repos-${page}"`;
      if (req.headers["if-none-match"] === etag) {
        res.statusCode = 304;
        return res.end();
      }
      if (page * 2 < REPOS.length) {
        const next = new URL(url);
        next.searchParams.set("page", String(page + 1));
        res.setHeader("link", `<${base}${next.pathname}${next.search}>; rel="next"`);
      }
      res.setHeader("etag", etag);
      res.setHeader("content-type", "application/json");
      return res.end(JSON.stringify(slice));
    }
    const m = url.pathname.match(new RegExp(`^/repos/${githubOwner}/([^/]+)/releases$`));
    if (m) {
      const releases =
        m[1] === "alpha-app"
          ? [
              release(1, "v1.0.0"),
              release(2, "v1.1.0"),
              release(3, "v2.0.0-beta.1", { prerelease: true }),
              release(4, "v9.9.9", { draft: true }),
            ]
          : m[1] === "old-tool"
            ? [release(1, "v0.1.0")]
            : [];
      res.setHeader("content-type", "application/json");
      return res.end(JSON.stringify(releases));
    }
    res.statusCode = 404;
    res.end("{}");
  });
  return new Promise((resolve) =>
    server.listen(0, "127.0.0.1", () =>
      resolve({ server, base: `http://127.0.0.1:${(server.address() as AddressInfo).port}`, hits }),
    ),
  );
}

test.describe("sync with the GitHub API", () => {
  test.describe.configure({ mode: "serial" });
  let standIn: Awaited<ReturnType<typeof startGitHubStandIn>>;
  test.beforeAll(async () => {
    standIn = await startGitHubStandIn();
    process.env.GITHUB_API_BASE = standIn.base;
  });
  test.afterAll(async () => {
    delete process.env.GITHUB_API_BASE;
    await new Promise<void>((resolve) => standIn.server.close(() => resolve()));
  });

  test("reads every page, drops forks, private repositories and drafts", async () => {
    const catalog = await fetchCatalogFromGitHub();
    const names = catalog.repos.map((r) => r.name);
    expect(names.sort()).toEqual(["alpha-app", "no-releases", "old-tool"]);
    expect(standIn.hits.filter((h) => h.includes("/repos?")).length).toBe(3);

    const alpha = catalog.repos.find((r) => r.name === "alpha-app")!;
    expect(alpha.releases.map((r) => r.tag)).toEqual(["v2.0.0-beta.1", "v1.1.0", "v1.0.0"]);
    expect(alpha.current?.tag).toBe("v1.1.0");
    expect(alpha.current?.isLatest).toBe(true);
    expect(alpha.releases[0].channel).toBe("beta");
    expect(alpha.status).toBe("stable");
    expect(alpha.platforms).toEqual(["windows"]);
    expect(alpha.totalDownloads).toBe(1 + 2 + 3);
    expect(alpha.current?.assets[0].url).toMatch(/\/releases\/download\/v1\.1\.0\/Alpha-Setup-v1\.1\.0\.exe$/);
    expect(alpha.current?.sourceZipUrl).toBe(`https://github.com/${githubOwner}/alpha-app/archive/refs/tags/v1.1.0.zip`);

    expect(catalog.repos.find((r) => r.name === "no-releases")?.status).toBe("no-releases");
    expect(catalog.repos.find((r) => r.name === "old-tool")?.status).toBe("archived");
    expect(catalog.stats).toEqual({ repositories: 3, withReleases: 2, releases: 4, downloads: 7, stars: 6 });
  });

  test("asks again conditionally and reuses unchanged answers", async () => {
    standIn.hits.length = 0;
    const catalog = await fetchCatalogFromGitHub();
    expect(catalog.repos).toHaveLength(3);
    expect(standIn.hits.filter((h) => h.startsWith("COND ") && h.includes("/repos?")).length).toBe(3);
  });
});

// ---------------------------------------------------------------------------
// The built pages. Data-agnostic: the catalog is whatever GitHub returned at
// build time (or the "temporarily unavailable" state when it was offline).

test.describe("/programs page", () => {
  test("shows cards with direct GitHub download links, or an honest outage notice", async ({ page }) => {
    await page.goto("/programs");
    await expect(page.getByRole("heading", { level: 1, name: "Мои программы" })).toBeVisible();
    const cards = page.locator(".program-card");
    if ((await cards.count()) === 0) {
      await expect(page.getByRole("heading", { name: "Каталог временно недоступен" })).toBeVisible();
      return;
    }
    await expect(page.getByText(/Данные GitHub синхронизированы/).first()).toBeVisible();
    for (const href of await page.locator(".download-primary").evaluateAll((els) => els.map((a) => a.getAttribute("href")))) {
      expect(href).toMatch(/^https:\/\/github\.com\/[^/]+\/[^/]+\/releases\/download\/[^/]+\/[^/]+$/);
    }
    // Every card offers its source code; cards without releases say so.
    const total = await cards.count();
    await expect(page.getByRole("link", { name: /Исходный код/ })).toHaveCount(total);
    await page.getByRole("combobox", { name: /^Релизы/ }).selectOption("without");
    for (const card of await page.locator(".program-card").all()) {
      await expect(card.getByText("Релизы пока отсутствуют").first()).toBeVisible();
    }
    await page.getByRole("searchbox", { name: /^Поиск$/ }).fill("zzzz-no-such-program");
    await expect(page.getByText("По этим условиям ничего не найдено.")).toBeVisible();
    await page.getByRole("button", { name: "Показать все проекты" }).click();
    await expect(page.locator(".program-card")).toHaveCount(total);
  });

  test("a project page lists its release history", async ({ page }) => {
    await page.goto("/programs");
    const versions = page.getByRole("link", { name: /^Все версии/ }).first();
    test.skip((await versions.count()) === 0, "No published releases in the catalog");
    await versions.click();
    await expect(page.getByRole("heading", { name: "История версий" })).toBeVisible();
    await expect(page.locator(".release-entry").first().locator(".release-badge")).toBeVisible();
  });

  test("the header leads with a highlighted catalog button", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    const first = page.locator(".header nav > *").first();
    await expect(first).toHaveText("Мои программы");
    await expect(first).toHaveAttribute("href", "/programs");
    await expect(first).toHaveClass(/nav-programs/);
    await page.goto("/programs");
    await expect(page.locator(".header .nav-programs")).toHaveAttribute("aria-current", "page");
  });

  test("an unknown repository is a 404", async ({ page }) => {
    const res = await page.goto("/programs/definitely-not-a-repo-name-42");
    expect(res?.status()).toBe(404);
  });

  test("the webhook refuses unsigned deliveries", async ({ request }) => {
    const res = await request.post("/api/github/webhook", { data: { zen: "hi" }, headers: { "x-github-event": "ping" } });
    // 503 without GITHUB_WEBHOOK_SECRET on the server, 401 with one.
    expect([401, 503]).toContain(res.status());
  });
});
