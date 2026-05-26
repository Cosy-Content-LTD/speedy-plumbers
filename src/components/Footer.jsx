import { Link } from "react-router-dom";
import Icon from "./Icon";
import { site, services } from "../data/site";
import "./Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__col footer__col--brand">
          <Link to="/" className="brand brand--dark" aria-label={site.name}>
            <span className="footer__logo-wrap">
              <img src={site.logo} alt="Speedy Plumbers 24/7" />
            </span>
          </Link>
          <p className="footer__about">
            London's trusted 24-hour emergency plumbing, heating and gas service.
            Gas Safe registered, fully insured engineers — with no call-out charge.
          </p>
          <div className="footer__badges">
            <span className="footer__badge"><Icon name="shield" size={16} /> Gas Safe</span>
            <span className="footer__badge"><Icon name="star" size={16} /> {site.rating} rated</span>
            <span className="footer__badge"><Icon name="clock" size={16} /> 24/7</span>
          </div>
        </div>

        <div className="footer__col">
          <h4>Services</h4>
          <ul>
            {services.map((s) => (
              <li key={s.slug}><Link to={`/services#${s.slug}`}>{s.title}</Link></li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h4>Company</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About us</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/areas">Areas covered</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer__col">
          <h4>Contact</h4>
          <ul className="footer__contact">
            <li>
              <Icon name="phone" size={16} />
              <a href={site.phoneHref}>{site.phone}</a>
            </li>
            <li>
              <Icon name="pin" size={16} />
              <span>{site.address}</span>
            </li>
            <li>
              <Icon name="clock" size={16} />
              <span>{site.hours}</span>
            </li>
          </ul>
          <a href={site.phoneHref} className="btn btn--primary btn--sm" style={{ marginTop: 12 }}>
            <Icon name="phone" size={16} /> Call now
          </a>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <span>© {site.copyrightYear}–{year} {site.name}. All rights reserved.</span>
          <span className="footer__small">Gas Safe registered · Fully insured · London-wide service</span>
        </div>
      </div>
    </footer>
  );
}
