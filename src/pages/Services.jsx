import { Link } from "react-router-dom";
import Icon from "../components/Icon";
import { services, site } from "../data/site";
import "./Services.css";

const serviceIcons = {
  "boiler-repairs": "boiler",
  "emergency-plumbers": "drop",
  "gas-engineers": "flame",
  "new-boiler-installation": "tools",
  "boiler-servicing": "spark",
  "central-heating": "radiator",
};

export default function Services() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Services</span>
          <h1>Everything you need from a London plumber.</h1>
          <p>
            We're a full-service plumbing, heating and gas company. Whatever's gone
            wrong — or is about to — there's a Gas Safe engineer on our team who can
            fix it. Same-day repairs, fixed prices, and no call-out charge.
          </p>
          <div className="page-hero__cta">
            <a href={site.phoneHref} className="btn btn--primary">
              <Icon name="phone" /> Call {site.phone}
            </a>
            <Link to="/contact" className="btn btn--ghost">Request a quote <Icon name="arrow" size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="services-list">
            {services.map((s, i) => (
              <article id={s.slug} key={s.slug} className={`service-row ${i % 2 ? "service-row--reverse" : ""}`}>
                <div className="service-row__media">
                  <img src={s.image} alt={s.title} />
                  <span className="service-row__badge">
                    <Icon name={serviceIcons[s.slug] || "tools"} size={22} color="#fff" />
                  </span>
                </div>
                <div>
                  <span className="eyebrow">0{i + 1} · Service</span>
                  <h2>{s.title}</h2>
                  <p>{s.long}</p>
                  <ul className="checks">
                    {s.bullets.map((b) => <li key={b}>{b}</li>)}
                  </ul>
                  <div className="service-row__cta">
                    <a href={site.phoneHref} className="btn btn--brand">
                      <Icon name="phone" size={18} /> Book now
                    </a>
                    <Link to="/contact" className="btn btn--ghost">Free quote</Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-banner section--dark">
        <div className="container cta-banner__inner">
          <div>
            <span className="eyebrow">Speak to an engineer</span>
            <h2>Not sure what's wrong? Just call us.</h2>
            <p>We'll diagnose it on the phone where we can, and book you in for a fix.</p>
          </div>
          <div className="cta-banner__buttons">
            <a href={site.phoneHref} className="btn btn--primary">
              <Icon name="phone" /> {site.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
