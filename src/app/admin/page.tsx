import Link from "next/link";
import { Header, Footer } from "@/components/header";
import { getAdminDashboardData } from "@/lib/dal/user";
import { logoutAction } from "@/lib/actions/auth";

export const metadata = {
  title: "Кабинет администратора",
  description: "Закрытый кабинет владельца сайта.",
  robots: { index: false, follow: false },
};

export default async function AdminPage({ searchParams }: PageProps<"/admin">) {
  const rawPage = (await searchParams).page;
  const page = typeof rawPage === "string" && /^[1-9]\d{0,4}$/.test(rawPage) ? Number(rawPage) : 1;
  const { owner, accounts, total, pageSize } = await getAdminDashboardData(page);
  const formatDate = (date: Date) => new Intl.DateTimeFormat("ru-RU", { dateStyle: "medium" }).format(date);
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  return (
    <>
      <Header />
      <main data-page="admin" className="section page-intro account-dashboard">
        <p className="eyebrow">КАБИНЕТ ВЛАДЕЛЬЦА</p>
        <h1>Кабинет администратора</h1>
        <p className="lead">{owner.username}, вы вошли как администратор. Здесь доступны сведения об аккаунтах сайта.</p>
        <div className="account-dashboard-summary">
          <section className="account-dashboard-card">
            <h2>Ваш аккаунт</h2>
            <dl className="profile-meta">
              <div><dt>Никнейм</dt><dd>{owner.username}</dd></div>
              <div><dt>Email</dt><dd>{owner.email}</dd></div>
              <div><dt>Роль</dt><dd>Администратор</dd></div>
            </dl>
          </section>
          <section className="account-dashboard-card">
            <h2>Пользователи сайта</h2>
            <p className="account-dashboard-count">{total}</p>
            <p>Зарегистрированных аккаунтов. Пароли и их хеши в кабинете не отображаются.</p>
          </section>
        </div>
        <section className="account-dashboard-card account-dashboard-users" aria-labelledby="accounts-title">
          <h2 id="accounts-title">Зарегистрированные пользователи</h2>
          {accounts.length ? (
            <div className="account-table-scroll" tabIndex={0} role="region" aria-label="Таблица аккаунтов">
              <table className="account-table">
                <thead><tr><th scope="col">Никнейм</th><th scope="col">Email</th><th scope="col">Роль</th><th scope="col">Регистрация</th></tr></thead>
                <tbody>{accounts.map((account) => (
                  <tr key={account.id}>
                    <th scope="row">{account.username}</th>
                    <td>{account.email}</td>
                    <td>{account.id === owner.id ? "Администратор" : "Пользователь"}</td>
                    <td>{formatDate(account.createdAt)}</td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
          ) : <p>На этой странице аккаунтов нет.</p>}
          <nav className="actions account-pagination" aria-label="Страницы списка пользователей">
            {page > 1 && <Link className="plain-link" href={`/admin?page=${Math.min(page - 1, totalPages)}`}>← Предыдущая</Link>}
            <span>Страница {page} из {totalPages}</span>
            {page < totalPages && <Link className="plain-link" href={`/admin?page=${page + 1}`}>Следующая →</Link>}
          </nav>
        </section>
        <div className="actions account-dashboard-actions">
          <Link className="button button-ghost" href="/profile">Мой профиль ↗</Link>
          <Link className="plain-link" href="/">На главную ↗</Link>
          <form action={logoutAction}><button className="plain-link" type="submit">Выйти из аккаунта</button></form>
        </div>
      </main>
      <Footer />
    </>
  );
}
