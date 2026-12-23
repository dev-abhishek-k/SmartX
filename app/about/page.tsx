import type { Metadata } from "next";
import Image from "next/image";
import { ArrowLink } from "@/components/brand";
import { SectionHeading } from "@/components/section-heading";
export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Samratx Business Club, a community for entrepreneurs, business owners, founders, and professionals.",
};
const image =
  "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85";
export default function AboutPage() {
  return (
    <>
      <section className="page-hero page-hero-split">
        <div>
          <span className="eyebrow">
            <span className="eyebrow-rule" />A LITTLE ABOUT US
          </span>
          <h1>
            Business is
            <br />
            <em>a team sport.</em>
          </h1>
          <p>
            We’re creating a place for ambitious people to meet on common
            ground, share what they know, and make the journey a little less
            solitary.
          </p>
          <ArrowLink href="/membership">Come meet the community</ArrowLink>
        </div>
        <div className="page-hero-image">
          <Image
            src={image}
            alt="Colleagues sharing ideas around a table"
            fill
            priority
            sizes="(max-width: 800px) 100vw, 50vw"
          />
        </div>
      </section>
      <section className="about-statement">
        <span className="section-side-note">
          OUR POINT OF VIEW
          <br />
          THINGS MOVE WHEN
          <br />
          PEOPLE DO.
        </span>
        <div>
          <span className="eyebrow">
            <span className="eyebrow-rule" />
            THE IDEA
          </span>
          <h2>Progress rarely happens in a vacuum.</h2>
          <p>
            Behind every bold decision, new perspective, or unexpected
            opportunity is usually a conversation with someone willing to share
            what they know. Samratx Business Club is founded on that simple
            idea: business gets better when we make room for each other.
          </p>
          <p>
            We’re building a welcoming community for entrepreneurs, business
            owners, founders, and professionals who value curiosity, generosity,
            and genuine connection. The club’s activities, location, and
            membership details will be shared as they are confirmed.
          </p>
          <ArrowLink href="/events">See what brings us together</ArrowLink>
        </div>
      </section>
      <section className="about-principles">
        <SectionHeading
          eyebrow="WHAT WE BELIEVE"
          title={
            <>
              Good people.
              <br />
              <em>Good business.</em>
            </>
          }
        />
        <div className="principle-list">
          <article>
            <span>01</span>
            <div>
              <h3>Show up with curiosity</h3>
              <p>
                Every person in the room knows something you don’t. Start with a
                question.
              </p>
            </div>
          </article>
          <article>
            <span>02</span>
            <div>
              <h3>Make connection meaningful</h3>
              <p>
                Go beyond exchanging names. Take the time to understand
                someone’s work and perspective.
              </p>
            </div>
          </article>
          <article>
            <span>03</span>
            <div>
              <h3>Grow with generosity</h3>
              <p>
                Share the lessons, encouragement, and introductions you would
                have valued on your own journey.
              </p>
            </div>
          </article>
        </div>
      </section>
      <section className="page-end-cta">
        <p>Sound like your kind of community?</p>
        <ArrowLink href="/membership">Let’s start a conversation</ArrowLink>
      </section>
    </>
  );
}
