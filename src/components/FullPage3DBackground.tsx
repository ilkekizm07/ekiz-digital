"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Full-page fixed 60fps 3D WebGL Spatial Universe for BOTH Desktop & Mobile.
 * Camera glides smoothly through 3D depth as the user scrolls from top to bottom.
 * Ultra-lightweight (<1% GPU): 260 depth stars + 3 floating wireframe architectural rings/prisms.
 */
export function FullPage3DBackground() {
  const hostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.4);
    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight);
    host.innerHTML = "";
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      52,
      Math.max(1, window.innerWidth) / Math.max(1, window.innerHeight),
      0.1,
      100
    );
    camera.position.set(0, 0, 12);

    // 260 crisp golden-amber & platinum depth stars
    const count = 260;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 32;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 44;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 24 - 4;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const starMat = new THREE.PointsMaterial({
      color: new THREE.Color("#f3c778"),
      size: 0.06,
      transparent: true,
      opacity: 0.42,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // 3 floating low-poly architectural wireframe prisms distributed down the scroll corridor
    const wireMatAmber = new THREE.MeshBasicMaterial({
      color: new THREE.Color("#e8a849"),
      wireframe: true,
      transparent: true,
      opacity: 0.11,
    });
    const wireMatSilver = new THREE.MeshBasicMaterial({
      color: new THREE.Color("#9fb4d4"),
      wireframe: true,
      transparent: true,
      opacity: 0.08,
    });

    const prism1Geo = new THREE.OctahedronGeometry(2.8, 0);
    const prism1 = new THREE.Mesh(prism1Geo, wireMatAmber);
    prism1.position.set(-7.2, 2.5, -5);
    scene.add(prism1);

    const prism2Geo = new THREE.IcosahedronGeometry(3.2, 0);
    const prism2 = new THREE.Mesh(prism2Geo, wireMatSilver);
    prism2.position.set(7.6, -6.5, -7);
    scene.add(prism2);

    const ringGeo = new THREE.TorusGeometry(4.4, 0.025, 8, 64);
    const ring = new THREE.Mesh(ringGeo, wireMatAmber);
    ring.position.set(-5.8, -14.5, -8);
    ring.rotation.x = Math.PI * 0.35;
    scene.add(ring);

    let scrollProgress = 0;
    let smoothScroll = 0;
    let pointerX = 0;
    let pointerY = 0;

    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const onPointer = (e: PointerEvent) => {
      pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      pointerY = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    const onResize = () => {
      camera.aspect = Math.max(1, window.innerWidth) / Math.max(1, window.innerHeight);
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      smoothScroll += (scrollProgress - smoothScroll) * 0.06;

      // Camera flies gently downward & tilts through 3D space as user scrolls!
      camera.position.y = -smoothScroll * 16;
      camera.position.x = pointerX * 0.55;
      camera.position.z = 12 - Math.sin(smoothScroll * Math.PI) * 2.2;
      camera.lookAt(pointerX * 0.15, camera.position.y - pointerY * 0.35, -4);

      stars.rotation.y = t * 0.018 + smoothScroll * 0.45;
      prism1.rotation.x = t * 0.14;
      prism1.rotation.y = t * 0.22;
      prism2.rotation.x = -t * 0.12;
      prism2.rotation.z = t * 0.16;
      ring.rotation.z = t * 0.15;
      ring.rotation.y = smoothScroll * 1.4;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("resize", onResize);
      starGeo.dispose();
      starMat.dispose();
      prism1Geo.dispose();
      prism2Geo.dispose();
      ringGeo.dispose();
      wireMatAmber.dispose();
      wireMatSilver.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-90"
    />
  );
}
