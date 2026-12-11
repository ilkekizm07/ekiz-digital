"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, CheckCircle2, Gauge, Layers, ShieldCheck, Smartphone } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const STAGES = [
  {
    index: "01",
    tag: "Sıfır Risk · 24 Saatte Ön Taslak",
    title: "Görmeden tek kuruş ödemeyin.",
    desc: "İşletmenizin adını, sektörünü ve renklerini paylaşıyorsunuz. 24 saat içinde telefonunuzdan açıp test edebileceğiniz gerçek, çalışan ön taslağınızı hazırlayıp gönderiyoruz.",
    metricLabel: "Ön Taslak Teslimi",
    metricValue: "24 Saat",
    subMetric: "Ücretsiz · Onay sonrası %50 başlangıç",
    highlights: [
      "Telefonunuzda canlı dokunarak test edilen gerçek prototip",
      "Hazır WordPress teması değil, markanıza özel sıfırdan kod",
      "Beğenmezseniz hiçbir bağlayıcılık veya ücret yok",
    ],
    accent: "#e8a849",
  },
  {
    index: "02",
    tag: "Mühendislik & Core Web Vitals",
    title: "Aylık 0 ₺ sunucu kirası, 95+ mobil hız.",
    desc: "Geleneksel ajansların her yıl 5.000 – 10.000 ₺ yenileme istediği yavaş sistemleri unutun. Küresel CDN altyapısında 1 saniyenin altında açılan, Google dostu siteler kuruyoruz.",
    metricLabel: "Aylık Barındırma",
    metricValue: "0 ₺ / Ay",
    subMetric: "95+ Mobil Hız · %100 Domain Sahipliği",
    highlights: [
      "Alan adı ve kaynak kodları %100 sizin üzerinize tescil edilir",
      "Ücretsiz SSL güvenlik sertifikası ve 5G mobil optimizasyon",
      "Antalya / ilçe bazlı Google Haritalar ve teknik SEO uyumu",
    ],
    accent: "#38bdf8",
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
  },
] as const;

export function KineticScrollStory({
  onRequestDraft,
}: {
  onRequestDraft: () => void;
}) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeStage, setActiveStage] = useState(0);
  const [progressPct, setProgressPct] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const st = ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "+=2100",
        pin: true,
        scrub: 0.6,
        onUpdate: (self) => {
          const p = self.progress;
          setProgressPct(Math.round(p * 100));
          if (p < 0.34) setActiveStage(0);
          else if (p < 0.68) setActiveStage(1);
          else setActiveStage(2);
        },
      });
      return () => st.kill();
    });

    return () => mm.revert();
  }, []);

  const current = STAGES[activeStage];

  return (
    <section
      id="vizyon"
      ref={sectionRef}
      className="relative border-y border-white/10 bg-[#07090e] py-20 lg:flex lg:min-h-screen lg:items-center lg:py-16"
    >
      {/* Dynamic subtle ambient glow shifting with scroll chapter */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(640px circle at 76% 42%, ${current.accent}18, transparent 70%)`,
        }}
      />

      <div className="relative mx-auto w-full max-w-[1320px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-medium text-[#e8a849]">Nasıl çalışıyoruz</p>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#f4f5f7] sm:text-5xl">
              Üç adımda geleceğin işletme vitrini
            </h2>
          </div>

          {/* Interactive Stage Switcher (works both via scroll and click!) */}
          <div className="flex items-center gap-2" role="tablist" aria-label="Çalışma aşamaları">
            {STAGES.map((st, idx) => {
              const active = idx === activeStage;
              return (
                <button
                  key={st.index}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveStage(idx)}
                  className={`font-telemetry min-h-[40px] rounded-xl border px-3.5 py-2 text-xs font-semibold transition-[border-color,background-color,color,transform] duration-200 active:scale-[0.97] ${
                    active
                      ? "border-[#e8a849] bg-[#e8a849] text-[#050608]"
                      : "border-white/15 bg-[#0e1118] text-[#a2aab8] hover:border-white/35 hover:text-white"
                  }`}
                >
                  {st.index}
                </button>
              );
            })}
          </div>
        </div>

        {/* Scroll progress hairline on desktop */}
        <div className="mt-4 hidden h-[2px] w-full overflow-hidden rounded-full bg-white/10 lg:block">
          <div
            className="h-full transition-[width,background-color] duration-150"
            style={{
              width: `${Math.max(12, progressPct || (activeStage + 1) * 33)}%`,
              backgroundColor: current.accent,
            }}
          />
        </div>

        <div className="mt-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* LEFT: Editorial Story Copy */}
          <div className="lg:col-span-6">
            <div className="font-telemetry text-xs font-semibold text-[#e8a849]">
              {current.index} / 03 — {current.tag}
            </div>
            <h3 className="font-display mt-4 text-3xl font-semibold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-5xl">
              {current.title}
            </h3>
            <p className="mt-5 text-base leading-relaxed text-[#a2aab8] sm:text-lg">
              {current.desc}
            </p>

            <ul className="mt-7 space-y-3.5">
              {current.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-[#dde1e8] sm:text-base">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0"
                    style={{ color: current.accent }}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onRequestDraft}
                className="btn-amber inline-flex min-h-[48px] items-center gap-2 px-6 py-3 text-sm"
              >
                <span>24 Saatte Ücretsiz Taslak İste</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href="#fiyat-hesapla"
                className="btn-titanium inline-flex min-h-[48px] items-center gap-2 px-5 py-3 text-sm"
              >
                <span>Paket &amp; Fiyat Hesapla</span>
              </a>
            </div>
          </div>

          {/* RIGHT: Live Futuristic Telemetry & Visual Stage */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-white/12 bg-[#0d1017] p-6 shadow-[0_30px_90px_rgba(0,0,0,0.6)] sm:p-9">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <div className="text-xs font-medium text-[#a2aab8]">{current.metricLabel}</div>
                  <div
                    className="font-numeral mt-1 text-4xl font-bold tracking-tight sm:text-5xl"
                    style={{ color: current.accent }}
                  >
                    {current.metricValue}
                  </div>
                </div>
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/12 bg-[#141925]">
                  {activeStage === 0 && <Smartphone className="h-7 w-7 text-[#e8a849]" />}
                  {activeStage === 1 && <Gauge className="h-7 w-7 text-[#38bdf8]" />}
                  {activeStage === 2 && <Layers className="h-7 w-7 text-[#22c55e]" />}
                </div>
              </div>

              {/* Interactive live engineering bars */}
              <div className="mt-6 space-y-5">
                <div>
                  <div className="flex items-center justify-between text-xs font-medium">
                    <span className="text-[#f4f5f7]">Ekiz Digital (Next.js / Statik CDN)</span>
                    <span className="font-telemetry text-[#22c55e]">98 / 100 · 0.6s</span>
                  </div>
                  <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-[#22c55e] transition-[width] duration-500"
                      style={{ width: activeStage === 1 ? "98%" : "94%" }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-medium">
                    <span className="text-[#a2aab8]">Klasik Hazır Tema / Ağır WordPress</span>
                    <span className="font-telemetry text-[#a2aab8]">52 / 100 · 4.2s</span>
                  </div>
                  <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-[52%] rounded-full bg-white/25" />
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5 text-xs text-[#a2aab8]">
                <span className="inline-flex items-center gap-2 text-[#f4f5f7]">
                  <ShieldCheck className="h-4 w-4 text-[#e8a849]" aria-hidden="true" />
                  <span>{current.subMetric}</span>
                </span>
                <span className="font-telemetry text-[#727b8c]">ANTALYA · TR</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
