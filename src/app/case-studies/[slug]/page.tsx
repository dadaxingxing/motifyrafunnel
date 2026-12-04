import { notFound } from "next/navigation";
import BackButton from "@/components/BackButton";
import Button from "@/components/Button";
import CaseStudyHero from "@/components/CaseStudyHero";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { caseStudies } from "@/data/case-studies";

type PageProps = {
  params: Promise<{ slug: string }>;
};

// Builds one page per case study at build time
export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const study = caseStudies.find((s) => s.slug === slug);
  return { title: study ? `${study.client} | Motifyra` : "Case study | Motifyra" };
}

const headingClass =
  "text-[2rem] font-medium leading-[1.1] tracking-tight md:text-[clamp(2rem,2.5vw,3rem)]";
const bodyClass = "text-xs leading-normal md:text-base";

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const study = caseStudies.find((s) => s.slug === slug);
  if (!study) notFound();

  const textSections = [
    { title: "Context", body: study.context },
    { title: "What we did", body: study.whatWeDid },
    { title: "The result", body: study.result },
  ];

  return (
    <div className="relative flex min-h-dvh flex-col">
      {/* md+: vertical lines at the edges of the content column */}
      <div aria-hidden className="line-in pointer-events-none absolute inset-y-0 left-[14.5%] hidden w-px bg-gray-200 md:block" style={{ animationDelay: "200ms" }} />
      <div aria-hidden className="line-in pointer-events-none absolute inset-y-0 right-[14.5%] hidden w-px bg-gray-200 md:block" style={{ animationDelay: "200ms" }} />

      <Header />

      {/* md+: line under the header, since the header's own border is removed on desktop */}
      <div aria-hidden className="line-in hidden h-px bg-gray-200 md:block" style={{ animationDelay: "200ms" }} />

      <main className="flex flex-1 flex-col gap-12 px-6 pt-4 pb-12 md:grid md:grid-cols-[14.5%_1fr_14.5%] md:gap-0 md:px-0 md:pt-0 md:pb-16">
        <div className="fade-up md:col-start-1 md:row-start-1 md:mt-8 md:pl-[2.8vw]" style={{ animationDelay: "0ms" }}>
          <BackButton href="/case-studies" />
        </div>

        <article className="flex flex-col gap-12 md:col-start-2 md:row-start-1 md:w-[85%] md:justify-self-center md:pt-[10vh]">
          <div className="fade-up w-full" style={{ animationDelay: "150ms" }}>
            <CaseStudyHero
              src={study.heroVideo}
              poster={study.heroPoster}
              profileHref={study.profileHref}
            />
          </div>

          {textSections.map((section, i) => (
            <section
              key={section.title}
              className="fade-up flex flex-col gap-4"
              style={{ animationDelay: `${300 + i * 150}ms` }}
            >
              <h2 className={headingClass}>{section.title}</h2>
              <p className={bodyClass}>{section.body}</p>
            </section>
          ))}

          {study.founderVideo && (
            <section className="fade-up flex flex-col gap-4" style={{ animationDelay: "750ms" }}>
              <h2 className={headingClass}>What the founder say</h2>
              <video
                src={study.founderVideo}
                poster={study.founderPoster}
                controls
                playsInline
                preload="metadata"
                className="aspect-[3/4] w-full rounded-xl bg-gray-200 object-cover md:aspect-[2.3/1]"
              />
            </section>
          )}

          <div className="fade-up flex justify-center pt-4" style={{ animationDelay: "900ms" }}>
            <Button href="https://cal.com/joeyzhu/30min">Book a Call</Button>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}