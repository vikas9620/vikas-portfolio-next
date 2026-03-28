"use client";
import React, { useEffect, useState } from "react";

export default function Loader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  if (!loading) return null;

  return (
    <div id="loader">
      <div className="loader-rose">
        <svg viewBox="0 0 100 100">
          <path className="p1" d="M50 50 Q70 20 90 50 T50 80 T10 50 T50 20" fill="none" stroke="currentColor" strokeWidth="1"/>
          <path className="p2" d="M50 50 Q30 20 10 50 T50 80 T90 50 T50 20" fill="none" stroke="currentColor" strokeWidth="1"/>
          <circle cx="50" cy="50" r="5" fill="currentColor"/>
        </svg>
      </div>
    </div>
  );
}
