import Button from "@/components/Button";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import TrustedBy from "@/components/TrustedBy";

export default function HomePage() {
  return (
    // md+: exactly one screen tall, no scrolling. overflow-hidden clips the wide horizontal lines.
    <div className="relative flex min-h-dvh flex-col md:h-dvh md:overflow-hidden">
      {/* md+: full-height vertical lines, from the top of the header to the bottom of the footer */}
      <div aria-hidden className="line-in pointer-events-none absolute inset-y-0 left-[31.25%] hidden w-px bg-gray-200 md:block" style={{ animationDelay: "200ms" }} />
      <div aria-hidden className="line-in pointer-events-none absolute inset-y-0 right-[31.25%] hidden w-px bg-gray-200 md:block" style={{ animationDelay: "200ms" }} />

      <Header />

      <main className="flex flex-1 flex-col items-center justify-center gap-16 px-4 py-12 text-center md:min-h-0 md:gap-[4vh] md:px-0 md:py-0">
        {/* md+: the section is centered at 37.5% width, so its edges sit at 31.25% and 68.75% */}
        <section className="relative flex flex-col items-center gap-[1rem] md:w-[37.5%] md:gap-[1.2vw] md:py-[4vh]">
          {/* Desktop horizontal lines above and below the heading block */}
          <div aria-hidden className="line-in pointer-events-none absolute left-[-50vw] right-[-50vw] top-0 hidden h-px bg-gray-200 md:block" style={{ animationDelay: "200ms" }} />
          <div aria-hidden className="line-in pointer-events-none absolute left-[-50vw] right-[-50vw] bottom-0 hidden h-px bg-gray-200 md:block" style={{ animationDelay: "200ms" }} />

          <h1
            className="fade-up text-[2rem] font-medium leading-[1.1] tracking-tight md:text-[min(3.5vw,6.5vh)]"
            style={{ animationDelay: "0ms" }}
          >
            <span className="block whitespace-nowrap">Creative Partner for</span>
            <span className="block whitespace-nowrap font-normal italic">Software Startups.</span>
          </h1>

          <p
            className="fade-up whitespace-nowrap text-xs md:text-[min(1.1vw,1rem)]"
            style={{ animationDelay: "150ms" }}
          >
            Launch and demo video that actually converts
          </p>

          <div className="fade-up flex gap-2" style={{ animationDelay: "300ms" }}>
            <Button href="/case-studies" variant="secondary">
              Case Studies
            </Button>
            <Button href="https://cal.com/joeyzhu/30min">Book a Call</Button>
          </div>
        </section>

        <div className="fade-up" style={{ animationDelay: "450ms" }}>
          <TrustedBy />
        </div>
      </main>

      <Footer />
    </div>
  );
}