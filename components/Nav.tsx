"use client";

import { useEffect, useState } from "react";

const items = [
  { href: "#programme", label: "Programme" },
  { href: "#lieu", label: "Le lieu" },
  { href: "#hebergements", label: "Hébergements" },
  { href: "#reponse", label: "Votre réponse" },
  { href: "#liste", label: "Liste de mariage" },
  { href: "#photos", label: "Photos" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? "nav-scrolled" : ""} ${open ? "nav-open" : ""}`}>
      <div className="nav-inner">
        <a href="#accueil" className="nav-brand" onClick={() => setOpen(false)}>
          V <span>&</span> T
        </a>
        <button
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="nav-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="sr-only">Menu</span>
          <span aria-hidden className="nav-toggle-bars" />
        </button>
        <nav id="nav-menu" className="nav-menu">
          {items.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
