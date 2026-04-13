"use client";
import React, { useState } from "react";

const projects = [
  {
    emoji: "🥢",
    tag: "Full Stack - MERN",
    title: "Bamboo Bowl | Cloud Kitchen OS",
    desc: "Multi-role food ordering platform built on the MERN stack with separate experiences for customers, kitchen staff, delivery partners, and admins.",
    features: [
      "Customer app with browse, cart, coupon, and order tracking flows",
      "Kitchen dashboard for ticketing, prep status, and inventory cues",
      "Delivery console for pickup assignment, live status, and proof of delivery",
      "Admin back office for menus, pricing, promo rules, and role management",
      "Realtime updates via REST/WS style APIs and centralized MongoDB",
      "Deployed to Vercel for the frontend with Node/Express API tier",
    ],
    stack: ["MongoDB", "Express", "React", "Node.js", "JWT Auth"],
    link: "https://cloudkitchen-seven.vercel.app/",
  },
  {
    emoji: "💥", tag: "Full Stack · MERN · AWS",
    title: "ClutchPulse | Esports Tournament Platform",
    desc: "Built ClutchPulse, a full-stack esports platform with secure payments (Razorpay), AWS deployment, and real-time tournament management.",
    features: [
      "Full user flow: Auth, registration, match tracking, and leaderboards",
      "RESTful APIs with Node.js, Express, and MongoDB",
      "AWS EC2 deployment for high availability and performance",
      "Razorpay integration for entry fees, shop, and wallet system",
      "Custom email system using Zoho Mail & Brevo for OTPs",
      "Responsive React UI with gaming-focused aesthetics",
    ],
    stack: ["Node.js", "Express", "MongoDB", "React", "AWS EC2", "Razorpay"],
    link: "https://www.clutchpulse.in",
  },
  {
    emoji: "🛒", tag: "Full Stack · E-Commerce",
    title: "E-Commerce Platform",
    desc: "A full-featured React e-commerce app with real-time cart management, product filtering, Firebase auth, and Firestore database. Built mobile-first with scalability in mind.",
    features: [
      "Firebase Authentication (login/signup/OAuth)",
      "Context API for global cart state management",
      "Dynamic product routing & detail pages",
      "Realtime Firestore database integration",
      "Responsive mobile-first UI with custom CSS",
    ],
    stack: ["React.js", "Firebase", "Context API", "React Router"],
    link: "https://github.com/vikas9620/react-ecom-app",
  },
  {
    emoji: "💸", tag: "Finance · Redux",
    title: "Expense Tracker",
    desc: "Smart personal finance tracker with Redux state management, premium feature gating, Firebase cloud sync, and full CRUD for expense management.",
    features: [
      "Full CRUD operations on expenses with filters",
      "Premium user feature unlocking flow",
      "Redux + Redux Thunk for predictable state",
      "Firebase Realtime Database sync",
      "Expense categorisation and reporting",
    ],
    stack: ["React.js", "Redux", "Redux Thunk", "Firebase"],
    link: "https://github.com/vikas9620/react-expense-tracker",
  },
  {
    emoji: "📬", tag: "Communication · Real-time",
    title: "Mail Box Client",
    desc: "Web-based email client with send/receive functionality, unread badge tracking, real-time updates via Firebase, and inbox/sent folder separation.",
    features: [
      "Send & receive emails in real time",
      "Unread count badge with live updates",
      "Firebase Auth + Realtime Database",
      "Inbox / Sent folder separation",
      "Redux-powered mail state management",
    ],
    stack: ["React.js", "Redux", "Firebase", "React Router"],
    link: "https://github.com/vikas9620/mail-box-client",
  },
  {
    emoji: "✅", tag: "Full Stack · SSR",
    title: "Todo App — Next.js + MongoDB",
    desc: "Server-side rendered task management app with Next.js App Router and MongoDB. Full CRUD ops, SSR for SEO performance, and a clean accessible UI.",
    features: [
      "Server-Side Rendering via Next.js App Router",
      "MongoDB + Mongoose for persistent storage",
      "Full CRUD with optimistic UI updates",
      "SEO-optimised metadata per route",
      "Mobile-responsive clean design",
    ],
    stack: ["Next.js", "MongoDB", "Mongoose", "App Router"],
    link: "https://github.com/vikas9620/todo-app",
  },
];

const ProjectLink = ({ href, className, title, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={className}
    title={title}
    onClick={e => e.stopPropagation()}
  >
    {children}
  </a>
);

const LinkIcon = ({ href }) => {
  const isGithub = href?.includes("github.com");
  if (isGithub) {
    return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>;
  }
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>;
};

export default function Projects() {
  const [active, setActive] = useState(null);

  return (
    <section id="projects">
      <div className="section-chip">Portfolio</div>
      <h2 className="section-title">Featured Projects</h2>
      <p className="section-sub">
        A selection of projects that demonstrate my full-stack capabilities and design thinking.
      </p>
      <div className="projects-grid">
        {projects.map((p, i) => (
          <div key={i} className="project-card reveal" onClick={() => setActive(p)}>
            <div className="project-top">
              <span className="project-icon-wrap">{p.emoji}</span>
              <div className="project-links">
                <ProjectLink
                  href={p.link}
                  className="project-link-btn"
                  title={p.link.includes("github.com") ? "GitHub" : "Website"}
                >
                  <LinkIcon href={p.link} />
                </ProjectLink>
                <button className="project-link-btn" onClick={e => { e.stopPropagation(); setActive(p); }} title="View Details">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                </button>
              </div>
            </div>
            <div className="project-tag">{p.tag.split(" · ")[0]}</div>
            <h3 className="project-title">{p.title}</h3>
            <p className="project-desc">{p.desc.substring(0, 130)}...</p>
            <div className="project-stack">
              {p.stack.map(s => <span key={s} className="stack-pill">{s}</span>)}
            </div>
          </div>
        ))}
      </div>

      {active && (
        <div className="modal-overlay" onClick={() => setActive(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setActive(null)}>✕</button>
            <span className="project-tag">{active.tag}</span>
            <h2 className="section-title" style={{ marginTop: 12 }}>{active.title}</h2>
            <p style={{ color: "var(--text-dim)", fontSize: 14, lineHeight: 1.8, marginTop: 12 }}>{active.desc}</p>
            <div className="modal-features">
              <h4>Key Features</h4>
              <ul>
                {active.features.map(f => <li key={f}>{f}</li>)}
              </ul>
            </div>
            <div className="project-stack" style={{ marginBottom: 0 }}>
              {active.stack.map(s => <span key={s} className="stack-pill">{s}</span>)}
            </div>
            <div className="modal-links">
              <ProjectLink href={active.link} className="btn-primary">
                <LinkIcon href={active.link} />
                {active.link.includes("github.com") ? "View on GitHub" : "Visit Website"}
              </ProjectLink>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
