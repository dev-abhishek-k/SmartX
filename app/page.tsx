import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, MoveRight } from "lucide-react";
import { ArrowLink } from "@/components/brand";
import { SectionHeading } from "@/components/section-heading";
import { benefits, membershipBenefits } from "@/lib/site";

const image = (id: string, width = 1600) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

export default function HomePage() {
  return <>
    <section className="hero"><Image className="hero-image" src={image("photo-1517245386807-bb43f82c33c4", 2000)} alt="A bright, contemporary space prepared for a business gathering" fill priority sizes="100vw" /><div className="hero-overlay" />
      <div className="hero-content"><span className="hero-kicker"><span className="kicker-dot" />A community for business in motion</span><h1>Good business<br />starts <em>together.</em></h1><p>Samratx brings entrepreneurs, founders, and professionals into one room—to share ideas, build relationships, and move forward.</p><div className="hero-actions"><ArrowLink href="/membership" variant="light">Explore membership</ArrowLink><Link className="hero-text-link" href="/about">Discover Samratx <ArrowUpRight size={15} /></Link></div></div>
      <div className="hero-bottom"><span>BUILT ON CONNECTION</span><a href="#introduction">SCROLL TO EXPLORE <ArrowDownRight size={14} /></a><span>EST. <span className="placeholder-inline">YEAR · TO BE CONFIRMED</span></span></div>
    </section>

    <section className="intro-section" id="introduction"><div className="intro-label"><span>01 / AN INTRODUCTION</span><span className="intro-aside">A place for people<br />with a point of view.</span></div><div className="intro-copy"><h2>Building a business takes conviction. <span>Building it well takes people.</span></h2><div className="intro-bottom"><p>Samratx Business Club is a community for people who start, run, and grow businesses. A place for thoughtful conversation, shared perspective, and the kind of connections that can make a difference.</p><ArrowLink href="/about">A little about us</ArrowLink></div></div></section>

    <section className="benefits-section"><div className="benefits-image"><Image src={image("photo-1497366811353-6870744d04b2", 1200)} alt="An inviting collaborative workspace with natural light" fill sizes="(max-width: 800px) 100vw, 45vw" /></div><div className="benefits-content"><SectionHeading eyebrow="WHY A BUSINESS CLUB" title={<>Better things<br />happen <em>together.</em></>} text="A good network does more than make introductions. It gives you people to think with, learn from, and build alongside." />
      <div className="benefit-list">{benefits.map(item => <div className="benefit-row" key={item.number}><span className="benefit-number">{item.number}</span><div><h3>{item.title}</h3><p>{item.text}</p></div><span className="benefit-arrow" aria-hidden="true">↗</span></div>)}</div></div></section>

    <section className="member-section"><div className="member-inner"><SectionHeading eyebrow="THE MEMBERSHIP" title={<>Come with ambition.<br /><em>Leave with perspective.</em></>} text="Membership begins with a conversation. Tell us about yourself, your work, and what you hope to find in the Samratx community." /><div className="member-grid">{membershipBenefits.map((benefit, index) => <article className="member-card" key={benefit.title}><div className="member-card-top"><span className="member-card-icon" aria-hidden="true">{benefit.icon}</span><span>0{index + 1}</span></div><h3>{benefit.title}</h3><p>{benefit.text}</p></article>)}</div><div className="member-footer"><span>Find out if Samratx feels right for you.</span><ArrowLink href="/membership">Explore membership</ArrowLink></div></div></section>

    <section className="events-section"><div className="events-copy"><span className="eyebrow"><span className="eyebrow-rule" />IN GOOD COMPANY</span><h2>A community is<br />what happens <em>in person.</em></h2><p>We believe good conversations deserve a place to happen. Our gatherings and activities are an opportunity to meet, exchange ideas, and get to know the people behind the businesses.</p><ArrowLink href="/events">About our activities</ArrowLink></div><div className="events-visual"><Image src={image("photo-1511632765486-a01980e01a18", 1200)} alt="People sharing a conversation at a community gathering" fill sizes="(max-width: 800px) 100vw, 55vw" /><span className="visual-caption"><span>THE PEOPLE MAKE THE ROOM</span><span>01 — CONNECTION</span></span><div className="events-placeholder"><span>UPCOMING GATHERINGS</span><p>Event details to be announced.</p><Link href="/events" aria-label="Learn more about Samratx events">↗</Link></div></div></section>

    <section className="closing-cta"><div className="cta-decoration" aria-hidden="true">S<span>.</span></div><div className="closing-inner"><span className="eyebrow eyebrow-light"><span className="eyebrow-rule" />YOUR NEXT CHAPTER, IN COMPANY</span><h2>There’s room<br />for <em>your story.</em></h2><div className="closing-bottom"><p>Bring your curiosity, experience, and ambition. We’ll start with a conversation.</p><ArrowLink href="/membership" variant="light">Start a conversation</ArrowLink></div></div></section>

    <section className="home-contact-strip"><span>Have a question before you enquire?</span><Link href="/contact">We’re listening <MoveRight size={15} /></Link></section>
  </>;
}
