import { Link } from "@/components/site/lang";
import { CircleButton } from "./buttons";
import { ArcBadge } from "./arc-badge";
import { NotOnContact } from "./landing-chrome";
import { EmailLink, EmailText } from "./email";
import { Reveal } from "./reveal";
import { CookieSettingsButton } from "./cookie-consent";
import { site, siteText } from "@/content/site";
import { getT } from "@/lib/i18n-server";

export async function SiteFooter() {
  const t = await getT();
  const text = siteText(t);
  return (
    <footer className="relative overflow-hidden bg-card pt-24 pb-10 md:pt-40">
      <div className="container-site">
        <div className="mx-auto max-w-[1084px]">
          <NotOnContact>
            <Reveal className="mb-24 flex flex-col items-center text-center">
              {/* The German text is longer: one size smaller, so it stays on one line */}
              <p className={t("t-giant", "t-h1 mb-3 uppercase") + " text-primary light:text-foreground"}>{t("Let’s Talk", "Sprechen wir")}</p>
              <EmailLink className="font-display text-[clamp(22px,5.6vw,72px)] font-semibold leading-[1.1] text-foreground transition-colors hover:text-accent">
                <EmailText />
              </EmailLink>
              <CircleButton href="/contact" className="mt-14">{text.contact}</CircleButton>
            </Reveal>
          </NotOnContact>

          <div className="grid gap-12 md:grid-cols-[282px_1fr_auto] md:gap-8">
            <div>
              <p className="t-h4 text-foreground">{t("About Me", "Über mich")}</p>
              <p className="mt-8 font-sans text-base leading-[1.75] text-soft">
                {t(
                  "Digital Product Designer. I help startups & founders turn their ideas into clean, scalable digital products.",
                  "Digital Product Designer. Ich helfe Startups und Gründern, ihre Ideen in klare, skalierbare digitale Produkte zu verwandeln."
                )}
              </p>
              <ul className="mt-6 flex gap-4">
                {site.socials.map((s) => (
                  <li key={s.href}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group grid size-10 place-items-center rounded-full bg-background transition-colors duration-300 hover:bg-primary focus-visible:bg-primary light:bg-ink light:hover:bg-primary"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={s.icon} alt={s.label} width={16} height={15} loading="lazy" className="h-[15px] w-auto transition-[filter] duration-300 group-hover:invert group-focus-visible:invert" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <nav aria-label={t("Footer", "Fußzeile")} className="md:justify-self-center">
              <p className="t-h4 text-foreground">Navigation</p>
              <ul className="mt-8 space-y-3">
                {[...text.nav, { href: "/contact", label: text.contact }].map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="font-sans text-base text-muted-foreground/80 transition-colors hover:text-accent">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <ArcBadge />
          </div>

          <Link href="/" aria-label={t("Malik Ali, home", "Malik Ali, Startseite")} className="mt-10 block select-none text-center font-display text-[clamp(96px,21vw,310px)] font-bold uppercase leading-[1.2] text-foreground">
            Malik<span className="text-primary">.</span>
          </Link>

          <div className="flex flex-col gap-4 border-t border-foreground/10 pt-6 font-sans text-base text-nav sm:flex-row sm:items-center sm:justify-between">
            <p>{t("♥ Designed by Malik — ©", "♥ Gestaltet von Malik — ©")} <Year /> {t("All Rights Reserved", "Alle Rechte vorbehalten")}</p>
            <div className="flex flex-wrap gap-x-8 gap-y-2 text-muted-foreground">
              <Link href="/imprint" className="hover:text-accent">{t("Imprint", "Impressum")}</Link>
              <Link href="/privacy" className="hover:text-accent">{t("Data Protection", "Datenschutz")}</Link>
              <CookieSettingsButton />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export async function Year() {
  "use cache";
  return new Date().getFullYear();
}
