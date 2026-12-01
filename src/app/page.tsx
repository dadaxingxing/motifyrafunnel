import Button from "@/components/Button";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import TrustedBy from "@/components/TrustedBy";

export default function HomePage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header />

      <main className="flex flex-1 flex-col items-center justify-center gap-16 px-4 py-12 text-center">
        <section className="flex flex-col items-center gap-[1rem]">
          <h1 className="text-[2rem] font-medium leading-[1.1] tracking-tight">
            Creative Partner for
            <br />
            <span className="font-normal italic">Software Startups.</span>
          </h1>

          <p className="text-xs">Launch and demo video that actually converts</p>

          <div className="flex gap-2">
            <Button href="/case-studies" variant="secondary">
              Case Studies
            </Button>
            <Button href="https://cal.com/joeyzhu/30min">Book a Call</Button>
          </div>
        </section>

        <TrustedBy />
      </main>

      <Footer />
    </div>
  );
}