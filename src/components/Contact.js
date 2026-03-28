"use client";
import React, { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const submit = () => {
    if (!form.name || !form.email || !form.message) return;
    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact">
      <div className="section-chip">Contact</div>
      <h2 className="section-title">Let's Work Together</h2>
      <p className="section-sub">
        Open to new opportunities, freelance projects, and interesting collaborations.
        Drop me a message and I'll get back within 24 hours.
      </p>

      <div className="contact-layout">
        <div className="contact-info reveal">
          <h3 className="contact-info-title">Get in touch</h3>
          <p className="contact-info-sub">
            Whether you have a project in mind, want to discuss ideas, or just want to say hi —
            my inbox is always open.
          </p>
          <div className="contact-links">
            <a href="mailto:vikassingh9620@gmail.com" className="contact-link">
              <div className="contact-link-icon">📧</div>
              <div>
                <div className="contact-link-label">Email</div>
                <div className="contact-link-value">vikassingh9620@gmail.com</div>
              </div>
            </a>
            <a href="tel:+917011695258" className="contact-link">
              <div className="contact-link-icon">📱</div>
              <div>
                <div className="contact-link-label">Phone</div>
                <div className="contact-link-value">+91 7011 695 258</div>
              </div>
            </a>
            <a href="https://github.com/vikas9620" target="_blank" rel="noopener noreferrer" className="contact-link">
              <div className="contact-link-icon">🐙</div>
              <div>
                <div className="contact-link-label">GitHub</div>
                <div className="contact-link-value">github.com/vikas9620</div>
              </div>
            </a>
            <a href="https://linkedin.com/in/vikassingh9620" target="_blank" rel="noopener noreferrer" className="contact-link">
              <div className="contact-link-icon">💼</div>
              <div>
                <div className="contact-link-label">LinkedIn</div>
                <div className="contact-link-value">linkedin.com/in/vikassingh9620</div>
              </div>
            </a>
          </div>
        </div>

        <div className="contact-form reveal">
          {sent ? (
            <div style={{
              textAlign: "center", padding: "48px 24px",
              background: "var(--bg-2)", border: "1px solid var(--border)",
              borderRadius: 12,
            }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>
              <h3 style={{ color: "var(--text)", marginBottom: 8 }}>Message sent!</h3>
              <p style={{ color: "var(--text-dim)", fontSize: 14 }}>
                Thanks! I'll get back to you within 24 hours.
              </p>
            </div>
          ) : (
            <>
              <div className="form-group">
                <label htmlFor="c-name">Your Name</label>
                <input id="c-name" type="text" placeholder="John Doe"
                  value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
              </div>
              <div className="form-group">
                <label htmlFor="c-email">Email Address</label>
                <input id="c-email" type="email" placeholder="john@example.com"
                  value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
              </div>
              <div className="form-group">
                <label htmlFor="c-msg">Message</label>
                <textarea id="c-msg" rows={5} placeholder="Tell me about your project..."
                  value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
              </div>
              <button className="btn-send" onClick={submit}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                </svg>
                Send Message
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
