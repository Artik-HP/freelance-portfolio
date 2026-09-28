import { Header, Footer } from "@/components/header";
import { getProfileData } from "@/lib/dal/user";

export const metadata = {
  title: "Профиль",
  description: "Ваш профиль.",
};

const PROVIDER_LABELS: Record<string, string> = {
  google: "Google",
  github: "GitHub",
};

export default async function ProfilePage() {
  // getProfileData() → verifySession() redirects to /login if there's no
  // session — this is the "close to the data" check the auth guide asks
  // for, on top of (not instead of) src/proxy.ts's optimistic redirect.
  const profile = await getProfileData();

  const signInMethods = [
    ...(profile.hasPassword ? ["Email и пароль"] : []),
    ...profile.linkedProviders.map((p) => PROVIDER_LABELS[p] ?? p),
  ];

  return (
    <>
      <Header />
      <main data-page="profile" className="case section auth-page">
        <div className="auth-card profile-card">
          <div className="profile-avatar-row">
            {profile.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={profile.image} alt="" className="profile-avatar" width={72} height={72} />
            ) : (
              <span className="profile-avatar profile-avatar-placeholder" aria-hidden="true">
                {(profile.username ?? profile.email)[0]?.toUpperCase()}
              </span>
            )}
            <div>
              <h1>{profile.username ?? profile.email}</h1>
              <p className="profile-email">{profile.email}</p>
            </div>
          </div>

          <dl className="profile-meta">
            <div>
              <dt>Дата регистрации</dt>
              <dd>{new Intl.DateTimeFormat("ru-RU", { dateStyle: "long" }).format(profile.createdAt)}</dd>
            </div>
            {signInMethods.length > 0 && (
              <div>
                <dt>Способ входа</dt>
                <dd>{signInMethods.join(", ")}</dd>
              </div>
            )}
          </dl>
        </div>
      </main>
      <Footer />
    </>
  );
}
