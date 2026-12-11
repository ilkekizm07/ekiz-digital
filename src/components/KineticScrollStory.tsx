"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Gauge, Layers, Smartphone } from "lucide-react";
import { assetUrl } from "@/data/agency";
import { CINEMA_EASE, CurtainReveal, SplitLineReveal } from "@/components/CinemaPrimitives";

const CHAPTERS = [
  {
    index: "01",
    tag: "Sıfır Risk · 24 Saatte Ön Taslak",
    title: "Görmeden tek kuruş ödemeyin.",
    desc: "İşletmenizin adını, sektörünü ve renklerini paylaşıyorsunuz. 24 saat içinde telefonunuzdan açıp dokunarak test edebileceğiniz gerçek, çalışan ön taslağınızı hazırlayıp gönderiyoruz.",
    metricLabel: "Ön Taslak Teslimi",
    metricValue: "24 Saat",
    subMetric: "Ücretsiz · Onay sonrası %50 başlangıç",
    highlights: [
      "Telefonunuzda canlı dokunarak test edilen gerçek prototip",
      "Hazır WordPress teması değil, markanıza özel sıfırdan kod",
      "Beğenmezseniz hiçbir bağlayıcılık veya ücret yok",
    ],
    accent: "#e8a849",
    icon: "phone" as const,
  },
  {
    index: "02",
    tag: "Mühendislik & Core Web Vitals",
    title: "Aylık 0 ₺ sunucu kirası, 95+ mobil hız.",
    desc: "Geleneksel ajansların her yıl 5.000 – 15.000 ₺ yenileme istediği hantal sistemleri unutun. Küresel CDN altyapısında 1 saniyenin altında açılan, 60fps akıcı mimari siteler kuruyoruz.",
    metricLabel: "Aylık Barındırma",
    metricValue: "0 ₺ / Ay",
    subMetric: "98/100 Mobil Hız · %100 Domain Sahipliği",
    highlights: [
      "Alan adı ve kaynak kodları %100 sizin üzerinize tescil edilir",
      "Ücretsiz SSL güvenlik sertifikası ve 5G mobil optimizasyon",
      "Antalya / ilçe bazlı Google Haritalar ve teknik SEO uyumu",
    ],
    accent: "#38bdf8",
    icon: "gauge" as const,
  },
  {
    index: "03",
    tag: "Komisyonsuz Çok Kanallı Satış",
    title: "Ziyaretçiyi doğrudan müşteriye çevirin.",
    desc: "Siteden direkt form, tek tık WhatsApp sipariş fişi, Instagram DM ve dilerseniz Shopier/iyzico kredi kartı bağlantısı tek akışta birleşir. Aracı komisyonu olmadan kazanın.",
    metricLabel: "Aracı Komisyonu",
    metricValue: "%0",
    subMetric: "Direkt Form · WhatsApp · Kart Linki",
    highlights: [
      "İnteraktif fiyat hesaplayıcı, sepet, QR menü veya saatli randevu",
      "TR / EN / DE / RU çok dilli turizm & sağlık turizmi altyapısı",
      "6698 KVKK aydınlatma ve çerez onay mimarisi hazır gelir",
    ],
    accent: "#22c55e",
    icon: "layers" as const,
  },
] as const;

/**
 * Continuous Architectural Cinema Section (ZERO scroll pinning, ZERO stuck feeling!).
 * Uses pure GPU-composited scroll parallax + curtain reveals for silky 60fps storytelling.
 */
export function KineticScrollStory({
  onRequestDraft,
}: {
  onRequestDraft: () => void;
}) {
  const monolithRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: monolithRef,
    offset: ["start end", "end start"],
  });
  const monolithY = useTransform(scrollYProgress, [0, 1], [-28, 28]);
  const monolithScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1.0, 1.05]);

  return (
    <section id="vizyon" className="relative bg-[#07090e] py-20 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        {/* Full-Bleed Architectural Monolith Film Banner (scroll parallax, zero pin) */}
        <div
          ref={monolithRef}
          className="relative mb-20 overflow-hidden rounded-3xl border border-white/12 bg-[#0b0d12]"
        >
          <div className="relative h-[260px] w-full overflow-hidden sm:h-[380px] lg:h-[440px]">
            <motion.div
              style={{ y: monolithY, scale: monolithScale }}
              className="absolute inset-0 will-change-transform"
            >
              <Image
                src={assetUrl("/assets/images/hero-monolith.webp")}
                alt="Ekiz Digital Mimari Tasarım Felsefesi"
                fill
                sizes="100vw"
                className="object-cover"
              />
            </motion.div>
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#07090e] via-[#07090e]/45 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 flex flex-col justify-between gap-4 p-6 sm:p-10 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="text-sm font-medium text-[#e8a849]">Mimari web mühendisliği</p>
                <SplitLineReveal>
                  <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
                    Kendi sitemiz ne kadar akıcıysa, sizin markanız da öyle görünür.
                  </h2>
                </SplitLineReveal>
              </div>
              <button
                type="button"
                onClick={onRequestDraft}
                className="btn-amber inline-flex min-h-[48px] shrink-0 items-center gap-2 self-start px-6 py-3 text-sm lg:self-auto"
              >
                <span>24 Saatte Ücretsiz Taslak İste</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* 3 Flowing Editorial Architectural Chapters (Zero Pin Freeze!) */}
        <div className="space-y-10 lg:space-y-14">
          {CHAPTERS.map((ch, idx) => (
            <CurtainReveal key={ch.index} delay={idx * 0.05}>
              <article className="grid items-center gap-8 rounded-3xl border border-white/10 bg-[#0b0e15] p-6 transition-[border-color] duration-300 hover:border-white/25 sm:p-10 lg:grid-cols-12 lg:gap-12">
                {/* Editorial Copy Column */}
                <div className={`lg:col-span-7 ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                  <div className="flex items-center gap-3">
                    <span
                      className="font-telemetry text-xs font-bold"
                      style={{ color: ch.accent }}
                    >
                      {ch.index} / 03
                    </span>
                    <span className="h-px w-8 bg-white/20" aria-hidden="true" />
                    <span className="text-xs font-medium text-[#a2aab8]">{ch.tag}</span>
                  </div>

                  <SplitLineReveal delay={0.05}>
                    <h3 className="font-display mt-4 text-2xl font-semibold leading-[1.15] tracking-tight text-white sm:text-4xl">
                      {ch.title}
                    </h3>
                  </SplitLineReveal>

                  <p className="mt-4 text-base leading-relaxed text-[#a2aab8]">{ch.desc}</p>

                  <ul className="mt-6 space-y-3">
                    {ch.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-[#dde1e8]">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0"
                          style={{ color: ch.accent }}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Kinetic Metric / Visual Card */}
                <div className={`lg:col-span-5 ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.25, ease: CINEMA_EASE }}
                    className="rounded-2xl border border-white/10 bg-[#111520] p-6 sm:p-7"
                  >
                    <div className="flex items-center justify-between border-b border-white/10 pb-5">
                      <div>
                        <div className="text-xs font-medium text-[#a2aab8]">{ch.metricLabel}</div>
                        <div
                          className="font-numeral mt-1 text-4xl font-bold tracking-tight sm:text-5xl"
                          style={{ color: ch.accent }}
                        >
                          {ch.metricValue}
                        </div>
                      </div>
                      <div className="flex h-13 w-13 items-center justify-center rounded-2xl border border-white/12 bg-[#0a0d14]">
                        {ch.icon === "phone" && (
                          <Smartphone className="h-6 w-6 text-[#e8a849]" />
                        )}
                        {ch.icon === "gauge" && <Gauge className="h-6 w-6 text-[#38bdf8]" />}
                        {ch.icon === "layers" && <Layers className="h-6 w-6 text-[#22c55e]" />}
                      </div>
                    </div>

                    {/* Live Animated Speed & Value Comparison */}
                    <div className="mt-5 space-y-4">
                      <div>
                        <div className="flex items-center justify-between text-xs font-medium">
                          <span className="text-white">Ekiz Digital Mimarisi</span>
                          <span className="font-telemetry text-[#22c55e]">
                            {idx === 0 ? "24 Saat" : idx === 1 ? "98 / 100 · 0.6s" : "%0 Komisyon"}
                          </span>
                        </div>
                        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
                          <motion.div
                            initial={{ scaleX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true, amount: 0.5 }}
                            transition={{ duration: 0.9, ease: CINEMA_EASE }}
                            style={{
                              transformOrigin: "0% 50%",
                              backgroundColor: ch.accent,
                            }}
                            className="h-full w-[96%] rounded-full"
                          />
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center justify-between text-xs font-medium">
                          <span className="text-[#8a93a6]">Klasik Hazır Tema / Ajans</span>
                          <span className="font-telemetry text-[#8a93a6]">
                            {idx === 0 ? "2–4 Hafta" : idx === 1 ? "52 / 100 · 4.2s" : "%15–30 Kesinti"}
                          </span>
                        </div>
                        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
                          <div className="h-full w-[44%] rounded-full bg-white/25" />
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 border-t border-white/10 pt-4 text-xs text-[#a2aab8]">
                      {ch.subMetric}
                    </div>
                  </motion.div>
                </div>
              </article>
            </CurtainReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
