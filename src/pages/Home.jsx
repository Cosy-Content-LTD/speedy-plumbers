import { Link } from "react-router-dom";
import Icon from "../components/Icon";
import { useEffect, useState } from "react";
import { site, usps, services, testimonials, neighbourhoods, heroSlides, photos, uspIcons as uspIconImgs } from "../data/site";
import "./Home.css";

const serviceIcons = {
  "boiler-repairs": "boiler",
  "emergency-plumbers": "drop",
  "gas-engineers": "flame",
  "new-boiler-installation": "tools",
  "boiler-servicing": "spark",
  "central-heating": "radiator",
};

export default function Home() {
  const [slide, setSlide] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setSlide((s) => (s + 1) % heroSlides.length), 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero__bg" aria-hidden="true">
          <span className="hero__blob hero__blob--1" />
          <span className="hero__blob hero__blob--2" />
        </div>
        <div className="container hero__inner">
          <div className="hero__content">
            <span className="badge"><span className="dot" /> Engineers available now across London</span>
            <h1>Emergency plumbing & boiler repair, <span className="grad">in London — fast.</span></h1>
            <p className="hero__lede">
              Burst pipe at 3am? Boiler down on the coldest night of the year? We're the
              24-hour Gas Safe team Londoners trust. Average arrival in under an hour.
            </p>
            <div className="hero__cta">
              <a href={site.phoneHref} className="btn btn--primary">
                <Icon name="phone" /> Call {site.phone}
              </a>
              <Link to="/services" className="btn btn--ghost">
                See all services <Icon name="arrow" size={18} />
              </Link>
            </div>
            <div className="hero__trust">
              <div className="hero__trust-item">
                <Icon name="shield" size={20} />
                <div><strong>Gas Safe</strong><span>Registered engineers</span></div>
              </div>
              <div className="hero__trust-item">
                <Icon name="star" size={20} />
                <div><strong>{site.rating}</strong><span>Average rating</span></div>
              </div>
              <div className="hero__trust-item">
                <Icon name="pound" size={20} />
                <div><strong>No call-out fee</strong><span>You only pay for the work</span></div>
              </div>
            </div>
          </div>

          <div className="hero__media">
            <div className="hero__slider">
              {heroSlides.map((src, i) => (
                <img
                  key={src}
                  src={src}
                  alt=""
                  className={`hero__slide ${i === slide ? "is-active" : ""}`}
                />
              ))}
              <div className="hero__slider-dots">
                {heroSlides.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setSlide(i)}
                    className={`hero__dot ${i === slide ? "is-active" : ""}`}
                    aria-label={`Slide ${i + 1}`}
                  />
                ))}
              </div>
            </div>

            <div className="hero__chip hero__chip--call">
              <span className="hero__chip-ic"><Icon name="phone" size={18} /></span>
              <div>
                <span>24/7 call line</span>
                <a href={site.phoneHref}><strong>{site.phone}</strong></a>
              </div>
            </div>

            <div className="hero__chip hero__chip--rating">
              <span className="hero__chip-ic"><Icon name="star" size={18} /></span>
              <div>
                <span>Rated</span>
                <strong>{site.rating}</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* USPs strip */}
      <section className="usps">
        <div className="container">
          <div className="usps__grid">
            {usps.map((u, i) => (
              <div className="usps__item" key={u.title}>
                <span className="usps__icon usps__icon--img">
                  <img src={uspIconImgs[i]} alt="" />
                </span>
                <div>
                  <strong>{u.title}</strong>
                  <p>{u.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">What we do</span>
            <h2>Full-service plumbing, heating & gas</h2>
            <p>From a dripping tap to a full system replacement — one team, one number, around the clock.</p>
          </div>
          <div className="grid grid--3">
            {services.map((s) => (
              <Link key={s.slug} to={`/services#${s.slug}`} className="card service-card">
                <div className="service-card__media">
                  <img src={s.image} alt="" />
                  <span className="service-card__icon">
                    <Icon name={serviceIcons[s.slug] || "tools"} size={20} color="#fff" />
                  </span>
                </div>
                <h3>{s.title}</h3>
                <p>{s.short}</p>
                <span className="service-card__more">
                  Learn more <Icon name="arrow" size={16} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why us — split */}
      <section className="section section--soft">
        <div className="container split">
          <div className="split__media">
            <img src={photos.left} alt="Speedy Plumbers engineer at work" className="split__img" />
            <div className="split__chip split__chip--1">
              <Icon name="clock" size={18} />
              <div><strong>Under 60 min</strong><span>average arrival</span></div>
            </div>
            <div className="split__chip split__chip--2">
              <Icon name="star" size={18} />
              <div><strong>{site.rating}</strong><span>from real customers</span></div>
            </div>
          </div>
          <div>
            <span className="eyebrow">Why London chooses us</span>
            <h2>Honest, qualified, and on call when it matters most</h2>
            <p>Every engineer on our team is fully qualified, Gas Safe registered and trained to the highest current standards. We won't sell you a new boiler if yours can be fixed, and we won't surprise you with a bill.</p>
            <ul className="checks">
              <li>Gas Safe registered, fully insured engineers</li>
              <li>Fixed, transparent pricing — no call-out charge</li>
              <li>Same-day repairs and next-day installations</li>
              <li>Vans stocked with the most common parts</li>
              <li>Tidy work, properly cleaned up after</li>
            </ul>
            <div className="split__cta">
              <Link to="/about" className="btn btn--brand">About our team</Link>
              <Link to="/contact" className="btn btn--ghost">Get in touch <Icon name="arrow" size={16} /></Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Reviews</span>
            <h2>Rated {site.rating} by Londoners</h2>
            <p>A handful of recent words from real customers across the capital.</p>
          </div>
          <div className="grid grid--3">
            {testimonials.slice(0, 6).map((t) => (
              <article className="card t-card" key={t.name + t.area}>
                <div className="t-card__stars" aria-label={`${t.rating} out of 5`}>
                  {[...Array(t.rating)].map((_, i) => (
                    <Icon key={i} name="star" size={16} color="#f5a623" strokeWidth={1.5} />
                  ))}
                </div>
                <p className="t-card__text">"{t.text}"</p>
                <footer className="t-card__by">
                  <strong>{t.name}</strong>
                  <span>{t.area}</span>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Areas teaser */}
      <section className="section section--soft">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Where we work</span>
            <h2>Covering all of central & west London</h2>
            <p>If you're in any London postcode, we're nearby. Here's a snapshot of the neighbourhoods we work in every day.</p>
          </div>
          <div className="areas-pills">
            {neighbourhoods.slice(0, 28).map((n) => (
              <span className="area-pill" key={n}><Icon name="pin" size={12} /> {n}</span>
            ))}
            <Link to="/areas" className="area-pill area-pill--more">
              See all areas <Icon name="arrow" size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="cta-banner section--dark">
        <div className="container cta-banner__inner">
          <div>
            <span className="eyebrow">Don't wait — water damage gets worse</span>
            <h2>Speak to an engineer right now.</h2>
            <p>Lines open 24 hours a day, every day of the year.</p>
          </div>
          <div className="cta-banner__buttons">
            <a href={site.phoneHref} className="btn btn--primary">
              <Icon name="phone" /> Call {site.phone}
            </a>
            <Link to="/contact" className="btn btn--light">
              Request a callback
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
