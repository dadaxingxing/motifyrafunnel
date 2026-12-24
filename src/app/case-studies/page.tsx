import BackButton from "@/components/BackButton";
import Button from "@/components/Button";
import CaseStudyCard from "@/components/CaseStudyCard";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { caseStudies } from "@/data/case-studies";

export default function CaseStudiesPage() {
  // With an odd number of cards, the last one is centered on desktop
  const hasSoloLast = caseStudies.length % 2 === 1;

  return (
    <div className="relative flex min-h-dvh flex-col">
      {/* md+: full-height vertical lines at the edges of the content column */}
      <div aria-hidden className="line-in pointer-events-none absolute inset-y-0 left-[14.5%] hidden w-px bg-gray-200 md:block" style={{ animationDelay: "200ms" }} />
      <div aria-hidden className="line-in pointer-events-none absolute inset-y-0 right-[14.5%] hidden w-px bg-gray-200 md:block" style={{ animationDelay: "200ms" }} />

      <Header />

      {/* md+: line under the header. The header's own border is removed on desktop. */}
      <div aria-hidden className="line-in hidden h-px bg-gray-200 md:block" style={{ animationDelay: "200ms" }} />

      <main className="flex flex-1 flex-col gap-12 px-6 pt-4 pb-12 text-left md:grid md:grid-cols-[14.5%_1fr_14.5%] md:gap-0 md:px-0 md:pt-0 md:pb-16">
        <div className="fade-up md:col-start-1 md:row-start-1 md:mt-8 md:pl-[2.8vw]" style={{ animationDelay: "0ms" }}>
          <BackButton href="/" />
        </div>

        <section className="flex flex-col items-center gap-4 md:col-start-2 md:row-start-1 md:pt-[18vh]">
          <h1
            className="text-center fade-up text-[1.7rem] font-medium leading-[1.1] tracking-tight md:text-[clamp(2rem,min(3.5vw,6.5vh),3rem)]"
            style={{ animationDelay: "0ms" }}
          >
            <span className="block whitespace-nowrap">Animation that grabs</span>
            <span className="block whitespace-nowrap">
              attention <span className="font-normal italic">instantly.</span>
            </span>
          </h1>

          <p
            className="fade-up mx-auto max-w-[85vw] text-center text-xs md:max-w-none md:text-base"
            style={{ animationDelay: "150ms" }}
          >
            Designed to get lean software teams more waitlist, demos, users
          </p>

          <div className="fade-up" style={{ animationDelay: "300ms" }}>
            <Button href="https://cal.com/joeyzhu/30min">Book a Call</Button>
          </div>
        </section>

        <div className="grid w-full gap-10 md:col-start-2 md:row-start-2 md:mt-[8vh] md:grid-cols-2 md:gap-6 md:px-[2%]">
          {caseStudies.map((study, i) => {
            const isSolo = hasSoloLast && i === caseStudies.length - 1;
            return (
              <CaseStudyCard
                key={study.slug}
                study={study}
                delay={450 + i * 100}
                className={isSolo ? "md:col-span-2 md:mx-auto md:w-[calc(50%-0.75rem)]" : ""}
              />
            );
          })}
        </div>
      </main>

      <Footer />
    </div>
  );
}