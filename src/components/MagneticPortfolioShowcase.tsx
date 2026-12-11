"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Sparkles } from "lucide-react";
import { assetUrl, PORTFOLIO, type PortfolioProject } from "@/data/agency";
import { CINEMA_EASE, CurtainReveal, SplitLineReveal } from "@/components/CinemaPrimitives";

const FILTERS = [
  { id: "all", label: "Tümü" },
  { id: "live", label: "Canlı Yayın" },
  { id: "commerce", label: "Ticaret & QR Menü" },
  { id: "service", label: "Turizm & Hizmet" },
] as const;

function ArchitecturalProjectCard({
  project,
  featured,
  index,
  onSelectPreset,
}: {
  project: PortfolioProject;
  featured: boolean;
  index: number;
  onSelectPreset: (project: PortfolioProject) => void;
}) {
  return (
    <CurtainReveal
      delay={(index % 3) * 0.06}
      className={featured ? "md:col-span-2 lg:col-span-6" : "lg:col-span-4"}
    >
      <motion.article
        whileHover={{ y: -6 }}
        transition={{ duration: 0.28, ease: CINEMA_EASE }}
        className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/12 bg-[#0d1017] transition-[border-color] duration-200 hover:border-[#e8a849]/60"
      >
        <div
          className={`relative w-full overflow-hidden bg-[#131720] ${
            featured ? "aspect-[16/9]" : "aspect-[16/10]"
          }`}
        >
          <Image
            src={assetUrl(project.image)}
            alt={project.title}
            fill
            sizes={featured ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 1024px) 100vw, 33vw"}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0d1017] via-transparent to-black/25"
          />
          <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
            <span
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                project.isLive
                  ? "border border-emerald-400/45 bg-emerald-950/90 text-emerald-200"
                  : "border border-white/20 bg-[#050608]/90 text-[#f4f5f7]"
              }`}
            >
              {project.badge}
            </span>
            <span className="font-telemetry rounded-lg border border-white/15 bg-[#050608]/90 px-2.5 py-1 text-xs text-[#a2aab8]">
              {project.domainTag}
            </span>
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
          <div>
            <p className="text-xs font-medium text-[#e8a849]">{project.sector}</p>
            <h3
              className={`font-display mt-1.5 font-semibold text-[#f4f5f7] ${
                featured ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"
              }`}
            >
              {project.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#a2aab8]">{project.description}</p>

            <div className="mt-4 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-white/10 bg-[#141822] px-2.5 py-1 text-xs font-medium text-[#d2d7e0]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 border-t border-white/10 pt-4">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-amber inline-flex min-h-[46px] w-full items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm"
              >
                <span>Canlı Siteyi Aç &amp; Test Et</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => onSelectPreset(project)}
                className="btn-titanium inline-flex min-h-[46px] w-full items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm"
              >
                <Sparkles className="h-4 w-4 text-[#e8a849]" aria-hidden="true" />
                <span>Bu Tarzda Fiyat Hesapla</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </motion.article>
    </CurtainReveal>
  );
}

export function MagneticPortfolioShowcase({
  onSelectPreset,
}: {
  onSelectPreset: (project: PortfolioProject) => void;
}) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("all");

  const items =
    filter === "all" ? PORTFOLIO : PORTFOLIO.filter((item) => item.filter === filter);

  return (
    <section id="calismalar" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-sm font-medium text-[#e8a849]">Seçili projeler &amp; canlı yayınlar</p>
            <SplitLineReveal>
              <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#f4f5f7] sm:text-5xl">
                Gerçek yayındaki işler ve sektör vitrinleri
              </h2>
            </SplitLineReveal>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Proje filtreleri">
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f.id)}
                  className={`relative min-h-[42px] rounded-xl px-4 py-2 text-xs font-semibold transition-colors duration-200 sm:text-sm ${
                    active
                      ? "text-[#050608]"
                      : "border border-white/12 bg-[#0d1017] text-[#a2aab8] hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="portfolio-filter-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-[#e8a849]"
                    />
                  )}
                  <span className="relative z-10">{f.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Architectural Exhibition Grid: Flagship Live Sites 2-Up (6+6), Concepts 3-Up (4+4+4) */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-12">
          {items.map((project, idx) => (
            <ArchitecturalProjectCard
              key={project.id}
              project={project}
              featured={filter === "all" ? idx < 2 : items.length <= 2}
              index={idx}
              onSelectPreset={onSelectPreset}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
