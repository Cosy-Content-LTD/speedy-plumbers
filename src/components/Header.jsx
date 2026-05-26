import { useState, useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import Icon from "./Icon";
import { site } from "../data/site";
import "./Header.css";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/areas", label: "Areas" },
  { to: "/contact", label: "Contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <div className="topbar">
        <div className="container topbar__row">
          <span className="topbar__pill"><span className="dot" /> 24/7 emergency line open now</span>
          <div className="topbar__meta">
            <span><Icon name="pin" size={14} /> {site.address}</span>
            <span><Icon name="clock" size={14} /> {site.hours}</span>
          </div>
        </div>
      </div>

      <header className={`header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="container header__inner">
          <Link to="/" className="brand" aria-label={site.name}>
            <img src={site.logo} alt="Speedy Plumbers 24/7" className="brand__logo" />
          </Link>

          <nav className="nav" aria-label="Primary">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end} className="nav__link">
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="header__cta">
            <a href={site.phoneHref} className="phone-pill" aria-label={`Call ${site.phone}`}>
              <Icon name="phone" size={18} />
              <span>{site.phone}</span>
            </a>
            <button
              type="button"
              className="burger"
              aria-label="Open menu"
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
            >
              <Icon name={open ? "close" : "menu"} size={24} />
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-drawer ${open ? "is-open" : ""}`} role="dialog" aria-modal="true" aria-hidden={!open}>
        <nav className="mobile-drawer__nav" aria-label="Mobile">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className="mobile-drawer__link" onClick={() => setOpen(false)}>
              {l.label}
              <Icon name="arrow" size={18} />
            </NavLink>
          ))}
        </nav>
        <div className="mobile-drawer__cta">
          <a href={site.phoneHref} className="btn btn--primary" style={{ width: "100%" }}>
            <Icon name="phone" size={18} /> Call {site.phone}
          </a>
        </div>
      </div>
      {open && <div className="mobile-backdrop" onClick={() => setOpen(false)} />}
    </>
  );
}
