"use client";
import React from "react";

const experiences = [
  {
    period: "Dec 20, 2024 - Present",
    role: "Freelance Full-Stack & Data Consultant",
    company: "Independent",
    desc: "Delivering MERN apps and analytics dashboards for clients after Amazon tenure, focusing on performant UX, secure APIs, and actionable data storytelling.",
    tags: ["Freelance", "Full Stack", "APIs", "Dashboards"],
  },
  {
    period: "Sep 30, 2024 - Dec 19, 2024",
    role: "VCS-NA (Support)",
    company: "Amazon",
    desc: "Ensured smooth day-to-day operations by resolving workflow disruptions quickly while upholding strict health and safety standards. Coordinated logistics so products and services reached clients on time, improving customer satisfaction via timely communication and effective issue resolution.",
    tags: ["Operations Support", "Logistics", "Customer Satisfaction", "Process Compliance"],
  },
  {
    period: "2021 - Sep 29, 2024",
    role: "Data Analyst",
    company: "Ardem Data Services",
    desc: "Drove business intelligence through advanced SQL queries, billing analytics, and Power BI dashboards. Transformed raw datasets into executive-level reports that directly shaped strategic decisions.",
    tags: ["SQL", "Power BI", "Excel", "Data Modeling", "Dashboard Design"],
  },
  {
    period: "2019 - 2020",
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
