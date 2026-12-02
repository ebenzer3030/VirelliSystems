import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = { title: "Privacy Policy | Virelli Systems" };

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="5 November 2026">
      <p>
        Virelli Systems (&quot;Virelli&quot;, &quot;we&quot;, &quot;us&quot;) is a Melbourne-based
        business providing AI, automation, software and integration services, including our AI receptionist, Ava. We handle
        personal information in line with the Australian Privacy Principles.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li>Details you give us through our website form: your name, business name, phone number, industry and (optionally) email.</li>
        <li>Information about how you found us, such as advertising campaign tags and basic website analytics.</li>
        <li>For businesses using Ava (including during a free trial): call details, recordings, transcripts and messages from calls Ava handles on your behalf.</li>
      </ul>

      <h2>How we use it</h2>
      <ul>
        <li>To contact you about your enquiry, set up your trial and provide our services.</li>
        <li>To configure Ava for your business and send you the details of calls she handles.</li>
        <li>To measure and improve our website and advertising.</li>
      </ul>
      <p>We don&apos;t sell your personal information.</p>

      <h2>Cookies and advertising</h2>
      <p>
        Our website may use cookies and the Meta Pixel to understand visits
        and measure our Facebook and Instagram advertising. You can control
        cookies in your browser settings and manage ad preferences in your
        Meta account.
      </p>

      <h2>Service providers</h2>
      <p>
        We use trusted third-party providers to run our services, such as
        voice AI, telephony, SMS, hosting and automation platforms. Some of
        these providers may store or process information outside Australia.
        We only share what is needed to provide the service.
      </p>

      <h2>Security and retention</h2>
      <p>
        We take reasonable steps to protect personal information and keep it
        only as long as needed for the purposes above or as required by law.
      </p>

      <h2>Access, correction and complaints</h2>
      <p>
        You can ask to access or correct your personal information, or raise
        a privacy concern, by calling <a href="tel:+61411272805">0411 272 805</a>.
        If you&apos;re not satisfied with our response, you can contact the
        Office of the Australian Information Commissioner (oaic.gov.au).
      </p>
    </LegalPage>
  );
}
