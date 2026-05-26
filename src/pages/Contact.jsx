import { useState } from "react";
import Icon from "../components/Icon";
import { site, services } from "../data/site";
import "./Contact.css";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "", phone: "", email: "", postcode: "", service: services[0].title, message: "",
  });

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Contact</span>
          <h1>Get in touch — we'll call you back fast.</h1>
          <p>{site.callbackPromise}. Or, for emergencies, ring us straight away.</p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-split">
          <div className="contact-info">
            <div className="contact-card contact-card--primary">
              <Icon name="phone" size={26} />
              <div>
                <span className="muted">Call now — 24/7</span>
                <a href={site.phoneHref} className="contact-card__big">{site.phone}</a>
              </div>
            </div>

            <div className="contact-card">
              <Icon name="pin" size={22} />
              <div>
                <span className="muted">Office address</span>
                <strong>{site.address}</strong>
              </div>
            </div>

            <div className="contact-card">
              <Icon name="clock" size={22} />
              <div>
                <span className="muted">Opening hours</span>
                <strong>{site.hours}</strong>
                <span className="muted" style={{ fontSize: ".85rem" }}>Mon–Sun, all year round</span>
              </div>
            </div>

            <div className="contact-card">
              <Icon name="shield" size={22} />
              <div>
                <span className="muted">Accreditations</span>
                <strong>Gas Safe registered · Fully insured</strong>
              </div>
            </div>

            <a href={site.phoneHref} className="btn btn--primary" style={{ width: "100%" }}>
              <Icon name="phone" /> Call {site.phone}
            </a>
          </div>

          <div className="contact-form-wrap">
            {sent ? (
              <div className="contact-form contact-form--success">
                <div className="icon-tile" style={{ background: "var(--brand-50)" }}>
                  <Icon name="check" size={26} color="var(--success)" />
                </div>
                <h3>Thanks — we'll be in touch shortly.</h3>
                <p>
                  Your message has been received. One of our team will call you back within
                  around half an hour. For anything urgent, please ring us on{" "}
                  <a href={site.phoneHref}><strong>{site.phone}</strong></a>.
                </p>
                <button className="btn btn--ghost" onClick={() => { setSent(false); setForm({ name: "", phone: "", email: "", postcode: "", service: services[0].title, message: "" }); }}>
                  Send another message
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={onSubmit} noValidate>
                <h3>Request a callback</h3>
                <p className="muted">We'll get back to you in around 30 minutes.</p>

                <div className="form-row">
                  <label>
                    <span>Your name</span>
                    <input required type="text" value={form.name} onChange={update("name")} placeholder="Jane Doe" />
                  </label>
                  <label>
                    <span>Phone number</span>
                    <input required type="tel" value={form.phone} onChange={update("phone")} placeholder="07…" />
                  </label>
                </div>

                <div className="form-row">
                  <label>
                    <span>Email <em>(optional)</em></span>
                    <input type="email" value={form.email} onChange={update("email")} placeholder="you@example.com" />
                  </label>
                  <label>
                    <span>Your postcode</span>
                    <input required type="text" value={form.postcode} onChange={update("postcode")} placeholder="e.g. NW1 6RG" />
                  </label>
                </div>

                <label>
                  <span>What can we help with?</span>
                  <select value={form.service} onChange={update("service")}>
                    {services.map((s) => <option key={s.slug}>{s.title}</option>)}
                    <option>Something else</option>
                  </select>
                </label>

                <label>
                  <span>Message</span>
                  <textarea rows={5} value={form.message} onChange={update("message")} placeholder="A few details about the job — when did it start, what have you tried…" />
                </label>

                <button type="submit" className="btn btn--brand">
                  <Icon name="mail" size={18} /> Send message
                </button>
                <p className="form-tiny">
                  In an emergency, please call us — it's the fastest way to get an engineer to you.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">FAQ</span>
            <h2>A few quick questions, answered</h2>
          </div>
          <div className="faq">
            {[
              { q: "How fast can you get to me?", a: "We aim to be with you in under an hour for emergencies anywhere in central London, and within 90 minutes for the rest of our coverage area." },
              { q: "Do you charge a call-out fee?", a: "No. We never charge to come out and look. You only pay for the work you've agreed to." },
              { q: "Are your engineers Gas Safe registered?", a: "Yes — every gas engineer on our team is on the Gas Safe register, and we're happy to show ID on arrival." },
              { q: "What boiler brands do you work on?", a: "All major brands — Worcester, Vaillant, Baxi, Ideal, Glow-worm, Potterton, Viessmann, ATAG and more." },
              { q: "Do you handle landlord gas safety certificates?", a: "Yes — we issue Landlord Gas Safety Records (CP12) on the day of the inspection." },
              { q: "How do I pay?", a: "Card, bank transfer or cash, whichever's easiest. We'll send a VAT invoice for your records." },
            ].map((f) => (
              <details className="faq__item" key={f.q}>
                <summary>{f.q}<Icon name="arrow" size={16} /></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
