"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import * as THREE from "three";
import { assetUrl } from "@/data/agency";

export type SculptureMaterialMode = "chrome" | "amber" | "wireframe";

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

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      Math.max(1, container.clientWidth) / Math.max(1, container.clientHeight),
      0.1,
      100
    );
    camera.position.set(0, 0.1, 6.4);

    // Sculptural group
    const group = new THREE.Group();
    scene.add(group);

    // Core faceted futuristic torus-knot sculpture
    const knotGeo = new THREE.TorusKnotGeometry(1.42, 0.42, 180, 28, 2, 3);
    const knotMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#1a1f2b"),
      metalness: 0.92,
      roughness: 0.16,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      reflectivity: 1.0,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    group.add(knotMesh);

    // Inner glowing architectural core icosahedron
    const coreGeo = new THREE.IcosahedronGeometry(0.76, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#e8a849"),
      emissive: new THREE.Color("#c97e1c"),
      emissiveIntensity: 0.55,
      metalness: 0.75,
      roughness: 0.25,
      wireframe: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    group.add(coreMesh);

    // Precision orbital titanium rings
    const ring1Geo = new THREE.TorusGeometry(2.35, 0.014, 16, 128);
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#e8a849"),
      emissive: new THREE.Color("#e8a849"),
      emissiveIntensity: 0.35,
      metalness: 0.9,
      roughness: 0.2,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI * 0.38;
    ring1.rotation.y = Math.PI * 0.12;
    group.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.72, 0.008, 12, 128);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color("#8a95a8"),
      transparent: true,
      opacity: 0.32,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = -Math.PI * 0.28;
    ring2.rotation.z = Math.PI * 0.22;
    group.add(ring2);

    // Subtle spatial depth starfield particles
    const particleCount = 420;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 3.2 + Math.random() * 5.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi) - 1.2;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const pMat = new THREE.PointsMaterial({
      color: new THREE.Color("#f5cc84"),
      size: 0.028,
      transparent: true,
      opacity: 0.52,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // Architectural studio lighting rig (molten amber rim + cool titanium key)
    const ambient = new THREE.AmbientLight(0xdbe2f0, 0.55);
    scene.add(ambient);

    const amberKey = new THREE.PointLight(0xf2b354, 42, 18);
    amberKey.position.set(4.5, 2.2, 4.2);
    scene.add(amberKey);

    const titaniumFill = new THREE.PointLight(0xaec6e8, 28, 18);
    titaniumFill.position.set(-4.8, -1.8, 3.6);
    scene.add(titaniumFill);

    const topRim = new THREE.DirectionalLight(0xffffff, 1.8);
    topRim.position.set(0, 6, -3);
    scene.add(topRim);

    // Pointer + scroll spring targets
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      targetX = nx * 0.42;
      targetY = ny * 0.32;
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
    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Sync material mode smoothly
      const activeMode = modeRef.current;
      if (activeMode === "chrome") {
        knotMat.wireframe = false;
        knotMat.color.lerp(new THREE.Color("#232938"), 0.08);
        knotMat.emissive.lerp(new THREE.Color("#06080c"), 0.08);
        knotMat.roughness = 0.14;
        knotMat.metalness = 0.94;
      } else if (activeMode === "amber") {
        knotMat.wireframe = false;
        knotMat.color.lerp(new THREE.Color("#c9882f"), 0.08);
        knotMat.emissive.lerp(new THREE.Color("#3b2104"), 0.08);
        knotMat.roughness = 0.2;
        knotMat.metalness = 0.96;
      } else {
        knotMat.wireframe = true;
        knotMat.color.lerp(new THREE.Color("#e8a849"), 0.12);
        knotMat.emissive.lerp(new THREE.Color("#7c4d0f"), 0.12);
        knotMat.roughness = 0.35;
        knotMat.metalness = 0.6;
      }

      // Spring-damped pointer inertia
      currentX += (targetX - currentX) * 0.055;
      currentY += (targetY - currentY) * 0.055;

      const scrollFactor = Math.min(1.5, window.scrollY / 900);

      if (!prefersReduced) {
        knotMesh.rotation.y = t * 0.22 + currentX * 1.4 + scrollFactor * 1.2;
        knotMesh.rotation.x = t * 0.14 + currentY * 1.1;
        coreMesh.rotation.y = -t * 0.35;
        coreMesh.rotation.z = t * 0.2;
        ring1.rotation.z = t * 0.16;
        ring2.rotation.y = -t * 0.11;
        particles.rotation.y = t * 0.03 + currentX * 0.2;
        group.position.y = Math.sin(t * 0.85) * 0.12;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      knotGeo.dispose();
      knotMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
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
