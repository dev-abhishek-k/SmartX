import type { Metadata } from "next";
import { ArrowLink } from "@/components/brand";
import { SectionHeading } from "@/components/section-heading";
import { EnquiryForm } from "@/components/enquiry-form";
import { membershipBenefits } from "@/lib/site";
export const metadata: Metadata = {
  title: "Membership",
  description:
    "Explore membership in the Samratx Business Club and send an enquiry to start a conversation.",
};
export default function MembershipPage() {
  return (
    <>
      <section className="membership-hero">
        <span className="eyebrow">
          <span className="eyebrow-rule" />
          MEMBERSHIP
        </span>
        <h1>
          Find your people.
          <br />
          <em>Make room to grow.</em>
        </h1>
        <p>
          Membership starts with a conversation. Get to know Samratx, tell us
          what you’re looking for, and find out whether we might be a good fit.
        </p>
        <div className="membership-hero-links">
          <ArrowLink href="#enquire">Enquire about membership</ArrowLink>
          <span>No pressure. Just a good conversation.</span>
        </div>
        <span className="membership-index">
          FOR PEOPLE BUILDING BUSINESS · 01—04
        </span>
      </section>
      <section className="membership-benefits">
        <SectionHeading
          eyebrow="THE GOOD COMPANY"
          title={
            <>
              A little more
              <br />
              <em>in your corner.</em>
            </>
          }
          text="A business club should make more room for the conversations and connections that help people move forward."
        />
        <div className="membership-benefit-grid">
          {membershipBenefits.map((benefit, i) => (
            <article key={benefit.title}>
              <span className="mb-icon" aria-hidden="true">
                {benefit.icon}
              </span>
              <span className="mb-index">0{i + 1}</span>
              <h3>{benefit.title}</h3>
              <p>{benefit.text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="membership-fit">
        <span className="eyebrow">
          <span className="eyebrow-rule" />A PLACE TO BEGIN
        </span>
        <div className="fit-inner">
          <h2>
            Independent in spirit.
            <br />
            <em>Better in company.</em>
          </h2>
          <div>
            <p>
              Samratx is for people who take their work seriously and believe
              the best growth comes with room for honest conversation, shared
              experience, and a broader point of view.
            </p>
            <p>
              Wondering whether the club is right for you? Tell us a bit about
              yourself and we’ll take it from there.
            </p>
            <ArrowLink href="#enquire">Start with an enquiry</ArrowLink>
          </div>
        </div>
        <div className="no-fees-note">
          <span aria-hidden="true">i</span>
          <p>
            We’re still confirming membership structure and fees. These details
            will be shared once they’re approved.
          </p>
        </div>
      </section>
      <section className="membership-form-section" id="enquire">
        <div>
          <SectionHeading
            eyebrow="LET’S TALK"
            title={
              <>
                Tell us a little
                <br />
                <em>about yourself.</em>
              </>
            }
            text="We’d love to hear about your work and what’s bringing you to Samratx. Send us a note and we’ll be in touch."
          />
          <p className="form-aside">
            Prefer to email?{" "}
            <a href="mailto:hello@samratx.com">hello@samratx.com</a>
          </p>
        </div>
        <div className="form-panel">
          <EnquiryForm type="membership" />
        </div>
      </section>
      <section className="page-end-cta">
        <p>Just curious? We’re happy to chat.</p>
        <ArrowLink href="/contact">Get in touch</ArrowLink>
      </section>
    </>
  );
}
