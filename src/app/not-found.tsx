import Link from "next/link";
export const metadata = {
  title: "Страница не найдена",
};
export default function NotFound() {
  return (
    <main className="section case">
      <p className="eyebrow">404</p>
      <h1>Страница не найдена</h1>
      <p>Возможно, адрес изменился.</p>
      <Link className="button" href="/">
        На главную
      </Link>
    </main>
  );
}
