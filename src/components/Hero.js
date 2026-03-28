"use client";
import React, { useEffect, useState } from "react";

export default function Hero() {
  const roles = [
    "Senior Full Stack Developer",
    "React & Node.js Engineer",
    "Data Analyst & Dashboard Builder",
    "API Architect",
  ];
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [charIdx, setCharIdx] = useState(0);

  useEffect(() => {
    const current = roles[roleIdx];
    let timer;
    if (!deleting) {
      if (charIdx < current.length) {
        timer = setTimeout(() => { setDisplayed(current.slice(0, charIdx + 1)); setCharIdx(c => c + 1); }, 60);
      } else {
        timer = setTimeout(() => setDeleting(true), 2400);
      }
    } else {
      if (charIdx > 0) {
        timer = setTimeout(() => { setDisplayed(current.slice(0, charIdx - 1)); setCharIdx(c => c - 1); }, 30);
      } else {
        setDeleting(false);
        setRoleIdx(r => (r + 1) % roles.length);
      }
    }
    return () => clearTimeout(timer);
  }, [charIdx, deleting, roleIdx]);

  return (
    <section id="hero">
      <div className="hero-inner">

        {/* ── LEFT: Text Content ── */}
        <div className="hero-text">
          <div className="hero-avail">
            <span className="hero-avail-dot" />
            Available for opportunities
          </div>

          <p className="hero-greeting">Hi, my name is</p>

          <h1 className="hero-name">
            Vikas<br />
            <span className="hero-name-dim">Singh.</span>
          </h1>

          <p className="hero-title">
            <strong>{displayed}</strong>
            <span className="hero-cursor" />
          </p>

          <p className="hero-desc">
            CS Engineer with <strong>4+ years</strong> building performant web apps and data pipelines.
            I turn complex problems into elegant, scalable solutions — from React frontends
            to Node APIs to Power BI dashboards.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="btn-primary">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
              View My Work
            </a>
            <a href="#contact" className="btn-outline">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              Get In Touch
            </a>
          </div>

          <div className="hero-stats">
            <div className="hero-stat">
              <span className="hero-stat-num">4+</span>
              <span className="hero-stat-label">Years Exp.</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-num">10+</span>
              <span className="hero-stat-label">Projects</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-num">2</span>
              <span className="hero-stat-label">Domains</span>
            </div>
          </div>
        </div>

        {/* ── RIGHT: Image Placeholder ── */}
        <div className="hero-image-wrap">
          <div className="hero-image-frame">
            <div className="hero-image-inner">
              <div className="hero-image-overlay" />
              <img
                src="/image.webp"
                alt="Vikas Singh"
                className="hero-profile-img"
              />
            </div>
            {/* Decorative corner accents */}
            <div className="hero-img-corner hero-img-corner--tl" />
            <div className="hero-img-corner hero-img-corner--br" />
          </div>
          {/* Decorative glow */}
          <div className="hero-image-glow" />
        </div>

      </div>

      <style>{`
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        .hero-cursor {
          display: inline-block;
          width: 2px; height: 1em;
          background: var(--accent);
          margin-left: 3px;
          vertical-align: text-bottom;
          animation: blink .8s step-end infinite;
        }

        .hero-inner {
          display: flex;
          flex-direction: column;
          gap: 48px;
          width: 100%;
        }

        .hero-text { flex: 1; }

        .hero-image-wrap {
          position: relative;
          width: 100%;
          max-width: 320px;
          align-self: center;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .hero-image-frame {
          position: relative;
          width: 100%;
          aspect-ratio: 1/1;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform .8s cubic-bezier(.23, 1, 0.32, 1);
        }

        .hero-image-inner {
          position: relative;
          width: 100%; height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .hero-profile-img {
          width: 110%; height: 110%;
          object-fit: contain;
          filter: grayscale(100%) contrast(1.1) brightness(0.9);
          transition: all .8s cubic-bezier(.23, 1, 0.32, 1);
          -webkit-mask-image: radial-gradient(circle at center, black 30%, transparent 80%);
          mask-image: radial-gradient(circle at center, black 30%, transparent 80%);
        }

        .hero-image-overlay {
          position: absolute; inset: 0;
          background: var(--accent);
          mix-blend-mode: color;
          opacity: 0.15;
          z-index: 1;
          pointer-events: none;
          transition: opacity .8s;
          -webkit-mask-image: radial-gradient(circle at center, black 30%, transparent 80%);
          mask-image: radial-gradient(circle at center, black 30%, transparent 80%);
        }

        .hero-image-wrap:hover .hero-profile-img {
          filter: grayscale(0%) contrast(1) brightness(1.05);
          transform: scale(1.05) translateY(-5px);
        }

        .hero-image-wrap:hover .hero-image-overlay {
          opacity: 0;
        }

        .hero-image-wrap:hover .hero-image-frame {
          transform: translateY(-5px);
        }

        .hero-image-glow {
          position: absolute;
          width: 120%; height: 120%;
          background: radial-gradient(circle, var(--accent-glow), transparent 70%);
          top: 50%; left: 50%;
          transform: translate(-50%, -50%);
          pointer-events: none;
          z-index: -1;
          opacity: 0.4;
          transition: opacity .8s;
        }
        .hero-image-wrap:hover .hero-image-glow {
          opacity: 0.7;
        }

        @media (min-width: 768px) {
          .hero-inner {
            flex-direction: row;
            align-items: center;
            gap: 60px;
          }
          .hero-image-wrap {
            max-width: 380px;
            flex-shrink: 0;
          }
        }

        @media (min-width: 1024px) {
          .hero-image-wrap { max-width: 440px; }
        }
      `}</style>
    </section>
  );
}
