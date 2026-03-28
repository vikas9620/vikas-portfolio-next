"use client";
import React from "react";

export default function About() {
  const techStack = [
    { icon: "⚛️", name: "React / Next.js" },
    { icon: "🟢", name: "Node.js / Express" },
    { icon: "🗄️", name: "MongoDB / SQL" },
    { icon: "🔥", name: "Firebase" },
    { icon: "📊", name: "Power BI / Excel" },
    { icon: "🐙", name: "Git / GitHub" },
    { icon: "🎛️", name: "Redux / Context" },
    { icon: "☁️", name: "REST / API Design" },
  ];

  return (
    <section id="about">
      <div className="section-chip">About me</div>
      <div className="about-grid">
        <div className="about-text-block reveal">
          <h2 className="section-title">The developer<br />behind the code.</h2>
          <p>
            I'm a <strong>CS graduate and full-stack engineer</strong> with a dual focus on building
            production-grade web applications and transforming raw data into business intelligence.
          </p>
          <p>
            Over the past 4+ years I've shipped e-commerce platforms, real-time communication
            tools, task management apps, and analytical dashboards — always prioritising
            <strong> clean architecture, performance</strong>, and developer experience.
          </p>
          <p>
            When I'm not writing code, I'm exploring new frameworks, contributing to side projects,
            or visualising datasets in Power BI.
          </p>

          <div className="about-skills-grid">
            {techStack.map(t => (
              <div key={t.name} className="about-skill-tag">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                {t.name}
              </div>
            ))}
          </div>
        </div>

        <div className="about-code reveal">
          <div className="code-header">
            <span className="code-dot" style={{ background: "#fc8181" }} />
            <span className="code-dot" style={{ background: "#f6ad55" }} />
            <span className="code-dot" style={{ background: "#68d391" }} />
            <span style={{ marginLeft: 8, fontSize: 12, color: "var(--text-dim)" }}>vikas.profile.ts</span>
          </div>
          <div className="code-pre">
            <span className="c-cm">// Senior Fullstack Engineer</span>{"\n"}
            <span className="c-kw">const</span> <span className="c-var">vikas</span> = {"{"}{"\n"}
            {"  "}<span className="c-key">name</span>: <span className="c-str">"Vikas Singh"</span>,{"\n"}
            {"  "}<span className="c-key">role</span>: <span className="c-str">"Fullstack Developer"</span>,{"\n"}
            {"  "}<span className="c-key">experience</span>: <span className="c-num">4</span>,{"\n"}
            {"  "}<span className="c-key">stack</span>: [{"\n"}
            {"    "}<span className="c-str">"React"</span>, <span className="c-str">"Next.js"</span>,{"\n"}
            {"    "}<span className="c-str">"Node.js"</span>, <span className="c-str">"MongoDB"</span>,{"\n"}
            {"    "}<span className="c-str">"Firebase"</span>, <span className="c-str">"Redux"</span>,{"\n"}
            {"  "}],{"\n"}
            {"  "}<span className="c-key">analytics</span>: [<span className="c-str">"SQL"</span>, <span className="c-str">"Power BI"</span>],{"\n"}
            {"  "}<span className="c-key">available</span>: <span className="c-kw">true</span>,{"\n"}
            {"}"}
          </div>
        </div>
      </div>
    </section>
  );
}
