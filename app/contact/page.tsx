import type { Metadata } from "next";
import { Mail, MapPin } from "lucide-react";
import { EnquiryForm } from "@/components/enquiry-form";
import { Eyebrow, SectionHeading } from "@/components/section-heading";
import { site } from "@/lib/site";
export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the Samratx Business Club team.",
};
export default function ContactPage() {
  return (
    <>
      <section className="contact-hero">
        <Eyebrow>CONTACT SAMRATX</Eyebrow>
        <h1>
          We’re better
          <br />
          <em>with a hello.</em>
        </h1>
        <p>
          Have a question, a thought, or just want to find out more? We’d love
          to hear from you.
        </p>
      </section>
      <section className="contact-main">
        <aside className="contact-sidebar">
          <SectionHeading
            eyebrow="GET IN TOUCH"
            title={
              <>
                The first step
                <br />
                <em>is easy.</em>
              </>
            }
            text="Send a note using the form and a member of the Samratx team will be in touch."
          />
          <div className="contact-detail">
            <span>
              <Mail size={16} />
            </span>
            <div>
              <small>DROP US A LINE</small>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </div>
          </div>
          <div className="contact-detail">
            <span>
              <MapPin size={16} />
            </span>
            <div>
              <small>WHERE TO FIND US</small>
              <p>Location details to be confirmed.</p>
            </div>
          </div>
          <div className="contact-note">
            We look forward to hearing from you.
          </div>
        </aside>
        <div className="contact-form-panel">
          <h2>Send a message</h2>
          <p>
            Fields marked <span aria-hidden="true">*</span> are required.
          </p>
          <EnquiryForm type="contact" />
        </div>
      </section>
      <section className="page-end-cta">
        <p>Interested in membership instead?</p>
        <a className="text-link" href="/membership">
          Learn about membership <span aria-hidden="true">↗</span>
        </a>
      </section>
    </>
  );
}
