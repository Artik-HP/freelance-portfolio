import type { Metadata } from "next";
import { Header, Footer } from "@/components/header";
import { getProfileData } from "@/lib/dal/user";
import { authCopy } from "@/content/i18n/auth";
import { intlLocales } from "@/i18n/config";
import { getLocale } from "@/i18n/server";

export async function generateMetadata({ params }: PageProps<"/[lang]/profile">): Promise<Metadata> {
  const t = authCopy[await getLocale(params)].profile;
  return { title: t.metaTitle, description: t.metaDescription };
}

export default async function ProfilePage({ params }: PageProps<"/[lang]/profile">) {
  const locale = await getLocale(params);
  const t = authCopy[locale].profile;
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
              <dt>{t.registered}</dt>
              <dd>{new Intl.DateTimeFormat(intlLocales[locale], { dateStyle: "long" }).format(profile.createdAt)}</dd>
            </div>
            <div>
              <dt>{t.method}</dt>
              <dd>{t.methodValue}</dd>
            </div>
          </dl>
        </div>
      </main>
      <Footer />
    </>
  );
}
