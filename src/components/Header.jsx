import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  ["Approach", "#approach"],
  ["Journey", "#journey"],
  ["Expertise", "#expertise"],
  ["Projects", "#projects"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""}`}>
      <a className="brand" href="#top" aria-label="Axiom Build London home">
        <span className="brand-mark" aria-hidden="true"><i /><i /></span>
        <span><strong>AXIOM</strong><small>BUILD LONDON</small></span>
      </a>

      <nav className="desktop-nav" aria-label="Primary navigation">
        {links.map(([label, href]) => <a href={href} key={label}>{label}</a>)}
      </nav>

      <a className="header-cta" href="#contact">Discuss a project</a>

      <button
        className="menu-button"
        type="button"
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>

      <nav className="mobile-nav" aria-label="Mobile navigation">
        {links.map(([label, href]) => (
          <a href={href} key={label} onClick={() => setOpen(false)}>{label}</a>
        ))}
        <a href="#contact" onClick={() => setOpen(false)}>Discuss a project</a>
      </nav>
    </header>
  );
}
