import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Icon from "../components/Icon";
import { neighbourhoods, postcodes, site } from "../data/site";
import "./Areas.css";

function groupPostcodes(codes) {
  const groups = {};
  for (const c of codes) {
    const prefix = c.match(/^[A-Z]+/)[0];
    (groups[prefix] = groups[prefix] || []).push(c);
  }
  return groups;
}

const groupNames = {
  W:   "West London",
  SW:  "South-West London",
  NW:  "North-West London",
  N:   "North London",
  WC:  "Central London",
  TW:  "Twickenham & West",
};

export default function Areas() {
  const [query, setQuery] = useState("");
  const groups = useMemo(() => groupPostcodes(postcodes), []);
  const q = query.trim().toLowerCase();
  const filteredHoods = useMemo(
    () => neighbourhoods.filter((n) => n.toLowerCase().includes(q)),
    [q]
  );

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Areas covered</span>
          <h1>London-wide service. Engineers close to you, 24/7.</h1>
          <p>
            From central London to the outer boroughs, our engineers are spread across the
            capital so we can reach you fast — usually in under an hour.
          </p>
          <div className="page-hero__cta">
            <a href={site.phoneHref} className="btn btn--primary">
              <Icon name="phone" /> Call {site.phone}
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="areas-search">
            <Icon name="pin" size={18} />
            <input
              type="search"
              placeholder="Find your neighbourhood (e.g. Camden, Chelsea…)"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search neighbourhoods"
            />
          </div>

          <div className="section-head" style={{ textAlign: "left", marginTop: 48 }}>
            <span className="eyebrow">Neighbourhoods</span>
            <h2 style={{ margin: 0 }}>Where we work, every day</h2>
          </div>

          {filteredHoods.length > 0 ? (
            <div className="areas-pills areas-pills--left">
              {filteredHoods.map((n) => (
                <span className="area-pill" key={n}><Icon name="pin" size={12} /> {n}</span>
              ))}
            </div>
          ) : (
            <p className="muted">No matches. Call us anyway — if you're in London, we cover it.</p>
          )}
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="section-head" style={{ textAlign: "left", marginBottom: 24 }}>
            <span className="eyebrow">Postcodes</span>
            <h2 style={{ margin: 0 }}>Every London postcode we cover</h2>
          </div>
          <div className="postcode-grid">
            {Object.entries(groups).map(([prefix, codes]) => (
              <div className="postcode-card" key={prefix}>
                <div className="postcode-card__head">
                  <span className="postcode-card__prefix">{prefix}</span>
                  <div>
                    <strong>{groupNames[prefix] || prefix}</strong>
                    <span>{codes.length} postcodes</span>
                  </div>
                </div>
                <div className="postcode-card__codes">
                  {codes.map((c) => <span key={c} className="postcode-chip">{c}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-banner section--dark">
        <div className="container cta-banner__inner">
          <div>
            <span className="eyebrow">Don't see your area?</span>
            <h2>Call us — we probably still cover it.</h2>
            <p>We service most of Greater London. If you're nearby, we'll come.</p>
          </div>
          <div className="cta-banner__buttons">
            <a href={site.phoneHref} className="btn btn--primary">
              <Icon name="phone" /> {site.phone}
            </a>
            <Link to="/contact" className="btn btn--light">Contact us</Link>
          </div>
        </div>
      </section>
    </>
  );
}
