"use client";
import React, { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#about", label: "About", num: "01" },
    { href: "#skills", label: "Skills", num: "02" },
    { href: "#projects", label: "Projects", num: "03" },
    { href: "#experience", label: "Experience", num: "04" },
    { href: "#contact", label: "Contact", num: "05" },
  ];

  return (
    <>
      <nav className={scrolled ? "scrolled" : ""}>
        <a href="#hero" className="nav-logo">
          <span className="nav-logo-bracket">&lt;</span>
          VS
          <span className="nav-logo-bracket">/&gt;</span>
          <span className="nav-logo-dot" />
        </a>

        <ul className="nav-links">
          {links.map(l => (
            <li key={l.href}>
              <a href={l.href}>
                <span className="nav-num">{l.num}.</span> {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a href="mailto:vikassingh9620@gmail.com" className="nav-cta">Hire Me</a>

        <button
          className={`nav-menu-btn${mobileOpen ? " open" : ""}`}
          onClick={() => setMobileOpen(o => !o)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </nav>

      <div className={`mobile-nav${mobileOpen ? " open" : ""}`}>
        {links.map(l => (
          <a key={l.href} href={l.href} onClick={() => setMobileOpen(false)}>
            {l.label}
          </a>
        ))}
        <a href="mailto:vikassingh9620@gmail.com" className="mob-cta" onClick={() => setMobileOpen(false)}>
          Hire Me
        </a>
      </div>
    </>
  );
}
