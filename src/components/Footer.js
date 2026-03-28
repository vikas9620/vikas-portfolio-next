"use client";
import React from "react";

export default function Footer() {
  return (
    <footer>
      <div className="footer-inner">
        <div className="footer-logo-text">
          &lt;VS /&gt;
        </div>
        <div className="footer-socials">
          <a href="https://github.com/vikas9620" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://linkedin.com/in/vikassingh9620" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="mailto:vikassingh9620@gmail.com">Email</a>
        </div>
        <p className="footer-copy">
          © {new Date().getFullYear()} Vikas Singh — Designed &amp; Built with <span>♥</span>
        </p>
      </div>
    </footer>
  );
}
