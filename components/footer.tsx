import Link from "next/link";
import { ArrowUpRight, Instagram, Linkedin } from "lucide-react";
import { Brand } from "@/components/brand";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-about">
          <Brand footer />
          <p>A community for the people building what comes next.</p>
          <a className="footer-email" href={`mailto:${site.email}`}>
            {site.email}
            <ArrowUpRight size={15} />
          </a>
        </div>
        <div className="footer-column">
          <span className="footer-label">Explore</span>
          <Link href="/about">About us</Link>
          <Link href="/membership">Membership</Link>
          <Link href="/events">Events & activities</Link>
        </div>
        <div className="footer-column">
          <span className="footer-label">Say hello</span>
          <Link href="/contact">Contact</Link>
          <a href={`mailto:${site.email}`}>Send us an email</a>
          <span className="footer-placeholder">
            Social links · to be supplied
          </span>
        </div>
        <div
          className="footer-social"
          aria-label="Social media links pending official accounts"
        >
          <span className="social-mark">
            <Linkedin size={16} aria-hidden="true" />
          </span>
          <span className="social-mark">
            <Instagram size={16} aria-hidden="true" />
          </span>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Samratx Business Club</span>
        <span className="footer-legal">
          <Link href="/privacy">Privacy policy</Link>
          <Link href="/terms">Terms & conditions</Link>
        </span>
        <span>Made for meaningful connections.</span>
      </div>
    </footer>
  );
}
