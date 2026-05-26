import { Link } from "react-router-dom";
import Icon from "../components/Icon";
import { site, photos } from "../data/site";
import "./About.css";

const values = [
  { icon: "shield", title: "Qualified & safe", text: "Every engineer is Gas Safe registered, fully insured and continually trained on the latest equipment." },
  { icon: "pound",  title: "Honest pricing",  text: "No call-out fees. Fixed quotes before we start. The price you're told is the price you pay." },
  { icon: "clock",  title: "Always on",       text: "24 hours a day, 7 days a week, 365 days a year. Including Christmas day." },
  { icon: "star",   title: "Genuinely caring", text: "We treat your home the way we treat ours — boots off, dust sheets down, mess cleaned up." },
];

const stats = [
  { k: "10k+", v: "Jobs completed" },
  { k: "60 min", v: "Average arrival" },
  { k: site.rating, v: "Customer rating" },
  { k: "24/7", v: "On-call team" },
];

export default function About() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">About us</span>
          <h1>A London plumbing team you can actually trust.</h1>
          <p>
            Speedy Plumbers 24/7 was started with one mission — give Londoners a
            plumber they can rely on, at any hour, with no nasty surprises on the bill.
            Years later, that's still all we do.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container about-split">
          <div className="about-media">
            <img src={photos.slider3} alt="Our engineer at work" className="about-media__img" />
            <div className="about-media__badge">
              <Icon name="shield" size={20} />
              <div>
                <strong>Gas Safe</strong>
                <span>Registered company</span>
              </div>
            </div>
          </div>
          <div>
            <span className="eyebrow">Our story</span>
            <h2>Built on word-of-mouth, the old-fashioned way.</h2>
            <p>
              We don't have a flashy showroom or a giant marketing budget. What we
              have is a small, experienced team of plumbers and gas engineers who
              show up on time, do the job properly, and treat your home with respect.
              Most of our work comes from customers recommending us to their friends
              and neighbours — and that's exactly how we like it.
            </p>
            <p>
              Whether you've got a midnight emergency or you're planning a new boiler
              install, you'll get the same approach: clear advice, fair prices, and a
              tidy job.
            </p>
            <Link to="/contact" className="btn btn--brand">Get in touch <Icon name="arrow" size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">What we stand for</span>
            <h2>Four things we won't compromise on</h2>
          </div>
          <div className="grid grid--4">
            {values.map((v) => (
              <div className="card value-card" key={v.title}>
                <div className="icon-tile"><Icon name={v.icon} size={26} /></div>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="stats">
            {stats.map((s) => (
              <div className="stats__item" key={s.v}>
                <strong>{s.k}</strong>
                <span>{s.v}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-banner section--dark">
        <div className="container cta-banner__inner">
          <div>
            <span className="eyebrow">Get in touch</span>
            <h2>Got a job for us? Let's talk.</h2>
            <p>Lines open 24 hours — emergency or planned, we're here.</p>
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
