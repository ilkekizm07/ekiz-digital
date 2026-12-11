"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeftRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Gauge,
  MessageCircle,
  Sparkles,
  Zap,
} from "lucide-react";
import { CINEMA_EASE, SplitLineReveal } from "@/components/CinemaPrimitives";

/**
 * Replaces abstract text blocks with a 90% visual, interactive,
 * animated Before / After transformation stage + 3 live telemetry cards.
 * Zero scroll-pinning, silky 60fps on both Desktop & Mobile.
 */
export function LiveTransformationLab({
  onRequestDraft,
}: {
  onRequestDraft: () => void;
}) {
  const [splitPct, setSplitPct] = useState(56);

  return (
    <section id="vizyon" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#e8a849]">Farkı gözünüzle görün</p>
            <SplitLineReveal>
              <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
                Sıradan bir site ile Ekiz Digital arasındaki fark
              </h2>
            </SplitLineReveal>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSplitPct(16)}
              className="btn-titanium min-h-[40px] px-3.5 py-2 text-xs"
            >
              Eski Siteyi Gör
            </button>
            <button
              type="button"
              onClick={() => setSplitPct(84)}
              className="btn-amber min-h-[40px] px-3.5 py-2 text-xs"
            >
              Ekiz Digital 2027
            </button>
          </div>
        </div>

        {/* INTERACTIVE DRAGGABLE BEFORE / AFTER 3D STAGE */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: CINEMA_EASE }}
          className="relative mt-10 overflow-hidden rounded-3xl border border-white/15 bg-[#090c12]/90 shadow-[0_32px_90px_rgba(0,0,0,0.65)]"
        >
          <div className="relative h-[400px] w-full select-none sm:h-[440px]">
            {/* RIGHT / UNDERLAY: EKIZ DIGITAL 2027 FUTURE EXPERIENCE */}
            <div className="absolute inset-0 flex flex-col justify-between bg-[#080b11] p-6 sm:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(520px circle at 78% 28%, rgba(232,168,73,0.18), transparent 65%), radial-gradient(400px circle at 30% 80%, rgba(34,197,94,0.12), transparent 65%)",
                }}
              />

              <div className="relative flex items-center justify-between">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#e8a849]/40 bg-[#e8a849]/12 px-3.5 py-1 text-xs font-semibold text-[#f5cc84]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Ekiz Digital 2027 Standardı</span>
                </span>
                <span className="font-telemetry rounded-lg border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-300">
                  98 / 100 · 0.6 sn
                </span>
              </div>

              <div className="relative my-auto grid gap-6 md:grid-cols-12 md:items-center">
                <div className="md:col-span-7">
                  <div className="font-display text-2xl font-bold text-white sm:text-4xl">
                    3D Etkileşimli · 0 ₺ Sunucu Kirası
                  </div>
                  <p className="mt-2.5 max-w-lg text-sm text-[#b8c0ce] sm:text-base">
                    Müşteri girer girmez hızı ve kaliteyi hisseder; tek dokunuşla sipariş, randevu veya WhatsApp teklifi gönderir.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2.5 text-xs font-semibold">
                    <span className="rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-white">
                      ✓ 24 Saatte Ücretsiz Taslak
                    </span>
                    <span className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-3 py-2 text-emerald-200">
                      ✓ %0 Aracı Komisyonu
                    </span>
                  </div>
                </div>

                {/* Live Floating Animated Order Pulse Card */}
                <div className="hidden md:col-span-5 md:block">
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
                    className="rounded-2xl border border-[#e8a849]/45 bg-[#0f141e]/95 p-5 shadow-2xl"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#e8a849]">CANLI SİPARİŞ AKIŞI</span>
                      <span className="inline-flex items-center gap-1.5 text-emerald-400">
                        <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                        Aktif
                      </span>
                    </div>
                    <div className="mt-4 space-y-2.5 text-xs">
                      <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#151b28] px-3 py-2.5">
                        <span className="text-white">Yeni WhatsApp Siparişi</span>
                        <span className="font-telemetry text-emerald-300">Az önce</span>
                      </div>
                      <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#151b28] px-3 py-2.5">
                        <span className="text-white">Online Randevu Onayı</span>
                        <span className="font-telemetry text-[#e8a849]">2 dk önce</span>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>

              <div className="relative flex items-center justify-between border-t border-white/10 pt-4 text-xs text-[#a2aab8]">
                <span>Aylık Hosting: <strong className="text-emerald-300">0 ₺</strong></span>
                <span>Google Mobil Hız: <strong className="text-white">98 / 100</strong></span>
              </div>
            </div>

            {/* LEFT / OVERLAY: SLOW CLUNKY OLD SITE (clipped dynamically by slider) */}
            <div
              className="absolute inset-0 flex flex-col justify-between bg-[#1b1d22] p-6 sm:p-10"
              style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full border border-red-400/35 bg-red-500/15 px-3.5 py-1 text-xs font-semibold text-red-200">
                  Klasik Hazır Tema / Eski Site
                </span>
                <span className="font-telemetry rounded-lg border border-red-400/35 bg-red-500/15 px-3 py-1 text-xs font-bold text-red-200">
                  48 / 100 · 4.8 sn
                </span>
              </div>

              <div className="my-auto max-w-lg">
                <div className="font-display text-2xl font-bold text-[#9ca3af] sm:text-4xl">
                  Yavaş Açılan, Her Yıl Kira İsteyen Şablon
                </div>
                <p className="mt-2.5 text-sm text-[#8a909d] sm:text-base">
                  Müşteri 4 saniye bekleyip siteyi kapatıyor. Fiyat yok, interaktif hesaplama yok; her yıl sunucu ve tema yenileme faturası çıkıyor.
                </p>
                <div className="mt-5 flex flex-wrap gap-2.5 text-xs font-medium text-red-200/90">
                  <span className="rounded-xl border border-red-400/25 bg-red-950/50 px-3 py-2">
                    ✕ Yıllık 6.000–12.000 ₺ Kira
                  </span>
                  <span className="rounded-xl border border-red-400/25 bg-red-950/50 px-3 py-2">
                    ✕ 3–6 Hafta Bekleme
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-white/10 pt-4 text-xs text-[#8a909d]">
                <span>Yıllık Yenileme: <strong className="text-red-300">Yüksek</strong></span>
                <span>Müşteri Dönüşümü: <strong className="text-red-300">Düşük</strong></span>
              </div>
            </div>

            {/* GLOWING VERTICAL DIVIDER LINE & HANDLE */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 z-20 w-[2px] bg-[#e8a849] shadow-[0_0_24px_rgba(232,168,73,0.9)]"
              style={{ left: `${splitPct}%` }}
            >
              <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#e8a849] bg-[#050608] text-[#e8a849] shadow-[0_0_30px_rgba(232,168,73,0.65)]">
                <ArrowLeftRight className="h-4 w-4" />
              </div>
            </div>

            {/* Accessible full-area range slider (works effortlessly on desktop drag AND mobile swipe!) */}
            <input
              type="range"
              min={8}
              max={92}
              value={splitPct}
              onChange={(e) => setSplitPct(Number(e.target.value))}
              aria-label="Eski site ve Ekiz Digital karşılaştırma kaydırıcısı"
              className="absolute inset-0 z-30 h-full w-full cursor-ew-resize opacity-0"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#0c1018] px-5 py-3.5 text-xs text-[#a2aab8]">
            <span>← Kaydırıcıyı sola/sağa çekerek farkı canlı karşılaştırın →</span>
            <button
              type="button"
              onClick={onRequestDraft}
              className="inline-flex items-center gap-1.5 font-semibold text-[#e8a849] hover:text-[#f5cc84]"
            >
              <span>24 Saatte Ücretsiz Taslak İste</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </motion.div>

        {/* 3 LIVING ANIMATED 3D TELEMETRY CARDS (PC + MOBILE) */}
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {/* Card 1: 24h Live Prototype */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -6 }}
            whileTap={{ scale: 0.98 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: CINEMA_EASE }}
            className="rounded-3xl border border-white/12 bg-[#0b0f17]/90 p-6"
          >
            <div className="flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#e8a849]/35 bg-[#e8a849]/12 text-[#e8a849]">
                <Clock className="h-5 w-5" />
              </div>
              <span className="font-telemetry text-2xl font-bold text-[#e8a849]">24 Saat</span>
            </div>
            <h3 className="font-display mt-5 text-xl font-semibold text-white">
              Görmeden Ödeme Yok
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#a2aab8]">
              Önce işletmenize özel çalışan ön taslağı telefonunuza gönderiyoruz. Beğenirseniz %50 ile başlıyoruz.
            </p>
          </motion.div>

          {/* Card 2: Animated Speed Gauge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -6 }}
            whileTap={{ scale: 0.98 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08, ease: CINEMA_EASE }}
            className="rounded-3xl border border-white/12 bg-[#0b0f17]/90 p-6"
          >
            <div className="flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-sky-400/35 bg-sky-400/12 text-sky-300">
                <Gauge className="h-5 w-5" />
              </div>
              <span className="font-telemetry text-2xl font-bold text-sky-300">0 ₺ / Ay</span>
            </div>
            <h3 className="font-display mt-5 text-xl font-semibold text-white">
              Sunucu Kirası Yok · 98 Hız
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#a2aab8]">
              Küresel CDN altyapısında 1 saniyenin altında açılır; alan adı ve tüm kaynak kodları %100 size ait olur.
            </p>
          </motion.div>

          {/* Card 3: Zero-Commission Sales */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -6 }}
            whileTap={{ scale: 0.98 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.16, ease: CINEMA_EASE }}
            className="rounded-3xl border border-white/12 bg-[#0b0f17]/90 p-6"
          >
            <div className="flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-400/35 bg-emerald-400/12 text-emerald-300">
                <Zap className="h-5 w-5" />
              </div>
              <span className="font-telemetry text-2xl font-bold text-emerald-300">%0</span>
            </div>
            <h3 className="font-display mt-5 text-xl font-semibold text-white">
              Komisyonsuz Direkt Satış
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#a2aab8]">
              Siteden direkt form, WhatsApp sipariş fişi, QR menü ve kredi kartı linki tek akışta birleşir.
            </p>
            <div className="mt-3 flex items-center gap-3 text-xs text-emerald-300">
              <span className="inline-flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5" /> Form
              </span>
              <span className="inline-flex items-center gap-1">
                <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
