import { PageBanner } from "./page-banner";
import { Reveal } from "./reveal";

export function LegalPage({ title, html }: { title: string; html: string }) {
  return (
    <>
      <PageBanner tag="Legal" lines={[title]} className="md:pb-24" />
      <section className="py-20 md:py-32">
        <Reveal className="container-site">
          <div className="prose-legal mx-auto max-w-[800px]" dangerouslySetInnerHTML={{ __html: html }} />
        </Reveal>
      </section>
    </>
  );
}
