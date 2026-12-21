"use client";

import { useState } from "react";

type FormState = "idle" | "submitting" | "success" | "error";

function ContactModal({ onClose }: { onClose: () => void }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [status, setStatus] = useState<FormState>("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, email, note }),
      });

      if (!res.ok) throw new Error();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      {/* Backdrop */}
      <div className="modal-backdrop" onClick={onClose} />

      {/* Modal */}
      <div className="modal-shell">
        <div className="modal-card" role="dialog" aria-modal="true" aria-labelledby="contact-modal-title">
          {/* Close */}
          <button className="modal-close" onClick={onClose} aria-label="Close">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>

          {status === "success" ? (
            <div className="modal-success">
              <h2 id="contact-modal-title" className="heading heading-sm">Message sent.</h2>
              <p>Thank you for reaching out. I&apos;ll be in touch soon.</p>
            </div>
          ) : (
            <>
              <h2 id="contact-modal-title" className="heading heading-sm">Get in touch</h2>

              <form onSubmit={handleSubmit} className="modal-form">
                <div>
                  <label className="modal-label" htmlFor="contact-name">Name</label>
                  <input
                    id="contact-name"
                    className="modal-field"
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="modal-label" htmlFor="contact-phone">
                    Phone <span className="optional">(optional)</span>
                  </label>
                  <input
                    id="contact-phone"
                    className="modal-field"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (000) 000-0000"
                  />
                </div>

                <div>
                  <label className="modal-label" htmlFor="contact-email">Email</label>
                  <input
                    id="contact-email"
                    className="modal-field"
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                  />
                </div>

                <div>
                  <label className="modal-label" htmlFor="contact-note">Drop a note</label>
                  <textarea
                    id="contact-note"
                    className="modal-field"
                    required
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="What's on your mind?"
                    rows={5}
                  />
                </div>

                {status === "error" && (
                  <p className="modal-error">Something went wrong. Please try again.</p>
                )}

                <button type="submit" className="btn" disabled={status === "submitting"}>
                  {status === "submitting" ? "Sending…" : "Send Message"}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </>
  );
}

export default function Contact() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <section id="contact" className="section">
        <div className="wrap">
          <div className="card contact-card">
            <span className="eyebrow">Contact</span>
            <h2 className="heading heading-lg">Let&apos;s Connect</h2>
            <p className="lead">
              Whether you want to discuss a procurement challenge, explore a partnership
              in beauty AI, or just connect — my inbox is open.
            </p>

            <div className="contact-btns">
              <button className="btn" onClick={() => setModalOpen(true)}>
                Contact
              </button>
            </div>

            <div className="contact-rule" />

            <div className="contact-links">
              {[
                { label: "MKH Collective", href: "https://www.mkhcollective.com" },
                { label: "Halite Intelligence", href: "https://haliteintelligence.com" },
                { label: "Nnu Botanica", href: "https://nnubotanica.com" },
                { label: "Aura", href: "https://aura-chi-three.vercel.app/" },
              ].map((link) => (
                <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {modalOpen && <ContactModal onClose={() => setModalOpen(false)} />}
    </>
  );
}
