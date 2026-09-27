import Link from "next/link";
export const metadata = {
  title: "Страница не найдена",
};
export default function NotFound() {
  return (
    <main data-page="not-found" className="section case">
      <p className="error-code">404</p>
      <h1>Страница не найдена</h1>
      <p className="lead">Возможно, адрес изменился.</p>
      <Link className="button" href="/">
        На главную ↗
      </Link>
    </main>
  );
}
