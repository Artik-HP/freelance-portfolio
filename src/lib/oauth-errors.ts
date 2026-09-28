// When pages.signIn is a custom route (ours is /login), Auth.js redirects
// OAuth failures back to it as `?error=<code>` instead of using its own
// built-in sign-in page — so this app has to render the message itself.
// Auth.js does NOT include which provider failed in that redirect (checked
// against @auth/core/src/index.ts's own redirect-building code: only
// `error`, and `code` for Credentials specifically) — so, unlike the spec's
// literal "Не удалось войти через Google"/"...через GitHub" wording, this
// can only honestly be provider-agnostic.
//
// The real error codes Auth.js can send here (see
// node_modules/@auth/core/src/lib/pages/signin.tsx's own English defaults):
// "OAuthSignin", "OAuthCallbackError", "OAuthCreateAccount",
// "OAuthAccountNotLinked", "Callback", "CredentialsSignin",
// "SessionRequired", or nothing at all if there was no error.
//
// "OAuthAccountNotLinked" specifically means: this email already has an
// account created a different way (password, or a different provider) —
// see the account-linking notes in src/auth.config.ts for why Auth.js
// refuses to merge them automatically. A more specific message here ("this
// email is already registered — sign in the way you originally signed up")
// would genuinely help a real user recover, at the cost of confirming to
// anyone who tries that the email exists on this site — the same trade-off
// already resolved the other way (generic, no confirmation) for the
// Credentials provider's authorize() in src/auth.config.ts.
export function mapOAuthError(code: string | undefined): string | null {
  if (!code) return null;

  // TODO(human): decide where OAuthAccountNotLinked lands on the specific
  // vs. generic trade-off above, and return the right Russian string for it
  // and for the remaining codes listed above. Everything currently falls
  // through to one generic message so the app works end-to-end while you
  // decide.
  return "Не удалось войти. Попробуйте ещё раз или войдите по email и паролю.";
}
