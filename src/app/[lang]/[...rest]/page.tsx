import { notFound } from "next/navigation";

// Any address that matches no page lands here (inside the [lang] root
// layout), so the 404 is rendered with the site's header, fonts and the
// visitor's language instead of Next's bare default page.
export default function CatchAll() {
  notFound();
}
