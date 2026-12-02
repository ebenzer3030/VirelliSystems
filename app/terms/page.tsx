import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = { title: "Terms | Virelli Systems" };

export default function TermsPage() {
  return (
    <LegalPage title="Terms" updated="5 November 2026">
      <p>
        These terms apply to the use of this website and to services provided
        by Virelli Systems (&quot;Virelli&quot;), including AI receptionist
        free trials. Custom builds (automation, software and integrations) are
        covered by a separate written scope and quote agreed with you before
        work starts.
      </p>

      <h2>7-day free trial</h2>
      <ul>
        <li>Eligible businesses can try Ava on their calls free of charge for 7 days from the day she goes live.</li>
        <li>Either party can end the trial at any time.</li>
        <li>Nothing is charged for the trial. Ongoing service only continues if you choose a plan and agree to its pricing.</li>
        <li>We may decline or limit trials at our discretion, such as one trial per business.</li>
      </ul>

      <h2>Using Ava</h2>
      <ul>
        <li>Ava is an AI system. She is configured around the information you give us and may occasionally misunderstand a caller or make mistakes.</li>
        <li>Ava is not an emergency service and should not be relied on for emergencies. Callers in an emergency should contact 000.</li>
        <li>You are responsible for the accuracy of the business information you give us, and for telling callers that calls may be recorded or handled by AI where the law requires it.</li>
      </ul>

      <h2>Liability</h2>
      <p>
        To the extent permitted by law, Virelli is not liable for indirect or
        consequential loss, including missed opportunities or lost revenue.
        Nothing in these terms excludes rights you have under the Australian
        Consumer Law.
      </p>

      <h2>General</h2>
      <p>
        These terms are governed by the laws of Victoria, Australia. We may
        update them from time to time. Questions? Call{" "}
        <a href="tel:+61411272805">0411 272 805</a>.
      </p>
    </LegalPage>
  );
}
