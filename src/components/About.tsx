import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="about">
      <div className="wrap about-grid">
        {/* Left — photo */}
        <div className="about-photo">
          <Image
            src="/headshot.jpg"
            alt="Marie K. Ozenua"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            style={{ objectFit: "cover", objectPosition: "center 10%" }}
          />
        </div>

        {/* Right — text */}
        <div className="about-text">
          <p className="eyebrow">About Marie</p>

          <h2 className="heading heading-md">
            Marie has built, scaled and shipped at the intersection of enterprise and innovation.
          </h2>

          <p className="lead">
            With a Master&apos;s in Supply Chain Engineering from Georgia Tech and a career
            spanning McKinsey, Accenture, and global procurement advisory, Marie has spent
            years turning complex supply systems into competitive advantages across beauty,
            manufacturing, and private equity.
          </p>
          <p className="lead">
            Her deepest work lives at the intersection of beauty and technology. She
            founded{" "}
            <strong>MKH Collective</strong>
            {" "}— data-driven CPG consulting across growth, procurement, and operations — and{" "}
            <strong>Halite Intelligence</strong>
            {" "}— consumer identity infrastructure for AI commerce. She also founded{" "}
            <strong>Nnu Botanica</strong>,
            a beauty brand rooted in ancestral botanicals, because representation in beauty is
            not a trend — it is a necessity.
          </p>

          {/* LinkedIn — hairline rule + eyebrow link */}
          <div className="about-linkedin">
            <a
              href="https://www.linkedin.com/in/marie-ozenua-56247b111/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style={{ flexShrink: 0 }}>
                <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13zM7.12 20.45H3.55V9h3.57v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
              </svg>
              Connect on LinkedIn →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
