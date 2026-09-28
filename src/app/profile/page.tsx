import { Header, Footer } from "@/components/header";
import { getProfileData } from "@/lib/dal/user";

export const metadata = {
  title: "Профиль",
  description: "Ваш профиль.",
};

export default async function ProfilePage() {
  // getProfileData() → verifySession() redirects to /login if there's no
  // session — this is the "close to the data" check the auth guide asks
  // for, on top of (not instead of) src/proxy.ts's optimistic redirect.
  const profile = await getProfileData();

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
              <h1>{profile.username}</h1>
              <p className="profile-email">{profile.email}</p>
            </div>
          </div>

          <dl className="profile-meta">
            <div>
              <dt>Дата регистрации</dt>
              <dd>{new Intl.DateTimeFormat("ru-RU", { dateStyle: "long" }).format(profile.createdAt)}</dd>
            </div>
            <div>
              <dt>Способ входа</dt>
              <dd>Email и пароль</dd>
            </div>
          </dl>
        </div>
      </main>
      <Footer />
    </>
  );
}
