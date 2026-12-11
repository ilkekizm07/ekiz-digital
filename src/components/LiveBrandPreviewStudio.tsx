"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Globe, MessageCircle, ShieldCheck, Sparkles, Wand2 } from "lucide-react";
import { CINEMA_EASE, SplitLineReveal } from "@/components/CinemaPrimitives";

const AURAS = [
  { id: "amber", label: "Şampanya Altın", color: "#e8a849", soft: "rgba(232,168,73,0.18)" },
  { id: "emerald", label: "Akdeniz Zümrüt", color: "#34d399", soft: "rgba(52,211,153,0.18)" },
  { id: "sapphire", label: "Gece Safir", color: "#38bdf8", soft: "rgba(56,189,248,0.18)" },
  { id: "platinum", label: "Platin Gümüş", color: "#e2e8f0", soft: "rgba(226,232,240,0.16)" },
] as const;

const PREVIEW_SECTORS = [
  {
    id: "restoran",
    label: "Restoran & Kafe",
    heroTitle: "Antalya'nın En Seçkin Lezzet Deneyimi",
    cta: "QR Menüyü Aç & Masa Ayırt",
    pkg: "pro" as const,
  },
  {
    id: "turizm",
    label: "Otel, Villa & VIP Transfer",
    heroTitle: "Akdeniz'de 5 Yıldızlı Özel Rezervasyon",
    cta: "Anında Fiyat Gör & Rezervasyon Yap",
    pkg: "vip" as const,
  },
  {
    id: "klinik",
    label: "Klinik & Estetik",
    heroTitle: "Güven Veren Modern Sağlık & Estetik Merkezi",
    cta: "Ücretsiz Ön Görüşme Randevusu",
    pkg: "vip" as const,
  },
  {
    id: "cicekci",
    label: "Butik & Çiçekçi",
    heroTitle: "Aynı Gün Özel Tasarım & Hızlı Teslimat",
    cta: "Kataloğu İncele & Sipariş Ver",
    pkg: "pro" as const,
  },
  {
    id: "oto",
    label: "Oto Detailing & Servis",
    heroTitle: "Seramik, PPF & Premium Araç Koruma Stüdyosu",
    cta: "Araç Segmentine Göre Fiyat Hesapla",
    pkg: "pro" as const,
  },
] as const;

/**
 * VIP Innovation: Interactive 3D Floating Brand Preview Studio.
 * Visitors type their own business name and immediately see their future luxury site
 * rendered inside a floating 3D-tilted holographic device stage.
 */
export function LiveBrandPreviewStudio({
  onApplyBrand,
}: {
  onApplyBrand: (brandName: string, sectorId: string, pkgId: "vitrin" | "pro" | "vip") => void;
}) {
  const [brandInput, setBrandInput] = useState("Lara Velvet Studio");
  const [sectorIdx, setSectorIdx] = useState(0);
  const [auraIdx, setAuraIdx] = useState(0);

  const sector = PREVIEW_SECTORS[sectorIdx];
  const aura = AURAS[auraIdx];
  const displayName = brandInput.trim() || "Sizin Markanız";

  return (
    <section className="relative border-y border-white/10 bg-[#070a10]/85 py-20 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#e8a849]">Canlı 3D marka önizleme stüdyosu</p>
          <SplitLineReveal>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Kendi işletmenizin adını yazın, gelecekteki sitenizi anında görün
            </h2>
          </SplitLineReveal>
        </div>

        <div className="mt-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* LEFT: Interactive Controls */}
          <div className="space-y-6 rounded-3xl border border-white/12 bg-[#0c1018]/95 p-6 sm:p-8 lg:col-span-5">
            <label className="block text-sm">
              <span className="font-semibold text-white">1. İşletme veya Marka Adınız</span>
              <input
                type="text"
                maxLength={32}
                value={brandInput}
                onChange={(e) => setBrandInput(e.target.value)}
                placeholder="Örn: Lara Artisan Cafe"
                className="mt-2 min-h-[48px] w-full rounded-xl border border-white/15 bg-[#131824] px-4 text-sm font-medium text-white placeholder:text-[#727b8c] focus:border-[#e8a849]"
              />
            </label>

            <div>
              <div className="text-sm font-semibold text-white">2. Sektör Seçin</div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {PREVIEW_SECTORS.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSectorIdx(idx)}
                    className={`min-h-[38px] rounded-xl border px-3 py-1.5 text-xs font-semibold transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.97] ${
                      idx === sectorIdx
                        ? "border-[#e8a849] bg-[#e8a849] text-[#050608]"
                        : "border-white/12 bg-[#131824] text-[#a2aab8] hover:text-white"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="text-sm font-semibold text-white">3. Marka Renk Aurası</div>
              <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                {AURAS.map((a, idx) => (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => setAuraIdx(idx)}
                    className={`flex min-h-[42px] items-center gap-2.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-[border-color,background-color,transform] duration-150 active:scale-[0.97] ${
                      idx === auraIdx
                        ? "border-white/50 bg-white/10 text-white"
                        : "border-white/10 bg-[#131824] text-[#a2aab8] hover:text-white"
                    }`}
                  >
                    <span
                      className="h-3.5 w-3.5 shrink-0 rounded-full"
                      style={{ backgroundColor: a.color }}
                    />
                    <span className="truncate">{a.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => onApplyBrand(displayName, sector.id, sector.pkg)}
              className="btn-amber inline-flex min-h-[50px] w-full items-center justify-center gap-2 px-5 py-3 text-sm"
            >
              <Wand2 className="h-4 w-4" aria-hidden="true" />
              <span>Bu Tasarımı Benim Markam İçin Hazırla</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* RIGHT: FLOATING 3D HOLOGRAPHIC LIVE SITE PREVIEW */}
          <div className="lg:col-span-7" style={{ perspective: "1200px" }}>
            <motion.div
              animate={{
                rotateY: [-3.5, 3.5, -3.5],
                rotateX: [2, -1.5, 2],
                y: [0, -10, 0],
              }}
              transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
              className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#0a0d14] p-6 shadow-[0_36px_100px_rgba(0,0,0,0.75)] sm:p-9"
              style={{
                boxShadow: `0 32px 90px rgba(0,0,0,0.75), 0 0 60px ${aura.soft}`,
              }}
            >
              {/* Dynamic ambient color aura */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-500"
                style={{
                  background: `radial-gradient(480px circle at 82% 20%, ${aura.soft}, transparent 68%)`,
                }}
              />

              {/* Live holographic preview top header */}
              <div className="relative flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <span
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold text-[#050608]"
                    style={{ backgroundColor: aura.color }}
                  >
                    {displayName.slice(0, 2).toUpperCase()}
                  </span>
                  <span className="font-display text-sm font-bold text-white sm:text-base">
                    {displayName}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-telemetry text-[11px] text-[#cbd5e1]">
                  <Globe className="h-3 w-3" style={{ color: aura.color }} />
                  <span>98/100 Hız</span>
                </span>
              </div>

              {/* Live preview hero */}
              <div className="relative py-8 sm:py-10">
                <div
                  className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold"
                  style={{
                    borderColor: `${aura.color}55`,
                    backgroundColor: aura.soft,
                    color: aura.color,
                  }}
                >
                  <Sparkles className="h-3 w-3" />
                  <span>{sector.label} · 2027 VIP Vitrin</span>
                </div>

                <motion.h3
                  key={`${displayName}-${sector.id}`}
                  initial={{ opacity: 0.4, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, ease: CINEMA_EASE }}
                  className="font-display mt-4 text-2xl font-bold leading-tight text-white sm:text-4xl"
                >
                  {displayName} — {sector.heroTitle}
                </motion.h3>

                <p className="mt-3 max-w-lg text-xs leading-relaxed text-[#a2aab8] sm:text-sm">
                  Mobilde 1 saniyenin altında açılan, Google Haritalar uyumlu, komisyonsuz doğrudan sipariş ve WhatsApp rezervasyon akışı.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <span
                    className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold text-[#050608] sm:text-sm"
                    style={{ backgroundColor: aura.color }}
                  >
                    <span>{sector.cta}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white">
                    <MessageCircle className="h-3.5 w-3.5 text-emerald-400" />
                    <span>WhatsApp</span>
                  </span>
                </div>
              </div>

              {/* Live telemetry footer */}
              <div className="relative flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4 text-[11px] text-[#a2aab8]">
                <span className="inline-flex items-center gap-1.5 text-white">
                  <ShieldCheck className="h-3.5 w-3.5" style={{ color: aura.color }} />
                  <span>SSL Güvenlik · 0 ₺/Ay Sunucu Kirası</span>
                </span>
                <span className="font-telemetry">EKİZ DIGITAL PREVIEW</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
