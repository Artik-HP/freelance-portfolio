// The site under recording: SITE_URL_LOCAL, a production build on this machine
// (npm run build && npx next start -p 3100).
export const site = process.env.SITE_URL_LOCAL ?? "http://localhost:3100";
