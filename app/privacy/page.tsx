import type { Metadata } from "next";
import { site } from "@/lib/site";
export const metadata: Metadata = {
  title: "Privacy policy",
  description:
    "Privacy policy for the Samratx Business Club website and enquiry forms.",
};
export default function PrivacyPage() {
  return (
    <article className="legal-page">
      <span className="eyebrow">
        <span className="eyebrow-rule" />
        THE IMPORTANT DETAILS
      </span>
      <h1>
        Privacy <em>policy.</em>
      </h1>
      <p className="legal-updated">Last updated: 23 December 2026</p>
      <p>
        This policy describes how Samratx Business Club (“Samratx”, “we”, “us”,
        or “our”) handles the information you share through this website.
      </p>
      <h2>Information you provide</h2>
      <p>
        When you send a contact or membership enquiry, we receive the
        information you enter, which may include your name, email address, phone
        number, organisation, and message. Please avoid including sensitive
        personal information in your enquiry.
      </p>
      <h2>How we use information</h2>
      <p>
        We use enquiry information to respond to you and follow up on your
        request. We do not sell enquiry information. Access should be limited to
        people responsible for handling enquiries.
      </p>
      <h2>Service providers</h2>
      <p>
        Enquiries are transmitted to an external endpoint configured by Samratx.
        That provider’s handling, security, and retention practices depend on
        the service selected by Samratx. We will identify the provider here when
        one has been approved and configured.
      </p>
      <h2>Retention and your choices</h2>
      <p>
        We retain enquiry information only as long as needed to respond and
        manage the conversation, subject to any applicable requirements. To ask
        about, correct, or request deletion of information you submitted, email{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
      <h2>Cookies and analytics</h2>
      <p>
        This site does not currently declare an analytics provider or
        advertising cookie service. If those services are added, this policy
        should be updated before they are enabled.
      </p>
      <h2>Security and updates</h2>
      <p>
        We use reasonable measures to protect form submissions in transit. No
        online transmission can be guaranteed to be completely secure. We may
        update this policy when our practices change and will revise the date
        above.
      </p>
      <h2>Contact</h2>
      <p>
        For privacy questions, contact{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </article>
  );
}
