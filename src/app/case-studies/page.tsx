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
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-[14.5%] hidden w-px bg-gray-200 md:block" />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-[14.5%] hidden w-px bg-gray-200 md:block" />

      <Header />

      {/* md+: line under the header. The header's own border is removed on desktop. */}
      <div aria-hidden className="hidden h-px bg-gray-200 md:block" />

      <main className="flex flex-1 flex-col items-center gap-12 px-4 pt-4 pb-12 text-center md:grid md:grid-cols-[14.5%_1fr_14.5%] md:items-start md:gap-0 md:px-0 md:pt-0 md:pb-16">
        <div className="self-start md:col-start-1 md:row-start-1 md:mt-8 md:pl-[2.8vw]">
          <BackButton href="/" />
        </div>

        <section className="flex flex-col items-center gap-4 md:col-start-2 md:row-start-1 md:pt-[18vh]">
          <h1 className="text-[1.7rem] font-medium leading-[1.1] tracking-tight md:text-[clamp(2rem,min(3.5vw,6.5vh),3rem)]">            <span className="block whitespace-nowrap">Animation that grabs</span>
            <span className="block whitespace-nowrap">
              attention <span className="font-normal italic">instantly.</span>
            </span>
          </h1>

          <p className="max-w-[15rem] text-xs md:max-w-none md:text-base">
            Designed to get lean software teams more waitlist, demos, users
          </p>

          <Button href="https://cal.com/joeyzhu/30min">Book a Call</Button>
        </section>

        <div className="grid w-full gap-10 md:col-start-2 md:row-start-2 md:mt-[8vh] md:grid-cols-2 md:gap-6 md:px-[2%]">
          {caseStudies.map((study, i) => {
            const isSolo = hasSoloLast && i === caseStudies.length - 1;
            return (
              <CaseStudyCard
                key={study.slug}
                study={study}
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