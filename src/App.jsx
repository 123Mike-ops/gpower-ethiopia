import React, { useEffect, useRef, useState } from "react";
import "./index.css";
import install1 from "./assets/install1.jpg";
import install2 from "./assets/install2.jpg";
import install3 from "./assets/install3.jpg";
import install4 from "./assets/install4.jpg";
import install5 from "./assets/install5.jpg";
import install6 from "./assets/install6.jpg";
import install7 from "./assets/install7.jpg";
import back from "./assets/back.jpg";

const IMAGES = {
  install1: install1,
  install2: install2,
  install3: install3,
  install4: install4,
  install5: install5,
  install6: install6,
  install7: install7,
  back: back
};


/* ------------------------------------------------------------------ */
/*  G-POWER ETHIOPIA — Lithium Energy Storage & Hybrid Solar Systems  */
/* ------------------------------------------------------------------ */

const PHONE = "+251925589878";
const PHONE_TEL = "tel:+251925589878";
const WHATSAPP = "https://wa.me/251925589878";

const PRODUCTS = [
  {
    tag: "01",
    name: "LiFePO₄ Battery Storage",
    desc: "Lithium Iron Phosphate wall-mount energy storage. The safest lithium chemistry available — stable under heat, immune to thermal runaway, built for daily deep cycling.",
    img: IMAGES.install1,
    spec: "6,000+ CYCLES · 12YR LIFE",
  },
  {
    tag: "02",
    name: "Hybrid Inverter Systems",
    desc: "All-in-one solar charge inverters that switch between grid, solar and battery automatically — silent, no fumes, indoor-rated.",
    img: IMAGES.back,
    spec: "3300VA · MPPT SOLAR CHARGE",
  },
  {
    tag: "03",
    name: "Scalable Battery Arrays",
    desc: "Stack modules side-by-side as your load grows. Every array we install is upgradeable — no need to replace what's already on the wall.",
    img: IMAGES.install4,
    spec: "MODULAR · FIELD-EXPANDABLE",
  },
  {
    tag: "04",
    name: "Lithium-Ion Batteries",
    desc: "High energy-density cells for compact installs where wall space is tight but capacity requirements are not.",
    img: null,
    spec: "HIGH DENSITY",
  },
  {
    tag: "05",
    name: "Solar Panels",
    desc: "Monocrystalline panels sized to your roof and your load — paired and commissioned as one system, not sold as loose parts.",
    img: null,
    spec: "MONO-Si",
  },
  {
    tag: "06",
    name: "Solar Street Lights",
    desc: "Self-contained solar lighting for compounds, gates and access roads. No trenching, no grid dependency.",
    img: null,
    spec: "OFF-GRID",
  },
];

const GALLERY = [
  { img: IMAGES.install3, caption: "Server room backup — dual battery bank" },
  { img: IMAGES.install5, caption: "SAKO hybrid inverter with LiFePO₄ pack" },
  { img: IMAGES.install2, caption: "Residential wall install, load center integrated" },
  { img: IMAGES.install7, caption: "Rack-mounted battery bank, commercial site" },
  { img: IMAGES.install6, caption: "Four-module array, kitchen utility wall" },
  { img: IMAGES.install4, caption: "Compact stack — three-battery residential setup" },
];

const FEATURES = [
  "Advanced Lithium Iron Phosphate (LiFePO₄) chemistry",
  "Silent operation — no noise",
  "No smoke, clean and environmentally friendly",
  "5-year comprehensive warranty",
  "6,000+ life cycles — up to 12 years lifespan",
  "High-performance hybrid inverter system",
  "Scalable & upgradeable without replacing existing system",
  "Zero maintenance cost",
  "Safe, efficient, and reliable energy solution",
];

const STATS = [
  { value: "5", unit: "YR", label: "Comprehensive warranty" },
  { value: "6,000+", unit: "", label: "Charge cycles" },
  { value: "12", unit: "YR", label: "Expected lifespan" },
  { value: "0", unit: "", label: "Maintenance cost" },
];

/* ---------------------------- helpers ---------------------------- */

function useReveal() {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setShown(true);
        });
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, shown];
}

function Reveal({ children, delay = 0, className = "" }) {
  const [ref, shown] = useReveal();
  return (
    <div
      ref={ref}
      className={`reveal ${shown ? "reveal-in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* ------------------------- status readout ------------------------- */

function StatusPanel() {
  return (
    <div className="statuspanel">
      <div className="statuspanel-head">
        <span className="dot" />
        <span>SYSTEM ONLINE</span>
        <span className="statuspanel-time">GRID + SOLAR + BATTERY</span>
      </div>
      <div className="statuspanel-row">
        <span>BATTERY</span>
        <div className="bars">
          <i style={{ animationDelay: "0ms" }} />
          <i style={{ animationDelay: "120ms" }} />
          <i style={{ animationDelay: "240ms" }} />
          <i style={{ animationDelay: "360ms" }} />
        </div>
        <span className="statuspanel-pct">100%</span>
      </div>
      <div className="statuspanel-row">
        <span>SOLAR IN</span>
        <span className="statuspanel-value">2.4 kW</span>
      </div>
      <div className="statuspanel-row">
        <span>LOAD</span>
        <span className="statuspanel-value">870 W</span>
      </div>
      <div className="statuspanel-row">
        <span>MODE</span>
        <span className="statuspanel-value accent">SILENT / NO OUTAGE</span>
      </div>
    </div>
  );
}

/* ------------------------------ nav ------------------------------- */

function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav">
      <div className="nav-inner">
        <a className="brand" href="#top">
          <span className="brand-mark">G</span>
          <span className="brand-text">
            G-POWER<span className="brand-sub">ETHIOPIA</span>
          </span>
        </a>
        <nav className={`nav-links ${open ? "nav-links-open" : ""}`}>
          <a href="#products" onClick={() => setOpen(false)}>Products</a>
          <a href="#gallery" onClick={() => setOpen(false)}>Installations</a>
          <a href="#why" onClick={() => setOpen(false)}>Why LiFePO₄</a>
          <a href="#contact" onClick={() => setOpen(false)}>Contact</a>
          <a className="nav-cta" href={PHONE_TEL} onClick={() => setOpen(false)}>
            Call {PHONE}
          </a>
        </nav>
        <button className="nav-burger" onClick={() => setOpen((v) => !v)} aria-label="Menu">
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}

/* ------------------------------ hero ------------------------------- */

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">LITHIUM ENERGY STORAGE · ADDIS ABABA</p>
          <h1>
            Power that
            <br />
            doesn&rsquo;t blink.
          </h1>
          <p className="hero-lede">
            G-Power Ethiopia installs LiFePO₄ battery banks and hybrid solar
            inverters that carry your home or business straight through a
            grid outage &mdash; silently, with no smoke, and no maintenance bill
            afterward.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href={PHONE_TEL}>Call Samuel Fekadu</a>
            <a className="btn btn-ghost" href={WHATSAPP} target="_blank" rel="noreferrer">
              WhatsApp us
            </a>
          </div>
          <div className="hero-trust">
            <span>5-year warranty</span>
            <span className="sep">/</span>
            <span>6,000+ cycles</span>
            <span className="sep">/</span>
            <span>Zero maintenance</span>
          </div>
        </div>
        <div className="hero-visual">
          <StatusPanel />
        </div>
      </div>
    </section>
  );
}

/* --------------------------- problem strip -------------------------- */

function ProblemStrip() {
  return (
    <section className="problem">
      <Reveal>
        <p className="eyebrow">THE PROBLEM WE SOLVE</p>
        <p className="problem-text">
          Grid power in Ethiopia goes out without warning. Generators are loud,
          expensive to run, and need constant fuel and servicing. A G-Power
          LiFePO₄ system picks up the load the instant the grid drops &mdash;
          no start-up delay, no diesel, no noise &mdash; and recharges itself
          from the sun the next day.
        </p>
      </Reveal>
    </section>
  );
}

/* ----------------------------- products ------------------------------ */

function ProductCard({ p, i }) {
  return (
    <Reveal delay={i * 60} className="product-card-wrap">
      <article className="product-card">
        {p.img ? (
          <div className="product-media">
            <img src={p.img} alt={p.name} loading="lazy" />
          </div>
        ) : (
          <div className="product-media product-media-empty">
            <svg viewBox="0 0 64 64" width="42" height="42" aria-hidden="true">
              <path
                d="M32 4 L52 16 V48 L32 60 L12 48 V16 Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path d="M32 4 V32 M32 32 L52 16 M32 32 L12 16 M32 32 V60"
                fill="none" stroke="currentColor" strokeWidth="1.4" opacity="0.5" />
            </svg>
          </div>
        )}
        <div className="product-body">
          <div className="product-top">
            <span className="product-tag">{p.tag}</span>
            <span className="product-spec">{p.spec}</span>
          </div>
          <h3>{p.name}</h3>
          <p>{p.desc}</p>
        </div>
      </article>
    </Reveal>
  );
}

function Products() {
  return (
    <section className="products" id="products">
      <Reveal>
        <p className="eyebrow">WHAT WE INSTALL</p>
        <h2 className="section-title">Six products. One integrated system.</h2>
      </Reveal>
      <div className="product-grid">
        {PRODUCTS.map((p, i) => (
          <ProductCard p={p} i={i} key={p.name} />
        ))}
      </div>
    </section>
  );
}

/* ------------------------------ gallery ------------------------------- */

function Gallery() {
  return (
    <section className="gallery" id="gallery">
      <Reveal>
        <p className="eyebrow">FIELD INSTALLATIONS</p>
        <h2 className="section-title">Recently commissioned by our team.</h2>
      </Reveal>
      <div className="gallery-grid">
        {GALLERY.map((g, i) => (
          <Reveal delay={i * 50} key={g.caption} className="gallery-item-wrap">
            <figure className="gallery-item">
              <img src={g.img} alt={g.caption} loading="lazy" />
              <figcaption>{g.caption}</figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* -------------------------- feature readout --------------------------- */

function Why() {
  return (
    <section className="why" id="why">
      <div className="why-grid">
        <Reveal>
          <p className="eyebrow">WHY LiFePO₄</p>
          <h2 className="section-title">
            The chemistry that doesn&rsquo;t
            <br />
            catch fire, degrade, or ask for
            <br />
            anything back.
          </h2>
          <p className="why-lede">
            Lithium Iron Phosphate is the most thermally stable lithium
            chemistry on the market &mdash; the reason we build every system
            around it instead of cheaper alternatives.
          </p>
        </Reveal>
        <Reveal delay={100}>
          <div className="readout">
            <div className="readout-head">
              <span className="dot dot-amber" />
              SPEC READOUT
            </div>
            <ul>
              {FEATURES.map((f) => (
                <li key={f}>
                  <span className="chevron">&gt;</span> {f}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------- stats -------------------------------- */

function Stats() {
  return (
    <section className="stats">
      <div className="stats-grid">
        {STATS.map((s, i) => (
          <Reveal delay={i * 70} key={s.label} className="stat-wrap">
            <div className="stat">
              <div className="stat-value">
                {s.value}
                <span className="stat-unit">{s.unit}</span>
              </div>
              <div className="stat-label">{s.label}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------- contact -------------------------------- */

function Contact() {
  return (
    <section className="contact" id="contact">
      <Reveal>
        <p className="eyebrow">GET A QUOTE</p>
        <h2 className="section-title">
          Tell us your load. We&rsquo;ll size the system.
        </h2>
      </Reveal>
      <Reveal delay={100}>
        <div className="nameplate">
          <div className="nameplate-row nameplate-title">
            <span>ALL-IN-ONE ENERGY CONTACT</span>
            <span className="nameplate-badge">G-POWER</span>
          </div>
          <div className="nameplate-row">
            <span>Company</span>
            <span>G-Power Ethiopia</span>
          </div>
          <div className="nameplate-row">
            <span>Contact person</span>
            <span>Samuel Fekadu</span>
          </div>
          <div className="nameplate-row">
            <span>Phone / WhatsApp</span>
            <span>{PHONE}</span>
          </div>
          <div className="nameplate-row">
            <span>Products</span>
            <span>Li-ion &amp; LiFePO₄ batteries, hybrid inverters, solar panels, solar street lights</span>
          </div>
          <div className="nameplate-actions">
            <a className="btn btn-primary" href={PHONE_TEL}>Call now</a>
            <a className="btn btn-ghost" href={WHATSAPP} target="_blank" rel="noreferrer">
              Message on WhatsApp
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* -------------------------------- footer --------------------------------- */

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <span>&copy; {new Date().getFullYear()} G-Power Ethiopia. LiFePO₄ energy storage &amp; hybrid solar systems.</span>
        <a href={PHONE_TEL}>{PHONE}</a>
      </div>
    </footer>
  );
}

/* --------------------------------- app ----------------------------------- */

export default function App() {
  return (
    <div className="app">
      <Nav />
      <Hero />
      <ProblemStrip />
      <Products />
      <Gallery />
      <Why />
      <Stats />
      <Contact />
      <Footer />
    </div>
  );
}
