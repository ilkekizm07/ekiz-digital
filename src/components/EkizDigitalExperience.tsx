"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowUpRight,
  Box,
  Instagram,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import {
  AGENCY_CONFIG,
  assetUrl,
  type PortfolioProject,
} from "@/data/agency";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { FullPage3DBackground } from "@/components/FullPage3DBackground";
import {
  ArchitecturalCursor,
  ArchitecturalMarquee,
  CINEMA_EASE,
  StudioCurtainIntro,
} from "@/components/CinemaPrimitives";
import {
  HeroMonolith3D,
  type SculptureMaterialMode,
} from "@/components/HeroMonolith3D";
import { LiveTransformationLab } from "@/components/LiveTransformationLab";
import { LiveBrandPreviewStudio } from "@/components/LiveBrandPreviewStudio";
import { MagneticPortfolioShowcase } from "@/components/MagneticPortfolioShowcase";
import { SectorMatrixSection } from "@/components/SectorMatrixSection";
import { PricingAndQuoteBuilder } from "@/components/PricingAndQuoteBuilder";
import { ReelsAndFaqSection } from "@/components/ReelsAndFaqSection";
import { CookieConsentBar, KvkkModal } from "@/components/KvkkConsentAndModal";

const NAV_ITEMS = [
  { href: "#vizyon", label: "Canlı Fark" },
  { href: "#calismalar", label: "Projeler" },
  { href: "#sektorler", label: "Sektörler" },
  { href: "#paketler", label: "Paketler" },
  { href: "#fiyat-hesapla", label: "Fiyat Hesapla" },
  { href: "#sss", label: "SSS" },
];

const MATERIAL_MODES: Array<{ id: SculptureMaterialMode; label: string }> = [
  { id: "chrome", label: "Obsidyen Krom" },
  { id: "amber", label: "Sıvı Altın" },
  { id: "wireframe", label: "Hologram Kafes" },
];

export function EkizDigitalExperience() {
  const [sculptureMode, setSculptureMode] = useState<SculptureMaterialMode>("chrome");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [kvkkOpen, setKvkkOpen] = useState(false);

  const [selectedPkgId, setSelectedPkgId] = useState<"vitrin" | "pro" | "vip">("pro");
  const [selectedSectorId, setSelectedSectorId] = useState<string>("turizm");
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [businessName, setBusinessName] = useState<string>("");

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  const scrollToQuote = () => {
    const el = document.getElementById("fiyat-hesapla");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleSelectPortfolioPreset = (project: PortfolioProject) => {
    if (project.presetSector) setSelectedSectorId(project.presetSector);
    if (project.presetPackage) setSelectedPkgId(project.presetPackage);
    if (project.presetAddons) setSelectedAddons(project.presetAddons);
    scrollToQuote();
  };

  const handleSelectSector = (sectorId: string, pkgId: "vitrin" | "pro" | "vip") => {
    setSelectedSectorId(sectorId);
    setSelectedPkgId(pkgId);
    scrollToQuote();
  };

  const handleApplyLiveBrand = (
    brand: string,
    sectorId: string,
    pkgId: "vitrin" | "pro" | "vip"
  ) => {
    setBusinessName(brand);
    setSelectedSectorId(sectorId);
    setSelectedPkgId(pkgId);
    scrollToQuote();
  };

  return (
    <SmoothScrollProvider>
      {/* Full-page 60fps 3D WebGL Spatial Universe (Desktop + Mobile) */}
      <FullPage3DBackground />
      <StudioCurtainIntro />
      <ArchitecturalCursor />

      {/* Top hairline kinetic scroll progress */}
      <motion.div
        style={{ scaleX: smoothProgress, transformOrigin: "0% 50%" }}
        className="fixed inset-x-0 top-0 z-[1100] h-[2px] bg-[#e8a849]"
        aria-hidden="true"
      />

      {/* Architectural Glass Header */}
      <header className="sticky top-0 z-[1000] border-b border-white/10 bg-[#050608]/88 backdrop-blur-md">
        <div className="mx-auto flex h-[74px] max-w-[1320px] items-center justify-between gap-3 px-4 sm:px-8">
          <a href="#" className="flex min-w-0 items-center gap-3">
            <Image
              src={assetUrl("/assets/images/ekiz-logo.svg")}
              alt="Ekiz Digital Logo"
              width={36}
              height={36}
              className="h-9 w-9 shrink-0 rounded-xl border border-white/15 bg-[#0d1017] p-1"
            />
            <div className="min-w-0">
              <div className="font-display truncate text-base font-bold tracking-tight text-white">
                {AGENCY_CONFIG.brandName}
              </div>
              <div className="truncate text-[11px] text-[#a2aab8]">Antalya 3D Web Stüdyosu</div>
            </div>
          </a>

          <nav aria-label="Ana Menü" className="hidden items-center gap-6 lg:flex">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-[#a2aab8] transition-colors duration-150 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={AGENCY_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="hidden h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#0d1017] text-[#a2aab8] transition-colors hover:border-[#e8a849] hover:text-white sm:inline-flex"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={scrollToQuote}
              className="btn-amber inline-flex min-h-[40px] items-center gap-1.5 px-3.5 py-2 text-xs sm:px-4 sm:text-sm"
            >
              <span>Ücretsiz Taslak</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Menüyü aç"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#0d1017] text-white lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
              className="overflow-hidden border-t border-white/10 bg-[#0b0d12] lg:hidden"
            >
              <div className="flex flex-col gap-1 px-5 py-4">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-xl px-3 py-3 text-sm font-medium text-[#d8dce4] hover:bg-white/5 hover:text-white"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="relative z-10 pb-20 md:pb-0">
        {/* ACT 1: FUTURISTIC 60FPS 3D WEBGL HERO */}
        <section className="relative overflow-hidden pt-10 pb-16 lg:min-h-[calc(100vh-74px)] lg:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(640px circle at 76% 40%, rgba(232,168,73,0.14), transparent 65%), radial-gradient(500px circle at 18% 72%, rgba(148,163,184,0.08), transparent 70%)",
            }}
          />

          <div className="relative mx-auto grid max-w-[1320px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, ease: CINEMA_EASE }}
              className="lg:col-span-6"
            >
              <p className="text-sm font-medium text-[#e8a849]">
                Antalya &amp; Tüm Türkiye · Yeni Nesil 3D Web Stüdyosu
              </p>

              <h1 className="font-display mt-4 text-4xl font-bold leading-[1.05] tracking-tight text-[#f4f5f7] sm:text-5xl lg:text-6xl">
                Geleceğin Web Deneyimini Bugün Tasarlıyoruz.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#a2aab8] sm:text-lg">
                İşletmenize özel 3D etkileşimli, 60fps akıcı animasyonlu ve aylık 0 ₺ sunucu kiralı internet siteleri. Görmeden ödeme yok — önce 24 saatte ücretsiz taslağınızı görün.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={scrollToQuote}
                  className="btn-amber inline-flex min-h-[50px] items-center gap-2 px-6 py-3 text-sm"
                >
                  <span>24 Saatte Ücretsiz Taslak İste</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href="#calismalar"
                  className="btn-titanium inline-flex min-h-[50px] items-center gap-2 px-6 py-3 text-sm"
                >
                  <span>Canlı Projeleri İncele</span>
                </a>
              </div>

              <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
                <div>
                  <div className="font-numeral text-xl font-bold text-white sm:text-2xl">
                    2 – 5 Gün
                  </div>
                  <div className="mt-1 text-xs text-[#a2aab8]">Anahtar teslim</div>
                </div>
                <div>
                  <div className="font-numeral text-xl font-bold text-[#e8a849] sm:text-2xl">
                    0 ₺ / Ay
                  </div>
                  <div className="mt-1 text-xs text-[#a2aab8]">Sunucu kirası yok</div>
                </div>
                <div>
                  <div className="font-numeral text-xl font-bold text-white sm:text-2xl">
                    95+ Hız
                  </div>
                  <div className="mt-1 text-xs text-[#a2aab8]">60fps &amp; SEO</div>
                </div>
              </div>
            </motion.div>

            {/* Interactive 3D Polyhedron Showcase */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, delay: 0.08, ease: CINEMA_EASE }}
              className="lg:col-span-6"
            >
              <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#0a0c11]/85 shadow-[0_32px_90px_rgba(0,0,0,0.65)]">
                <div className="h-[340px] w-full sm:h-[440px] lg:h-[500px]">
                  <HeroMonolith3D mode={sculptureMode} />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#0d1017]/95 px-4 py-3.5 sm:px-5">
                  <span className="inline-flex items-center gap-2 text-xs font-medium text-[#a2aab8]">
                    <Box className="h-4 w-4 text-[#e8a849]" aria-hidden="true" />
                    <span>Canlı 3D WebGL · Dokun &amp; Değiştir</span>
                  </span>

                  <div className="flex items-center gap-1.5" role="group" aria-label="3D Materyal Seçici">
                    {MATERIAL_MODES.map((m) => {
                      const active = sculptureMode === m.id;
                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setSculptureMode(m.id)}
                          className={`min-h-[34px] rounded-lg px-2.5 py-1 text-xs font-semibold transition-[background-color,color,border-color,transform] duration-150 active:scale-[0.97] ${
                            active
                              ? "bg-[#e8a849] text-[#050608]"
                              : "border border-white/12 bg-[#141822] text-[#a2aab8] hover:text-white"
                          }`}
                        >
                          {m.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* INFINITE KINETIC ARCHITECTURAL RIBBON */}
        <ArchitecturalMarquee />

        {/* ACT 2: INTERACTIVE BEFORE/AFTER LIVE 3D TRANSFORMATION LAB */}
        <LiveTransformationLab onRequestDraft={scrollToQuote} />

        {/* ACT 3: VIP INNOVATION — LIVE 3D BRAND PREVIEW STUDIO */}
        <LiveBrandPreviewStudio onApplyBrand={handleApplyLiveBrand} />

        {/* ACT 4: ASYMMETRIC ARCHITECTURAL PORTFOLIO EXHIBITION */}
        <MagneticPortfolioShowcase onSelectPreset={handleSelectPortfolioPreset} />

        {/* ACT 5: INTERACTIVE 6-SECTOR ARCHITECTURE MATRIX */}
        <SectorMatrixSection onSelectSector={handleSelectSector} />

        {/* ACT 6: TRANSPARENT 2026 PACKAGES & LIVE QUOTE BUILDER */}
        <PricingAndQuoteBuilder
          selectedPkgId={selectedPkgId}
          setSelectedPkgId={setSelectedPkgId}
          selectedSectorId={selectedSectorId}
          setSelectedSectorId={setSelectedSectorId}
          selectedAddons={selectedAddons}
          setSelectedAddons={setSelectedAddons}
          businessName={businessName}
          setBusinessName={setBusinessName}
          onOpenKvkk={() => setKvkkOpen(true)}
        />

        {/* ACT 7: 35-SECOND REELS STUDIO & FAQ */}
        <ReelsAndFaqSection />
      </main>

      {/* Architectural Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-[#050608]/95 py-14">
        <div className="mx-auto grid max-w-[1320px] gap-10 px-5 sm:px-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <Image
                src={assetUrl("/assets/images/ekiz-logo.svg")}
                alt="Ekiz Digital"
                width={36}
                height={36}
                className="h-9 w-9 rounded-xl border border-white/15 bg-[#0d1017] p-1"
              />
              <div>
                <div className="font-display text-lg font-bold text-white">
                  {AGENCY_CONFIG.brandName}
                </div>
                <div className="text-xs text-[#a2aab8]">{AGENCY_CONFIG.tagline}</div>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#a2aab8]">
              Antalya ve tüm Türkiye&apos;deki işletmeler için 60fps akıcı, 3D etkileşimli, aylık sunucu kirası olmayan modern web siteleri ve dijital satış sistemleri.
            </p>
          </div>

          <div className="space-y-2.5 text-sm md:col-span-4">
            <div className="font-display font-semibold text-white">Doğrudan İletişim</div>
            <a
              href={`tel:${AGENCY_CONFIG.phoneHref}`}
              className="flex items-center gap-2 text-[#a2aab8] hover:text-white"
            >
              <Phone className="h-4 w-4 text-[#e8a849]" aria-hidden="true" />
              <span className="font-numeral">{AGENCY_CONFIG.phoneDisplay}</span>
            </a>
            <a
              href={`mailto:${AGENCY_CONFIG.email}`}
              className="flex items-center gap-2 text-[#a2aab8] hover:text-white"
            >
              <Mail className="h-4 w-4 text-[#e8a849]" aria-hidden="true" />
              <span>{AGENCY_CONFIG.email}</span>
            </a>
            <a
              href={AGENCY_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-[#a2aab8] hover:text-white"
            >
              <Instagram className="h-4 w-4 text-[#e8a849]" aria-hidden="true" />
              <span>{AGENCY_CONFIG.instagramHandle}</span>
            </a>
            <div className="flex items-center gap-2 text-[#a2aab8]">
              <MapPin className="h-4 w-4 text-[#e8a849]" aria-hidden="true" />
              <span>{AGENCY_CONFIG.location}</span>
            </div>
          </div>

          <div className="space-y-2.5 text-sm md:col-span-3">
            <div className="font-display font-semibold text-white">Yasal &amp; Gizlilik</div>
            <button
              type="button"
              onClick={() => setKvkkOpen(true)}
              className="block text-start text-[#a2aab8] underline underline-offset-4 hover:text-[#e8a849]"
            >
              6698 KVKK Aydınlatma Metni
            </button>
            <p className="pt-2 text-xs text-[#727b8c]">
              © {new Date().getFullYear()} {AGENCY_CONFIG.brandName}. Tüm hakları saklıdır.
            </p>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Quick Action Bar */}
      <div className="fixed inset-x-0 bottom-0 z-[1040] grid grid-cols-2 gap-2 border-t border-white/12 bg-[#050608]/95 p-3 backdrop-blur-md md:hidden">
        <a
          href={`https://wa.me/${AGENCY_CONFIG.whatsappNumber}?text=${encodeURIComponent("Merhaba Ekiz Digital, ücretsiz web sitesi taslağı hakkında bilgi almak istiyorum.")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-titanium inline-flex min-h-[44px] items-center justify-center gap-1.5 text-xs"
        >
          <MessageCircle className="h-4 w-4 text-[#22c55e]" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
        <button
          type="button"
          onClick={scrollToQuote}
          className="btn-amber inline-flex min-h-[44px] items-center justify-center gap-1.5 text-xs"
        >
          <span>Fiyat Hesapla</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <KvkkModal open={kvkkOpen} onClose={() => setKvkkOpen(false)} />
      <CookieConsentBar onOpenKvkk={() => setKvkkOpen(true)} />
    </SmoothScrollProvider>
  );
}
