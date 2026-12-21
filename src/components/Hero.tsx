const ventures = [
  {
    name: "MKH Collective",
    label: "CPG Consulting",
    desc: "Data-driven consulting for CPG brands at every stage of growth — growth strategy, procurement, and operations in one integrated practice.",
    href: "https://www.mkhcollective.com",
  },
  {
    name: "Halite Intelligence",
    label: "Consumer Identity Infrastructure",
    desc: "Consumer identity infrastructure for AI commerce — one consented, portable profile that travels with the shopper from brand to brand, so they arrive already known.",
    href: "https://haliteintelligence.com",
  },
  {
    name: "Nnu Botanica",
    label: "Brand & Founder",
    desc: "A beauty brand rooted in ancestral botanicals — because representation in beauty is not a trend, it is a necessity.",
    href: "https://nnubotanica.com",
  },
  {
    name: "Aura",
    label: "AI Beauty App",
    desc: "An AI-powered beauty and fragrance tracker — discover, organize, and explore your personal scent universe with smart search, daily logging, and personalized recommendations.",
    href: "https://aura-chi-three.vercel.app/",
  },
];

export default function Hero() {
  return (
    <section id="hero" className="hero">
      {/* ── Label + Heading ── */}
      <div className="hero-intro">
        <p className="eyebrow" style={{ marginBottom: "24px" }}>Meet Marie K. Ozenua</p>

        <h1 className="heading heading-xl">
          An operations strategist, AI builder &amp; founder making{" "}
          <span>real impact</span>{" "}
          at the intersection of consumer, beauty and technology.
        </h1>
      </div>

      {/* ── "A look into her world" ── */}
      <div className="wrap">
        <div className="hero-world">
          <p>A look into her world</p>
          <span aria-hidden="true" />
        </div>

        {/* ── Venture cards ── */}
        <div className="hero-ventures">
          {ventures.map((v) => (
            <a
              key={v.name}
              href={v.href}
              target="_blank"
              rel="noopener noreferrer"
              className="card venture-card"
            >
              <h3>
                {v.name} <span className="arrow" aria-hidden="true">→</span>
              </h3>
              <p>{v.desc}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
