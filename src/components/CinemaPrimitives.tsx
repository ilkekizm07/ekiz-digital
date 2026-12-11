"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";

export const CINEMA_EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Fast 0.75s architectural studio curtain lift on first visit.
 * Never blocks reduced-motion users or repeat reloads in the same tab.
 */
export function StudioCurtainIntro() {
  const [visible, setVisible] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    try {
      if (window.sessionStorage.getItem("ekiz_intro_seen_v3")) return;
      window.sessionStorage.setItem("ekiz_intro_seen_v3", "1");
    } catch {
      // ignore storage errors
    }

    const startId = window.requestAnimationFrame(() => setVisible(true));
    const start = performance.now();
    const duration = 680;
    let rafId = 0;

    const step = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setCount(Math.round(p * 100));
      if (p < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        window.setTimeout(() => setVisible(false), 120);
      }
    };
    rafId = window.requestAnimationFrame(step);

    return () => {
      window.cancelAnimationFrame(startId);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: "0%" }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.65, ease: [0.77, 0, 0.175, 1] }}
          className="fixed inset-0 z-[2000] flex flex-col justify-between bg-[#050608] p-8 sm:p-12"
          aria-hidden="true"
        >
          <div className="flex items-center justify-between text-xs font-medium text-[#a2aab8]">
            <span className="font-display tracking-tight text-white">EKİZ DIGITAL</span>
            <span className="font-telemetry">ANTALYA · STUDIO</span>
          </div>

          <div className="flex items-end justify-between border-t border-white/15 pt-6">
            <div className="font-display text-2xl font-semibold text-white sm:text-4xl">
              Dijital Mimari Yükleniyor
            </div>
            <div className="font-telemetry text-4xl font-bold text-[#e8a849] sm:text-6xl">
              {String(count).padStart(2, "0")}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * GPU-only spring-damped architectural cursor ring (desktop fine pointer only).
 */
export function ArchitecturalCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovered, setHovered] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const x = useSpring(rawX, { stiffness: 360, damping: 32, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 360, damping: 32, mass: 0.4 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    const raf = window.requestAnimationFrame(() => setEnabled(true));

    const onMove = (e: PointerEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      const target = e.target as HTMLElement | null;
      setHovered(Boolean(target?.closest("a, button, select, input")));
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, [rawX, rawY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      className="pointer-events-none fixed left-0 top-0 z-[1900] -ml-4 -mt-4 hidden lg:block"
    >
      <motion.div
        animate={{
          scale: hovered ? 1.65 : 1,
          borderColor: hovered ? "rgba(232,168,73,0.9)" : "rgba(244,245,247,0.35)",
          backgroundColor: hovered ? "rgba(232,168,73,0.12)" : "transparent",
        }}
        transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
        className="h-8 w-8 rounded-full border"
      />
    </motion.div>
  );
}

/**
 * Masked architectural typography reveal — lines rise cleanly from an invisible baseline.
 */
export function SplitLineReveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <div className="overflow-hidden">
      <motion.div
        initial={{ y: "100%", opacity: 0 }}
        whileInView={{ y: "0%", opacity: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65, delay, ease: CINEMA_EASE }}
        className={className}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * GPU-accelerated architectural curtain wipe for editorial images & showcase panels.
 */
export function CurtainReveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ clipPath: "inset(14% 0% 0% 0% round 24px)", opacity: 0, y: 24 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0% round 24px)", opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.78, delay, ease: CINEMA_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const MARQUEE_ITEMS = [
  "3D WEBGL MİMARİ",
  "95+ MOBİL HIZ",
  "0 ₺ AYLIK SUNUCU KİRASI",
  "24 SAATTE ÜCRETSİZ TASLAK",
  "60 FPS SİNEMATİK HAREKET",
  "KOMİSYONSUZ SATIŞ & QR MENÜ",
  "ANTALYA & GLOBAL",
];

/**
 * Butter-smooth pure-CSS GPU marquee ribbon between architectural acts.
 */
export function ArchitecturalMarquee() {
  return (
    <div
      className="relative overflow-hidden border-y border-white/10 bg-[#080a0f] py-4"
      aria-hidden="true"
    >
      <div className="animate-marquee-slow flex items-center gap-10">
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex shrink-0 items-center gap-10">
            <span className="font-display text-sm font-semibold tracking-[0.16em] text-[#d8dce4]">
              {item}
            </span>
            <span className="h-1.5 w-1.5 rotate-45 bg-[#e8a849]" />
          </div>
        ))}
      </div>
    </div>
  );
}
