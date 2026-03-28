"use client";
import { useEffect, useState } from "react";

export default function FallingPetals() {
  const [petalsOn, setPetalsOn] = useState(true);

  useEffect(() => {
    if (!petalsOn) return;

    const spawnPetal = () => {
      const p = document.createElement("div");
      p.className = "petal";

      // Alternate between blue accent and subtle purple for depth
      const colors = [
        "radial-gradient(ellipse, rgba(99,179,237,.7), rgba(49,130,206,.3))",
        "radial-gradient(ellipse, rgba(167,139,250,.6), rgba(99,179,237,.2))",
        "radial-gradient(ellipse, rgba(99,179,237,.4), rgba(104,211,145,.2))",
      ];

      const dur = 6 + Math.random() * 10;
      const size = 4 + Math.random() * 7;

      p.style.cssText = `
        left: ${Math.random() * 110 - 5}vw;
        top: -20px;
        width: ${size}px;
        height: ${size * 1.4}px;
        opacity: ${0.2 + Math.random() * 0.5};
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        animation-duration: ${dur}s;
        box-shadow: 0 0 ${4 + Math.random() * 6}px rgba(99,179,237,.3);
      `;

      document.body.appendChild(p);
      setTimeout(() => p.parentNode?.removeChild(p), (dur + 1) * 1000);
    };

    const interval = setInterval(spawnPetal, 350);

    // Click burst effect — blue sparks
    const burst = (x, y) => {
      for (let i = 0; i < 20; i++) {
        const p = document.createElement("div");
        p.className = "explosion-petal";
        const angle = Math.random() * Math.PI * 2;
        const dist = 80 + Math.random() * 160;

        p.style.cssText = `
          left: ${x}px;
          top: ${y}px;
          width: ${4 + Math.random() * 8}px;
          height: ${5 + Math.random() * 10}px;
          background: radial-gradient(ellipse, rgba(99,179,237,.9), rgba(167,139,250,.3));
          box-shadow: 0 0 8px rgba(99,179,237,.6);
          animation-duration: ${0.5 + Math.random() * 0.4}s;
          --tx: translateX(${Math.cos(angle) * dist}px);
          --ty: translateY(${Math.sin(angle) * dist}px);
        `;

        document.body.appendChild(p);
        setTimeout(() => p.parentNode?.removeChild(p), 1000);
      }
    };

    const handleClick = (e) => burst(e.clientX, e.clientY);
    window.addEventListener("click", handleClick);

    return () => {
      clearInterval(interval);
      window.removeEventListener("click", handleClick);
    };
  }, [petalsOn]);

  return (
    <div id="controls">
      <button
        className={`ctrl-btn${petalsOn ? " active" : ""}`}
        onClick={() => setPetalsOn(v => !v)}
        title="Toggle particle effect"
      >
        ✦ {petalsOn ? "Particles On" : "Particles Off"}
      </button>
    </div>
  );
}
