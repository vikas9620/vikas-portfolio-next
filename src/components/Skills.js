"use client";
import React, { useEffect, useRef } from "react";

const skillsData = [
  {
    icon: "⚛️", title: "Frontend", sub: "UI/UX Engineering",
    skills: [
      { name: "React.js", pct: 92 }, { name: "Next.js", pct: 88 },
      { name: "HTML & CSS", pct: 95 }, { name: "JavaScript", pct: 90 },
    ]
  },
  {
    icon: "⚙️", title: "Backend & DB", sub: "Server-side & Data",
    skills: [
      { name: "Node.js + Express", pct: 82 }, { name: "MongoDB", pct: 85 },
      { name: "Firebase", pct: 88 }, { name: "SQL", pct: 84 },
    ]
  },
  {
    icon: "📊", title: "Analytics & Tools", sub: "Data & DevOps",
    skills: [
      { name: "Power BI", pct: 80 }, { name: "Excel / Sheets", pct: 90 },
      { name: "Redux", pct: 86 }, { name: "Git / GitHub", pct: 92 },
    ]
  },
];

export default function Skills() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        entries[0].target.querySelectorAll(".skill-fill").forEach((el, i) => {
          setTimeout(() => {
            el.style.width = el.dataset.pct + "%";
          }, i * 80);
        });
        observer.disconnect();
      }
    }, { threshold: 0.2 });

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" ref={sectionRef}>
      <div className="section-chip">Expertise</div>
      <h2 className="section-title">Technical Skills</h2>
      <p className="section-sub">
        A curated view of my technical toolkit across frontend, backend, and data domains.
      </p>

      <div className="skills-grid">
        {skillsData.map(group => (
          <div key={group.title} className="skill-card reveal">
            <div className="skill-card-header">
              <div className="skill-card-icon">{group.icon}</div>
              <div>
                <div className="skill-card-title">{group.title}</div>
                <div className="skill-card-sub">{group.sub}</div>
              </div>
            </div>
            <div className="skill-list">
              {group.skills.map(s => (
                <div key={s.name} className="skill-row">
                  <span className="skill-name">{s.name}</span>
                  <div className="skill-track">
                    <div className="skill-fill" data-pct={s.pct} />
                  </div>
                  <span className="skill-pct">{s.pct}%</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
