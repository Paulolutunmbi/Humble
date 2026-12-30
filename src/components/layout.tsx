import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { profiles, site } from "@/data/site";
import { reveal } from "@/reveal";

const sections = [
  { label: "Work", hash: "work" },
  { label: "About", hash: "about" },
  { label: "Experience", hash: "experience" },
  { label: "Contact", hash: "contact" },
];

export function External({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header wrap">
      <Link to="/" className="wordmark" onClick={() => setOpen(false)}>
        {site.name}
      </Link>
      <button
        ref={toggle}
        type="button"
        className="menu-toggle"
        aria-expanded={open}
        aria-controls="site-nav"
        onClick={() => setOpen(!open)}
      >
        {open ? "Close" : "Menu"}
      </button>
      <nav id="site-nav" aria-label="Main" data-open={open}>
        <div>
          {sections.map(({ label, hash }) => (
            <Link key={hash} to="/" hash={hash} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
          <a href={site.cv}>Download CV</a>
        </div>
      </nav>
    </header>
  );
}

export function Contact() {
  return (
    <section ref={reveal} id="contact" className="contact wrap" aria-labelledby="contact-title">
      <h2 id="contact-title">Have a project, an opportunity or something interesting to share?</h2>
      <p>
        <a className="email" href={`mailto:${site.email}`}>
          {site.email}
        </a>
      </p>
      <ul className="inline-links">
        {profiles.map(({ label, url }) => (
          <li key={label}>
            <External href={url}>{label}</External>
          </li>
        ))}
        <li>
          <a href={site.cv}>Download CV</a>
        </li>
      </ul>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="site-footer wrap">
      <p>
        {site.fullName}, also {site.handle} online
      </p>
      <p>Computer Science, LAUTECH, Nigeria</p>
    </footer>
  );
}
