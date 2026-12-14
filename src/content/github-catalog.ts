// Settings of the "Программы и проекты" catalog (/programs). The catalog itself
// is not written by hand: every public repository of the account below, its
// releases and their files come from the GitHub API (src/lib/github/).
// Publishing a release on GitHub is enough — nothing here needs editing.

/** GitHub account whose public repositories make up the catalog. */
export const githubOwner = "Artik-HP";

export const githubCatalogConfig = {
  owner: githubOwner,
  /** Forks are other people's code; they stay out unless this is switched on. */
  includeForks: false,
  /**
   * Repository names (case-insensitive) to leave out of the catalog, e.g. a
   * profile README repository. Empty by default: every public repository shows.
   */
  hiddenRepos: [] as string[],
  /**
   * How often the catalog is re-read from GitHub, in seconds. A webhook
   * (src/app/api/github/webhook/route.ts) refreshes it sooner when configured.
   */
  revalidateSeconds: 600,
};

export const githubProfileUrl = `https://github.com/${githubOwner}`;
