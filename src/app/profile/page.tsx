import { Header, Footer } from "@/components/header";
import { getProfileData } from "@/lib/dal/user";
import Link from "next/link";
import { isAdminUser } from "@/lib/admin-access";
import { logoutAction } from "@/lib/actions/auth";

export const metadata = {
  title: "Личный кабинет",
  description: "Ваш аккаунт и быстрый доступ к возможностям сайта.",
  robots: { index: false, follow: false },
};

export default async function ProfilePage() {
  // getProfileData() → verifySession() redirects to /login if there's no
  // session — this is the "close to the data" check the auth guide asks
  // for, on top of (not instead of) src/proxy.ts's optimistic redirect.
  const profile = await getProfileData();
  const admin = isAdminUser(profile.id);

  return (
    <>
      <Header />
      <main data-page="profile" className="case section auth-page">
        <div className="auth-card profile-card">
          <div className="profile-avatar-row">
            <span className="profile-avatar" aria-hidden="true">
              {profile.username[0]?.toUpperCase()}
            </span>
            <div>
              <p className="eyebrow">{admin ? "АККАУНТ ВЛАДЕЛЬЦА" : "ЛИЧНЫЙ КАБИНЕТ"}</p>
              <h1>{profile.username}</h1>
              <p className="profile-email">{profile.email}</p>
            </div>
          </div>

          <dl className="profile-meta">
            <div><dt>Роль</dt><dd>{admin ? "Администратор" : "Пользователь"}</dd></div>
            <div>
              <dt>Дата регистрации</dt>
              <dd>{new Intl.DateTimeFormat("ru-RU", { dateStyle: "long" }).format(profile.createdAt)}</dd>
            </div>
            <div>
              <dt>Способ входа</dt>
              <dd>Email и пароль</dd>
            </div>
          </dl>
          <div className="account-profile-actions">
            <Link className="button button-ghost" href="/">На главную ↗</Link>
            <Link className="plain-link" href="/contact">Связаться с разработчиком ↗</Link>
            {admin && <Link className="button" href="/admin">Кабинет администратора ↗</Link>}
          </div>
          <form action={logoutAction}><button type="submit" className="plain-link account-logout">Выйти из аккаунта</button></form>
        </div>
      </main>
      <Footer />
    </>
  );
}
