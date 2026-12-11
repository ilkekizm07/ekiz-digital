"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Play } from "lucide-react";
import { assetUrl, FAQS } from "@/data/agency";

export function ReelsAndFaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="sss" className="relative border-t border-white/10 bg-[#07090e] py-20 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* LEFT: 35-Second Reels Studio Showcase */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#e8a849]">35 saniyede Ekiz Digital</p>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Süreci tek videoda izleyin
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#a2aab8]">
              Teknik karmaşa olmadan, 2–5 gün içinde işletmenizi nasıl modern bir dijital vitrine dönüştürdüğümüzü görün.
            </p>

            <div className="mt-6 overflow-hidden rounded-3xl border border-white/12 bg-[#0d1017]">
              <video
                controls
                playsInline
                preload="metadata"
                poster={assetUrl("/assets/images/reels-poster.jpg")}
                className="aspect-[9/14] max-h-[520px] w-full bg-black object-cover"
              >
                <source src={assetUrl("/assets/video/ekiz-digital-tanitim-reels.mp4")} type="video/mp4" />
                Tarayıcınız video oynatmayı desteklemiyor.
              </video>
              <div className="flex items-center justify-between border-t border-white/10 px-4 py-3 text-xs text-[#a2aab8]">
                <span className="inline-flex items-center gap-1.5 font-medium text-white">
                  <Play className="h-3.5 w-3.5 text-[#e8a849]" aria-hidden="true" />
                  <span>Ekiz Digital Tanıtım (0:35)</span>
                </span>
                <span className="font-telemetry">HD · 9:16</span>
              </div>
            </div>
          </div>

          {/* RIGHT: Crisp Accordion FAQ */}
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#e8a849]">Sık sorulan sorular</p>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Aklınızdaki her soruya net yanıt
            </h2>

            <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
              {FAQS.map((item, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <div key={item.q} className="py-4">
                    <button
                      type="button"
                      onClick={() => setOpenIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex min-h-[44px] w-full items-center justify-between gap-4 text-start text-base font-semibold text-[#f4f5f7] transition-colors hover:text-[#e8a849]"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#e8a849] transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pt-3 text-sm leading-relaxed text-[#a2aab8]">{item.a}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
