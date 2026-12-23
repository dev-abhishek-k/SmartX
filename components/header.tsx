"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { navigation } from "@/lib/site";
import { ArrowLink, Brand } from "@/components/brand";

export function Header() {
  const [open, setOpen] = useState(false);
  return <header className="site-header">
    <div className="nav-inner"><Brand />
      <nav className="desktop-nav" aria-label="Main navigation">{navigation.map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}</nav>
      <div className="nav-cta"><ArrowLink href="/membership">Become a member</ArrowLink></div>
      <button className="menu-toggle" type="button" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </div>
    <div id="mobile-navigation" className={`mobile-nav${open ? " is-open" : ""}`} hidden={!open}>
      {navigation.map(item => <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</Link>)}
      <Link className="mobile-nav-cta" href="/membership" onClick={() => setOpen(false)}>Become a member <span aria-hidden="true">↗</span></Link>
    </div>
  </header>;
}
