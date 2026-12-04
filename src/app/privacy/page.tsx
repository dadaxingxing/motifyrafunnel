import Footer from "@/components/Footer";
import Header from "@/components/Header";

export const metadata = {
  title: "Privacy Policy | Motifyra",
};

export default function PrivacyPage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header />

      <main className="flex-1 px-6 py-12 md:px-[14.5%] text-sm md:text-base leading-relaxed">
        <h1 className="text-2xl font-medium mb-2">Privacy Policy</h1>
        <p className="mb-8">Last updated: December 4, 2026</p>

        <p className="mb-4">
          Motifyra (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) provides video production services for software companies.
          This policy explains what information we collect and how we use it. Contact us at contact@motifyra.com
        </p>

        <h2 className="text-lg font-medium mt-8 mb-2">Information we collect</h2>
        <p className="mb-4">
          We collect information you give us directly, such as your name, email address, phone number, company name,
          and details about your project, including when you book a call or send us a message. We also collect basic
          website usage data, such as pages visited and the site you came from.
        </p>

        <h2 className="text-lg font-medium mt-8 mb-2">How we use your information</h2>
        <p className="mb-4">
          We use your information to respond to inquiries, schedule calls, deliver our services, communicate about
          your project, and improve our website.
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

        <h2 className="text-lg font-medium mt-8 mb-2">How we share information</h2>
        <p className="mb-4">
          We do not sell personal information. We share information only with service providers that help us run
          our business, such as hosting, analytics, scheduling, and messaging providers, and only as needed for them
          to perform those services. We may also disclose information if required by law.
        </p>

        <h2 className="text-lg font-medium mt-8 mb-2">Data retention</h2>
        <p className="mb-4">
          We keep personal information only as long as needed for the purposes above or as required by law.
        </p>

        <h2 className="text-lg font-medium mt-8 mb-2">Your choices</h2>
        <p className="mb-4">
          You can ask to access, correct, or delete your personal information by emailing contact@motifyra.com. You can
          stop text messages at any time by replying STOP.
        </p>

        <h2 className="text-lg font-medium mt-8 mb-2">Changes to this policy</h2>
        <p className="mb-4">
          We may update this policy. The date at the top shows when it was last revised.
        </p>
      </main>

      <Footer />
    </div>
  );
}