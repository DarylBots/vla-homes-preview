"use client";

import { useState } from "react";

const links = [
  { href: "#homes", label: "Our Homes" },
  { href: "#development", label: "In Development" },
  { href: "#about", label: "About" },
  { href: "#questions", label: "FAQ" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#home" aria-label="VLA Homes home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/vla-homes-horizontal.png" alt="VLA Homes — People, Homes, Opportunity" />
        </a>
        <nav className="desktop-nav" aria-label="Primary">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
          <a className="button button-small" href="#interest">
            Join Interest List
          </a>
        </nav>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open ? (
        <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
          <a className="button" href="#interest" onClick={() => setOpen(false)}>
            Join Interest List
          </a>
        </nav>
      ) : null}
    </header>
  );
}
