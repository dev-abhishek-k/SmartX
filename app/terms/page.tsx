import type { Metadata } from "next";
import { site } from "@/lib/site";
export const metadata: Metadata = {
  title: "Terms & conditions",
  description:
    "Terms and conditions for using the Samratx Business Club website.",
};
export default function TermsPage() {
  return (
    <article className="legal-page">
      <span className="eyebrow">
        <span className="eyebrow-rule" />
        THE IMPORTANT DETAILS
      </span>
      <h1>
        Terms &amp; <em>conditions.</em>
      </h1>
      <p className="legal-updated">Last updated: 23 December 2026</p>
      <p>
        These terms cover your use of the Samratx Business Club website. By
        using the site, you agree to use it lawfully and respectfully.
      </p>
      <h2>Website information</h2>
      <p>
        We aim to keep the information on this website useful and up to date.
        Any descriptions of membership or activities are general information and
        are not an offer or promise of admission, a particular programme, or a
        specific outcome.
      </p>
      <h2>Enquiries and membership</h2>
      <p>
        Sending an enquiry does not create a membership or guarantee a response
        time or acceptance. Membership structure, availability, and fees are
        subject to confirmation by Samratx. We will share approved details
        during the enquiry process.
      </p>
      <h2>Website content</h2>
      <p>
        Website text, design, and original materials belong to Samratx Business
        Club or their respective rights holders. You may view the site for
        personal and business information. Do not reproduce or republish site
        materials without permission from the relevant rights holder.
      </p>
      <h2>External services and links</h2>
      <p>
        This site may rely on third-party infrastructure to process enquiries.
        We are not responsible for the availability or content of external
        services. Links to external websites, when provided, are for convenience
        and do not imply endorsement.
      </p>
      <h2>Availability and changes</h2>
      <p>
        We may update the site or these terms as the club develops. We may also
        temporarily make parts of the site unavailable for maintenance or
        technical reasons.
      </p>
      <h2>Contact</h2>
      <p>
        Questions about these terms? Contact{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </article>
  );
}
