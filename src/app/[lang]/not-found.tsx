import { CircleButton } from "@/components/site/buttons";
import { getT } from "@/lib/i18n-server";

export default async function NotFound() {
  const t = await getT();
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center gap-8 px-5 text-center">
      <p className="t-giant text-accent">404</p>
      <p className="t-lead">{t("This page doesn’t exist.", "Diese Seite gibt es nicht.")}</p>
      <CircleButton href="/">{t("Back home", "Zur Startseite")}</CircleButton>
    </section>
  );
}
