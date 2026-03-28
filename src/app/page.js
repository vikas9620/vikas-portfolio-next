"use client";
import React, { useEffect } from "react";
import Loader from "@/components/Loader";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import BackgroundCanvas from "@/components/BackgroundCanvas";
import FallingPetals from "@/components/FallingPetals";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.15,
      rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // For timeline items, we might want to keep the observer or remove it
          // the original script just adds the class.
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal, .timeline-item, .skill-group');
    revealElements.forEach(el => observer.observe(el));

    // Cleanup
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Loader />
      <CustomCursor />
      <BackgroundCanvas />
      <FallingPetals />
      
      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
