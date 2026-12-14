// Shown while a page of the catalog is generated on demand (a repository that
// appeared after the build, or the first request after a cache refresh).
export default function Loading() {
  return (
    <main data-page="programs" className="portfolio-page programs-page" aria-busy="true">
      <div className="programs-body programs-loading" role="status">
        <span className="programs-spinner" aria-hidden="true" />
        <p>Загружаем данные из GitHub…</p>
        <div className="programs-skeleton" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </div>
    </main>
  );
}
