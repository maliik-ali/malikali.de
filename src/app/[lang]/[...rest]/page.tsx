import { notFound } from "next/navigation";

/** Any unknown deeper path (e.g. /a/b/c) shows the site's own 404 inside the layout. */
export default function CatchAll() {
  notFound();
}
