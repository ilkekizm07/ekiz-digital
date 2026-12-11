"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import * as THREE from "three";
import { assetUrl } from "@/data/agency";

export type SculptureMaterialMode = "chrome" | "amber" | "wireframe";

/**
 * Ultra-lightweight 60fps Three.js Architectural Polyhedron.
 * Automatically pauses its WebGL loop via IntersectionObserver when scrolled
 * out of view so the rest of the page stays 100% buttery smooth with 0% GPU drag.
 */
export function HeroMonolith3D({
  mode,
}: {
  mode: SculptureMaterialMode;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const modeRef = useRef<SculptureMaterialMode>(mode);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      window.requestAnimationFrame(() => setWebglReady(false));
      return;
    }

    // Cap DPR at 1.5 for razor-sharp edges AND zero GPU frame drops on 4K/Retina laptops
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    renderer.setPixelRatio(dpr);
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      40,
      Math.max(1, container.clientWidth) / Math.max(1, container.clientHeight),
      0.1,
      80
    );
    camera.position.set(0, 0.05, 5.8);

    const group = new THREE.Group();
    scene.add(group);

    // Lightweight architectural faceted crystal monolith (low vertex count = silky 60fps!)
    const monolithGeo = new THREE.IcosahedronGeometry(1.58, 1);
    const monolithMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#1f2533"),
      metalness: 0.88,
      roughness: 0.22,
      flatShading: true,
    });
    const monolithMesh = new THREE.Mesh(monolithGeo, monolithMat);
    group.add(monolithMesh);

    // Crisp outer architectural wireframe cage
    const cageGeo = new THREE.IcosahedronGeometry(1.88, 1);
    const cageMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color("#e8a849"),
      wireframe: true,
      transparent: true,
      opacity: 0.34,
    });
    const cageMesh = new THREE.Mesh(cageGeo, cageMat);
    group.add(cageMesh);

    // Single precision orbital architectural ring
    const ringGeo = new THREE.TorusGeometry(2.38, 0.012, 12, 84);
    const ringMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color("#e8a849"),
      transparent: true,
      opacity: 0.65,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI * 0.4;
    ring.rotation.y = Math.PI * 0.14;
    group.add(ring);

    // 140 ultra-lightweight spatial depth particles
    const particleCount = 140;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 2.8 + Math.random() * 4.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi) - 1.0;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const pMat = new THREE.PointsMaterial({
      color: new THREE.Color("#f5cc84"),
      size: 0.032,
      transparent: true,
      opacity: 0.55,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // Crisp architectural 3-point lighting
    const ambient = new THREE.AmbientLight(0xdbe2f0, 0.75);
    scene.add(ambient);

    const amberKey = new THREE.DirectionalLight(0xf5ba5b, 2.8);
    amberKey.position.set(4.5, 2.5, 4.2);
    scene.add(amberKey);

    const titaniumFill = new THREE.DirectionalLight(0x9ec0eb, 1.9);
    titaniumFill.position.set(-4.5, -2.0, 3.2);
    scene.add(titaniumFill);

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let isVisible = true;
    let rafId = 0;

    const onPointerMove = (e: PointerEvent) => {
      if (!isVisible) return;
      targetX = ((e.clientX / window.innerWidth) * 2 - 1) * 0.45;
      targetY = ((e.clientY / window.innerHeight) * 2 - 1) * 0.35;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const clock = new THREE.Clock();

    const animate = () => {
      if (!isVisible) {
        rafId = 0;
        return;
      }
      rafId = window.requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      const activeMode = modeRef.current;
      if (activeMode === "chrome") {
        monolithMat.wireframe = false;
        monolithMat.color.lerp(new THREE.Color("#262d3d"), 0.1);
        monolithMat.emissive.lerp(new THREE.Color("#07090e"), 0.1);
        cageMat.opacity = 0.32;
      } else if (activeMode === "amber") {
        monolithMat.wireframe = false;
        monolithMat.color.lerp(new THREE.Color("#d99432"), 0.1);
        monolithMat.emissive.lerp(new THREE.Color("#452605"), 0.1);
        cageMat.opacity = 0.5;
      } else {
        monolithMat.wireframe = true;
        monolithMat.color.lerp(new THREE.Color("#f0b85b"), 0.14);
        monolithMat.emissive.lerp(new THREE.Color("#8a5511"), 0.14);
        cageMat.opacity = 0.18;
      }

      currentX += (targetX - currentX) * 0.06;
      currentY += (targetY - currentY) * 0.06;

      if (!prefersReduced) {
        monolithMesh.rotation.y = t * 0.24 + currentX * 1.4;
        monolithMesh.rotation.x = t * 0.14 + currentY * 1.1;
        cageMesh.rotation.y = -t * 0.16 + currentX * 0.8;
        cageMesh.rotation.z = t * 0.08;
        ring.rotation.z = t * 0.18;
        particles.rotation.y = t * 0.03;
        group.position.y = Math.sin(t * 0.9) * 0.1;
      }

      renderer.render(scene, camera);
    };

    // Pause WebGL completely when Hero scrolls out of viewport!
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && rafId === 0) {
          clock.getDelta();
          animate();
        }
      },
      { threshold: 0.02 }
    );
    observer.observe(container);

    animate();

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      monolithGeo.dispose();
      monolithMat.dispose();
      cageGeo.dispose();
      cageMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      pGeo.dispose();
      pMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (!webglReady) {
    return (
      <div className="relative h-full w-full overflow-hidden rounded-3xl border border-white/10 bg-[#0b0d12]">
        <Image
          src={assetUrl("/assets/images/hero-monolith.webp")}
          alt="Ekiz Digital 3D Mimari Monolit"
          fill
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="h-full w-full cursor-grab active:cursor-grabbing"
      aria-label="Etkileşimli 3D Mimari Heykel"
    />
  );
}
