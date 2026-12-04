import Footer from "@/components/Footer";
import Header from "@/components/Header";

export const metadata = {
  title: "Terms of Service | Motifyra",
};

export default function TermsPage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header />

      <main className="flex-1 px-6 py-12 md:px-[14.5%] text-sm md:text-base leading-relaxed">
        <h1 className="text-2xl font-medium mb-2">Terms of Service</h1>
        <p className="mb-8">Last updated: December 4, 2026</p>

        <p className="mb-4">
          These terms govern your use of the Motifyra website and our services. By using this site or working with us,
          you agree to these terms. Contact us at contact@motifyra.com
        </p>

        <h2 className="text-lg font-medium mt-8 mb-2">Our services</h2>
        <p className="mb-4">
          Motifyra provides video production services for software companies. Specific deliverables, timelines, and fees
          are set out in a separate proposal or agreement between you and Motifyra.
        </p>

        <h2 className="text-lg font-medium mt-8 mb-2">Payment and cancellation</h2>
        <p className="mb-4">
          Payment terms, deposits, and cancellation rules are described in your project agreement. Unless the agreement
          says otherwise, work that has already started may be billed for the time completed.
        </p>

        <h2 className="text-lg font-medium mt-8 mb-2">Client content and usage rights</h2>
        <p className="mb-4">
          You confirm that you have the rights to any material you give us, such as logos, product footage, and
          copy. Usage rights for finished videos, including where and how long you may use them, are set out in your
          project agreement.
        </p>

        <h2 className="text-lg font-medium mt-8 mb-2">Case studies and portfolio</h2>
        <p className="mb-4">
          Unless you tell us otherwise in writing, we may show finished work and describe our role in your project on our
          website and in our portfolio.
        </p>

        <h2 className="text-lg font-medium mt-8 mb-2">Text messages (SMS)</h2>
        <p className="mb-4">
          If you give us your phone number and agree to receive text messages, we will send messages only about
          scheduling, project updates, or follow-ups about services you
          requested. Message frequency varies. Message and data rates may apply. You can opt out at any time by
          replying STOP. Reply HELP for help or contact contact@motifyra.com.
        </p>
        <p className="mb-4">
          Mobile information, including your phone number and opt-in status, will not be shared or sold to third
          parties or affiliates for marketing or promotional purposes. Consent to receive text messages is not a
          condition of any purchase.
        </p>

        <h2 className="text-lg font-medium mt-8 mb-2">Limitation of liability</h2>
        <p className="mb-4">
          Motifyra is operated by Zhu Xia Xing, doing business as Motifyra. To the fullest extent permitted by
          law, the operator is not liable for indirect, incidental, or consequential damages arising from your use of
          this site or our services. The operator's total liability for any claim related to a project is limited to the
          fees you paid for that project.
        </p>

        <h2 className="text-lg font-medium mt-8 mb-2">Changes to these terms</h2>
        <p className="mb-4">
          We may update these terms. The date at the top shows when they were last revised.
        </p>
      </main>

      <Footer />
    </div>
  );
}