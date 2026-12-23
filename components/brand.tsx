import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <Link
      className={`brand${footer ? " brand-footer" : ""}`}
      href="/"
      aria-label="Samratx Business Club home"
    >
      <Image
        className="brand-logo"
        src="/samratx-logo.jpeg"
        alt="Samratx Business Club"
        width={320}
        height={128}
        priority
      />
    </Link>
  );
}

export function ArrowLink({
  href,
  children,
  variant = "dark",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "dark" | "light";
}) {
  return (
    <Link className={`button button-${variant}`} href={href}>
      {children}
      <ArrowUpRight size={16} strokeWidth={1.7} aria-hidden="true" />
    </Link>
  );
}
