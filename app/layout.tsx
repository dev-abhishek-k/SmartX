import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL("https://samratx.com"),
  title: { default: "Samratx Business Club | Business, Built Together", template: "%s | Samratx Business Club" },
  description: site.description,
  openGraph: { title: "Samratx Business Club", description: site.description, type: "website", siteName: site.name },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><a className="skip-link" href="#main">Skip to content</a><Header /><main id="main">{children}</main><Footer /></body></html>;
}
