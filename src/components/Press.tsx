/* SVG wordmarks rendered in currentColor so they inherit opacity transitions */

function LogoGeorgiaTech() {
  return (
    <svg
      viewBox="0 0 236 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Georgia Tech ISyE"
      style={{ width: "280px", height: "auto" }}
    >
      {/* GT block mark */}
      <rect width="42" height="42" rx="2" fill="currentColor" />
      <text
        x="21"
        y="29"
        textAnchor="middle"
        fontFamily="Georgia, serif"
        fontWeight="700"
        fontSize="21"
        style={{ fill: "var(--logo-knock)" }}
      >
        GT
      </text>
      {/* Wordmark */}
      <text
        x="52"
        y="18"
        fontFamily="Arial, Helvetica, sans-serif"
        fontWeight="700"
        fontSize="11"
        letterSpacing="1.5"
        fill="currentColor"
      >
        GEORGIA TECH
      </text>
      <text
        x="52"
        y="36"
        fontFamily="Georgia, serif"
        fontWeight="400"
        fontSize="17"
        fill="currentColor"
      >
        ISyE
      </text>
      <text
        x="52"
        y="50"
        fontFamily="Arial, Helvetica, sans-serif"
        fontWeight="400"
        fontSize="8.5"
        letterSpacing="0.6"
        fill="currentColor"
      >
        INDUSTRIAL &amp; SYSTEMS ENGINEERING
      </text>
    </svg>
  );
}

function LogoPRNewswire() {
  return (
    <svg
      viewBox="0 0 190 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="PR Newswire"
      style={{ width: "240px", height: "auto" }}
    >
      {/* PR square badge */}
      <rect width="40" height="40" rx="3" fill="currentColor" y="6" />
      <text
        x="20"
        y="32"
        textAnchor="middle"
        fontFamily="Arial, Helvetica, sans-serif"
        fontWeight="800"
        fontSize="17"
        style={{ fill: "var(--logo-knock)" }}
      >
        PR
      </text>
      {/* Newswire wordmark */}
      <text
        x="50"
        y="22"
        fontFamily="Arial, Helvetica, sans-serif"
        fontWeight="300"
        fontSize="9"
        letterSpacing="2"
        fill="currentColor"
      >
        CISION
      </text>
      <text
        x="50"
        y="38"
        fontFamily="Arial, Helvetica, sans-serif"
        fontWeight="700"
        fontSize="16"
        letterSpacing="0.5"
        fill="currentColor"
      >
        Newswire
      </text>
    </svg>
  );
}

function LogoJohnGalt() {
  return (
    <svg
      viewBox="0 0 200 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="John Galt Solutions"
      style={{ width: "240px", height: "auto" }}
    >
      {/* Diagonal line mark */}
      <line x1="4" y1="48" x2="20" y2="8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <line x1="14" y1="48" x2="30" y2="8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" opacity="0.45" />
      {/* Wordmark */}
      <text
        x="40"
        y="24"
        fontFamily="Arial, Helvetica, sans-serif"
        fontWeight="700"
        fontSize="14"
        letterSpacing="1.5"
        fill="currentColor"
      >
        JOHN GALT
      </text>
      <text
        x="40"
        y="43"
        fontFamily="Arial, Helvetica, sans-serif"
        fontWeight="400"
        fontSize="11"
        letterSpacing="3"
        fill="currentColor"
      >
        SOLUTIONS
      </text>
    </svg>
  );
}

const logos = [
  { component: <LogoGeorgiaTech />, label: "Georgia Tech ISyE" },
  { component: <LogoPRNewswire />, label: "PR Newswire" },
  { component: <LogoJohnGalt />, label: "John Galt Solutions" },
];

export default function Press() {
  return (
    <section id="press" className="press">
      <div className="wrap">
        <div className="card press-card">
          <p className="eyebrow">As featured in</p>

          {/* Logo row */}
          <div className="press-logos">
            {logos.map((logo) => (
              <div key={logo.label} className="press-logo">
                {logo.component}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
