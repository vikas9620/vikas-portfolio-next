"use client";
import React from "react";

const experiences = [
  {
    period: "2021 — Present",
    role: "Data Analyst",
    company: "Ardem Data Services",
    desc: "Driving business intelligence through advanced SQL queries, billing analytics, and Power BI dashboards. Transform raw datasets into executive-level reports that directly shape strategic decisions.",
    tags: ["SQL", "Power BI", "Excel", "Data Modeling", "Dashboard Design"],
  },
  {
    period: "2019 — 2020",
    role: "Operations Executive",
    company: "Uber India",
    desc: "Managed logistics and operations workflows at scale in a high-velocity environment. Coordinated cross-functional teams, optimised processes, and gained deep appreciation for data-driven decision making.",
    tags: ["Operations", "Team Coordination", "Data Analysis", "Process Optimization"],
  },
];

export default function Experience() {
  return (
    <section id="experience">
      <div className="section-chip">Journey</div>
      <h2 className="section-title">Work Experience</h2>
      <p className="section-sub">My professional background across technology and analytics.</p>

      <div className="timeline">
        {experiences.map((e, i) => (
          <div key={i} className="timeline-item reveal">
            <div className="timeline-dot" />
            <div className="tl-period">{e.period}</div>
            <h3 className="tl-role">{e.role}</h3>
            <div className="tl-company">{e.company}</div>
            <p className="tl-desc">{e.desc}</p>
            <div className="tl-tags">
              {e.tags.map(t => <span key={t} className="tl-tag">{t}</span>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
