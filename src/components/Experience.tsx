"use client";

import { useState } from "react";

type Job = {
  company: string;
  role: string;
  location: string;
  period: string;
  current?: boolean;
  highlights: string[];
  tag?: string;
};

const jobs: Job[] = [
  {
    company: "Halite Intelligence",
    role: "CEO & Founder",
    location: "Remote, Global",
    period: "2026 – Present",
    current: true,
    tag: "Founder",
    highlights: [
      "Founded and leading Halite Intelligence — consumer identity infrastructure for AI commerce, built on one consented consumer profile that travels brand to brand",
      "Shipped a two-sided system: a brand-side identity and recommendation layer, and Hallie, the consumer app where shoppers own and monetize their own profile",
      "Building full-stack product using React, Next.js, Supabase, PostgreSQL, and the Anthropic API",
    ],
  },
  {
    company: "L'Occitane Group",
    role: "Procurement Specialist",
    location: "New York, NY",
    period: "2026 – Present",
    current: true,
    tag: "Beauty",
    highlights: [
      "Driving strategic procurement initiatives within one of the world's leading luxury beauty groups",
      "Supporting global sourcing strategy, supplier governance, and cost optimization across beauty categories",
    ],
  },
  {
    company: "Insight Sourcing Group (Accenture)",
    role: "Consulting Associate / Consultant",
    location: "Atlanta, GA",
    period: "2024 – 2025",
    tag: "Consulting",
    highlights: [
      "Led cross-functional cost savings initiatives across $150M+ in spend, owning project execution, timelines, and financial outcomes",
      "Conducted enterprise spend assessments for Private Equity clients identifying 5–10% cost optimization opportunities",
      "Managed strategic vendor relationships across a portfolio of 200+ suppliers",
      "Delivered ~4% in rebate savings through spend baselining, competitive sourcing, and supplier negotiations",
    ],
  },
  {
    company: "McKinsey & Company",
    role: "Senior Analyst",
    location: "Atlanta, GA",
    period: "2022 – 2024",
    tag: "Strategy",
    highlights: [
      "Identified $10M+ in savings across 4 direct categories worth $70M+ in spend as part of a category sourcing transformation",
      "Leveraged RFQ analysis, benchmarking, cleansheeting, and spend profiling to identify savings opportunities averaging 10%+ potential",
      "Oversaw end-to-end RFQ process and led supplier selection with C-suite clients",
    ],
  },
  {
    company: "Accenture LLP",
    role: "Senior Strategy Analyst",
    location: "Atlanta, GA",
    period: "2021 – 2022",
    tag: "Strategy",
    highlights: [
      "Sourcing Program Consultant supporting strategic sourcing for a Products Manufacturing client with $100M+ spend",
      "Oversaw RFx process with 90+ suppliers across 6+ indirect categories",
      "Served as primary liaison between C-suite clients and suppliers; led overall program management including steerco reporting",
      "Strategy Architect on a Post-Merger Integration for two Capital Market clients with $15B+ combined revenue",
    ],
  },
];

function Chevron() {
  return (
    <svg width="12" height="12" viewBox="0 0 10 10" fill="none" aria-hidden="true">
      <path
        d="M1.5 3.5L5 7L8.5 3.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Card({ job }: { job: Job }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="card job-card">
      <button className="job-head" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <h3>{job.company}</h3>
          <div className="job-role">{job.role}</div>
          <div className="job-meta">
            {job.tag && <span className="chip">{job.tag}</span>}
            <span className="job-when">
              {job.period} · {job.location}
            </span>
          </div>
        </div>

        <div className={`icon-circle${open ? " is-open" : ""}`}>
          <Chevron />
        </div>
      </button>

      <div className="job-detail" style={{ maxHeight: open ? "600px" : "0" }}>
        <div className="job-detail-inner">
          <ul>
            {job.highlights.map((h, j) => (
              <li key={j}>{h}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function Dot({ current }: { current?: boolean }) {
  return <div className={`timeline-dot${current ? " is-current" : ""}`} />;
}

export default function Experience() {
  const [sectionOpen, setSectionOpen] = useState(false);

  return (
    <section id="experience" className="section">
      <div className="wrap">
        {/* Header — clickable toggle */}
        <button
          className="exp-toggle"
          onClick={() => setSectionOpen((o) => !o)}
          aria-expanded={sectionOpen}
          style={{ marginBottom: sectionOpen ? "48px" : "0" }}
        >
          <div style={{ minWidth: 0 }}>
            <span className="eyebrow">Experience</span>
            <h2 className="heading heading-lg">Career Journey</h2>
          </div>

          {/* Toggle chevron */}
          <div className={`icon-circle${sectionOpen ? " is-open" : ""}`}>
            <Chevron />
          </div>
        </button>

        {/* Collapsible timeline */}
        <div className="exp-body" style={{ maxHeight: sectionOpen ? "4000px" : "0" }}>
          <div className="timeline-root">
            <div className="timeline-line" />

            <div className="timeline-rows">
              {jobs.map((job, i) => {
                const isLeft = i % 2 === 0;
                return (
                  <div key={`${job.company}-${i}`} className="timeline-row">
                    <div>{isLeft && <Card job={job} />}</div>
                    <div>
                      <Dot current={job.current} />
                    </div>
                    <div>{!isLeft && <Card job={job} />}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
