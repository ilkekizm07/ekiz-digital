"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { PACKAGES, SECTOR_SOLUTIONS, formatTry } from "@/data/agency";

export function SectorMatrixSection({
  onSelectSector,
}: {
  onSelectSector: (sectorId: string, pkgId: "vitrin" | "pro" | "vip") => void;
}) {
  const [activeId, setActiveId] = useState(SECTOR_SOLUTIONS[0].id);
  const active = SECTOR_SOLUTIONS.find((s) => s.id === activeId) || SECTOR_SOLUTIONS[0];
  const recommended = PACKAGES.find((p) => p.id === active.recommendedPkg) || PACKAGES[1];

  return (
    <section id="sektorler" className="relative border-y border-white/10 bg-[#07090e] py-20 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#e8a849]">Sektöre özel mimari</p>
          <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#f4f5f7] sm:text-5xl">
            Her işletme için ayrı satış kurgusu
          </h2>
          <p className="mt-3 text-base text-[#a2aab8]">
            Kopyala-yapıştır tek tip şablon yerine sektörünüzün müşteri davranışına göre tasarlanan akışlar.
          </p>
        </div>

        {/* Shared-element horizontal tab rail */}
        <div
          className="mt-8 flex gap-2 overflow-x-auto pb-2"
          role="tablist"
          aria-label="Sektör çözümleri"
        >
          {SECTOR_SOLUTIONS.map((sec) => {
            const selected = sec.id === active.id;
            return (
              <button
                key={sec.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveId(sec.id)}
                className={`relative min-h-[44px] shrink-0 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors duration-200 ${
                  selected
                    ? "text-[#050608]"
                    : "border border-white/12 bg-[#0d1017] text-[#a2aab8] hover:text-white"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="sector-active-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-[#e8a849]"
                  />
                )}
                <span className="relative z-10">{sec.short}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
            className="mt-8 grid gap-8 rounded-3xl border border-white/12 bg-[#0d1017] p-6 sm:p-10 lg:grid-cols-12"
          >
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-[#e8a849]">{active.label}</p>
              <h3 className="font-display mt-2 text-2xl font-semibold text-white sm:text-3xl">
                {active.title}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-[#a2aab8]">{active.desc}</p>

              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {active.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-sm text-[#dde1e8]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#e8a849]" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between border-t border-white/10 pt-6 lg:col-span-5 lg:border-s lg:border-t-0 lg:ps-8 lg:pt-0">
              <div>
                <p className="text-xs font-medium text-[#a2aab8]">Önerilen Paket</p>
                <div className="font-display mt-1 text-2xl font-semibold text-white">
                  {recommended.name}
                </div>
                <div className="mt-3 flex items-baseline gap-3">
                  <span className="font-numeral text-3xl font-bold text-[#e8a849]">
                    {formatTry(recommended.price)}
                  </span>
                  <span className="font-numeral text-sm text-[#727b8c] line-through">
                    {formatTry(recommended.oldPrice)}
                  </span>
                </div>
                <p className="mt-2 text-xs text-[#a2aab8]">
                  Teslim: {recommended.delivery} · Aylık sunucu kirası 0 ₺
                </p>
              </div>

              <button
                type="button"
                onClick={() => onSelectSector(active.id, active.recommendedPkg)}
                className="btn-amber mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2 px-5 py-3 text-sm"
              >
                <span>Bu Sektörle Fiyat Hesapla</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
