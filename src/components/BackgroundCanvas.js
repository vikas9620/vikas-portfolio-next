"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function BackgroundCanvas() {
  const containerRef = useRef();

  useEffect(() => {
    if (!containerRef.current) return;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    containerRef.current.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(0, 0, 6);

    // Blue ambient + electric accent lights
    scene.add(new THREE.AmbientLight(0x0a1628, 0.8));

    const blueLight = new THREE.PointLight(0x63b3ed, 2.5, 30);
    blueLight.position.set(3, 4, 4);
    scene.add(blueLight);

    const purpleLight = new THREE.PointLight(0xa78bfa, 1.5, 25);
    purpleLight.position.set(-4, -2, 3);
    scene.add(purpleLight);

    // Mouse-tracked dynamic light
    const mouseLight = new THREE.PointLight(0x90cdf4, 1.2, 20);
    scene.add(mouseLight);

    // ── Particle field ──
    const pCount = 600;
    const pos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 18;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 18;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 12 - 4;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));

    const pMat = new THREE.PointsMaterial({
      color: 0x63b3ed,
      size: 0.04,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // ── Second layer — purple sparse particles ──
    const p2Count = 200;
    const pos2 = new Float32Array(p2Count * 3);
    for (let i = 0; i < p2Count; i++) {
      pos2[i * 3]     = (Math.random() - 0.5) * 24;
      pos2[i * 3 + 1] = (Math.random() - 0.5) * 24;
      pos2[i * 3 + 2] = (Math.random() - 0.5) * 8 - 6;
    }
    const pGeo2 = new THREE.BufferGeometry();
    pGeo2.setAttribute("position", new THREE.BufferAttribute(pos2, 3));
    const pMat2 = new THREE.PointsMaterial({
      color: 0xa78bfa,
      size: 0.025,
      transparent: true,
      opacity: 0.2,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles2 = new THREE.Points(pGeo2, pMat2);
    scene.add(particles2);

    let mouseX = 0, mouseY = 0;
    const onMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = -(e.clientY / window.innerHeight - 0.5) * 2;
      mouseLight.position.set(mouseX * 6, mouseY * 4, 3);
    };
    window.addEventListener("mousemove", onMouseMove);

    let t = 0;
    const animate = () => {
      t += 0.003;

      // Drift camera gently with mouse
      camera.position.x += (mouseX * 0.4 - camera.position.x) * 0.04;
      camera.position.y += (mouseY * 0.3 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);

      // Rotate particle layers at different speeds
      particles.rotation.y  = t * 0.04;
      particles.rotation.x  = t * 0.015;
      particles2.rotation.y = -t * 0.025;
      particles2.rotation.z =  t * 0.01;

      // Orbit blue light
      blueLight.position.x = Math.sin(t * 0.7) * 5;
      blueLight.position.z = Math.cos(t * 0.7) * 5;

      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    };

    const animId = requestAnimationFrame(animate);

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(animId);
      if (containerRef.current) containerRef.current.removeChild(renderer.domElement);
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none" }}
    />
  );
}
