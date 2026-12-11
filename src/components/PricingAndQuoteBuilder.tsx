"use client";

import React, { useMemo, useState } from "react";
import { ArrowUpRight, Check, MessageCircle, Send, ShieldCheck } from "lucide-react";
import {
  AGENCY_CONFIG,
  PACKAGES,
  SECTOR_SOLUTIONS,
  WIZARD_ADDONS,
  formatTry,
} from "@/data/agency";

export function PricingAndQuoteBuilder({
  selectedPkgId,
  setSelectedPkgId,
  selectedSectorId,
  setSelectedSectorId,
  selectedAddons,
  setSelectedAddons,
  businessName,
  setBusinessName,
  onOpenKvkk,
}: {
  selectedPkgId: "vitrin" | "pro" | "vip";
  setSelectedPkgId: (id: "vitrin" | "pro" | "vip") => void;
  selectedSectorId: string;
  setSelectedSectorId: (id: string) => void;
  selectedAddons: string[];
  setSelectedAddons: React.Dispatch<React.SetStateAction<string[]>>;
  businessName: string;
  setBusinessName: (name: string) => void;
  onOpenKvkk: () => void;
}) {
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [kvkkAccepted, setKvkkAccepted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const activePkg = PACKAGES.find((p) => p.id === selectedPkgId) || PACKAGES[1];
  const activeSector =
    SECTOR_SOLUTIONS.find((s) => s.id === selectedSectorId) || SECTOR_SOLUTIONS[0];

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const totals = useMemo(() => {
    let oneTime = activePkg.price;
    let monthly = 0;
    const chosenAddonNames: string[] = [];

    for (const addon of WIZARD_ADDONS) {
      if (selectedAddons.includes(addon.id)) {
        chosenAddonNames.push(addon.name);
        if (addon.monthly) monthly += addon.price;
        else oneTime += addon.price;
      }
    }

    const deposit = Math.round(oneTime * AGENCY_CONFIG.depositRatio);
    return { oneTime, monthly, deposit, chosenAddonNames };
  }, [activePkg.price, selectedAddons]);

  const whatsappUrl = useMemo(() => {
    const lines = [
      "Merhaba Ekiz Digital, ücretsiz ön taslak ve teklif talep ediyorum:",
      `• İşletme: ${businessName.trim() || "Belirtilmedi"}`,
      `• Sektör: ${activeSector.label}`,
      `• Paket: ${activePkg.name} (${formatTry(activePkg.price)})`,
      `• Ek Modüller: ${totals.chosenAddonNames.length ? totals.chosenAddonNames.join(", ") : "Yok"}`,
      `• Tahmini Toplam: ${formatTry(totals.oneTime)} (Başlangıç %50: ${formatTry(totals.deposit)})`,
      totals.monthly > 0 ? `• Opsiyonel Aylık Bakım: ${formatTry(totals.monthly)}/ay` : "",
      note.trim() ? `• Not: ${note.trim()}` : "",
    ].filter(Boolean);
    return `https://wa.me/${AGENCY_CONFIG.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
  }, [activePkg, activeSector.label, businessName, note, totals]);

  const handleDirectSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg(null);

    if (!businessName.trim() || phone.trim().length < 7) {
      setStatusMsg({
        type: "err",
        text: "Lütfen işletme adınızı ve geçerli bir telefon numarası girin.",
      });
      return;
    }
    if (!kvkkAccepted) {
      setStatusMsg({
        type: "err",
        text: "Talebinizi iletmeden önce 6698 KVKK aydınlatma onayını işaretlemeniz gerekir.",
      });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(AGENCY_CONFIG.formEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: `Ekiz Digital Yeni Teklif Talebi — ${businessName.trim()}`,
          isletme: businessName.trim(),
          telefon: phone.trim(),
          sektor: activeSector.label,
          paket: `${activePkg.name} (${formatTry(activePkg.price)})`,
          ek_moduller: totals.chosenAddonNames.join(", ") || "Yok",
          toplam_tutar: formatTry(totals.oneTime),
          aylik_bakim: totals.monthly > 0 ? `${formatTry(totals.monthly)}/ay` : "Yok",
          not: note.trim() || "-",
        }),
      });
      if (!res.ok) throw new Error("Form iletilemedi");
      setStatusMsg({
        type: "ok",
        text: "Talebiniz ulaştı! 24 saat içinde işletmenize özel ücretsiz ön taslağınızı telefonunuza iletiyoruz.",
      });
      setBusinessName("");
      setPhone("");
      setNote("");
    } catch {
      setStatusMsg({
        type: "err",
        text: "Doğrudan gönderimde bağlantı hatası oluştu. Hemen aşağıdaki WhatsApp butonuyla tek tıkla gönderebilirsiniz.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="paketler" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#e8a849]">Şeffaf 2026 lansman fiyatları</p>
          <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#f4f5f7] sm:text-5xl">
            Tek seferlik ödeme, 0 ₺ aylık kira
          </h2>
          <p className="mt-3 text-base text-[#a2aab8]">
            Görmeden ödeme yok. Önce 24 saatte ücretsiz ön taslağınızı görün, onay verirseniz %50 ile başlayalım.
          </p>
        </div>

        {/* 3 Transparent Packages */}
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {PACKAGES.map((pkg) => {
            const isSelected = pkg.id === selectedPkgId;
            return (
              <div
                key={pkg.id}
                className={`flex flex-col justify-between rounded-3xl border p-7 transition-[border-color,transform] duration-200 ${
                  pkg.featured || isSelected
                    ? "border-[#e8a849]/65 bg-[#0f131c] shadow-[0_24px_70px_rgba(0,0,0,0.5)]"
                    : "border-white/12 bg-[#0b0d12]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#e8a849]">{pkg.tag}</span>
                    <span className="font-telemetry text-xs text-[#a2aab8]">{pkg.delivery}</span>
                  </div>

                  <h3 className="font-display mt-3 text-2xl font-semibold text-white">{pkg.name}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#a2aab8]">{pkg.summary}</p>

                  <div className="mt-6 flex items-baseline gap-3 border-y border-white/10 py-5">
                    <span className="font-numeral text-4xl font-bold text-white">
                      {formatTry(pkg.price)}
                    </span>
                    <span className="font-numeral text-sm text-[#727b8c] line-through">
                      {formatTry(pkg.oldPrice)}
                    </span>
                  </div>

                  <p className="mt-4 text-xs text-[#a2aab8]">
                    <strong className="text-[#f4f5f7]">İdeal:</strong> {pkg.idealFor}
                  </p>

                  <ul className="mt-5 space-y-3">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-[#d8dce4]">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#e8a849]" aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#fiyat-hesapla"
                  onClick={() => setSelectedPkgId(pkg.id)}
                  className={`mt-7 inline-flex min-h-[48px] w-full items-center justify-center gap-2 px-5 py-3 text-sm ${
                    pkg.featured || isSelected ? "btn-amber" : "btn-titanium"
                  }`}
                >
                  <span>{isSelected ? "Hesaplayıcıda Seçili" : "Bu Paketi Seç"}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            );
          })}
        </div>

        {/* Interactive Quote Builder */}
        <div
          id="fiyat-hesapla"
          className="mt-16 grid gap-8 rounded-3xl border border-white/12 bg-[#0b0d12] p-6 sm:p-10 lg:grid-cols-12"
        >
          <div className="space-y-6 lg:col-span-7">
            <div>
              <p className="text-sm font-medium text-[#e8a849]">İnteraktif teklif sihirbazı</p>
              <h3 className="font-display mt-1 text-2xl font-semibold text-white sm:text-3xl">
                Kendi sitenizin fiyatını saniyeler içinde hesaplayın
              </h3>
            </div>

            {/* Step 1: Package & Sector */}
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm">
                <span className="font-medium text-[#d8dce4]">Temel Paket</span>
                <select
                  value={selectedPkgId}
                  onChange={(e) => setSelectedPkgId(e.target.value as "vitrin" | "pro" | "vip")}
                  className="mt-2 min-h-[46px] w-full rounded-xl border border-white/15 bg-[#131720] px-3.5 text-sm text-white"
                >
                  {PACKAGES.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({formatTry(p.price)})
                    </option>
                  ))}
                </select>
              </label>

              <label className="block text-sm">
                <span className="font-medium text-[#d8dce4]">Sektörünüz</span>
                <select
                  value={selectedSectorId}
                  onChange={(e) => setSelectedSectorId(e.target.value)}
                  className="mt-2 min-h-[46px] w-full rounded-xl border border-white/15 bg-[#131720] px-3.5 text-sm text-white"
                >
                  {SECTOR_SOLUTIONS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {/* Step 2: Optional Add-ons */}
            <div>
              <p className="text-sm font-medium text-[#d8dce4]">İsteğe bağlı ek modüller</p>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {WIZARD_ADDONS.map((addon) => {
                  const active = selectedAddons.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      className={`flex flex-col justify-between rounded-2xl border p-4 text-start transition-[border-color,background-color,transform] duration-150 active:scale-[0.98] ${
                        active
                          ? "border-[#e8a849] bg-[#e8a849]/10"
                          : "border-white/12 bg-[#11151e] hover:border-white/25"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-sm font-semibold text-white">{addon.name}</span>
                        <span className="font-numeral shrink-0 text-xs font-bold text-[#e8a849]">
                          +{formatTry(addon.price)}
                          {addon.monthly ? "/ay" : ""}
                        </span>
                      </div>
                      <span className="mt-1.5 text-xs text-[#a2aab8]">{addon.desc}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Live Total + Dual Channel Submit */}
          <form
            onSubmit={handleDirectSubmit}
            className="flex flex-col justify-between border-t border-white/10 pt-6 lg:col-span-5 lg:border-s lg:border-t-0 lg:ps-8 lg:pt-0"
          >
            <div>
              <div className="flex items-baseline justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-xs text-[#a2aab8]">Tek Seferlik Toplam</p>
                  <div className="font-numeral mt-1 text-4xl font-bold text-[#e8a849]">
                    {formatTry(totals.oneTime)}
                  </div>
                </div>
                <div className="text-end">
                  <p className="text-xs text-[#a2aab8]">Onay Sonrası %50</p>
                  <div className="font-numeral mt-1 text-lg font-semibold text-white">
                    {formatTry(totals.deposit)}
                  </div>
                </div>
              </div>

              {totals.monthly > 0 && (
                <p className="mt-3 text-xs text-[#22c55e]">
                  Opsiyonel aylık bakım eklendi: {formatTry(totals.monthly)} / ay
                </p>
              )}

              <div className="mt-5 space-y-3.5">
                <label className="block text-xs font-medium text-[#d8dce4]">
                  İşletme veya Marka Adı *
                  <input
                    type="text"
                    required
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="Örn: Lara Artisan Cafe"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/15 bg-[#131720] px-3.5 text-sm text-white placeholder:text-[#727b8c]"
                  />
                </label>

                <label className="block text-xs font-medium text-[#d8dce4]">
                  Telefon / WhatsApp *
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="05XX XXX XX XX"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/15 bg-[#131720] px-3.5 text-sm text-white placeholder:text-[#727b8c]"
                  />
                </label>

                <label className="block text-xs font-medium text-[#d8dce4]">
                  Kısa Not (İsteğe Bağlı)
                  <input
                    type="text"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Instagram adresiniz veya istediğiniz özellikler"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/15 bg-[#131720] px-3.5 text-sm text-white placeholder:text-[#727b8c]"
                  />
                </label>

                <label className="flex cursor-pointer items-start gap-2.5 pt-1 text-xs text-[#a2aab8]">
                  <input
                    type="checkbox"
                    checked={kvkkAccepted}
                    onChange={(e) => setKvkkAccepted(e.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-[#e8a849]"
                  />
                  <span>
                    <button
                      type="button"
                      onClick={onOpenKvkk}
                      className="font-semibold text-[#e8a849] underline underline-offset-2"
                    >
                      6698 KVKK Aydınlatma Metni
                    </button>{" "}
                    kapsamında iletişim bilgilerimin teklif ve ücretsiz ön taslak paylaşımı amacıyla işlenmesini kabul ediyorum.
                  </span>
                </label>
              </div>

              {statusMsg && (
                <div
                  className={`mt-4 rounded-xl border px-3.5 py-2.5 text-xs font-medium ${
                    statusMsg.type === "ok"
                      ? "border-emerald-500/40 bg-emerald-500/12 text-emerald-200"
                      : "border-red-500/40 bg-red-500/12 text-red-200"
                  }`}
                >
                  {statusMsg.text}
                </div>
              )}
            </div>

            <div className="mt-6 space-y-2.5">
              <button
                type="submit"
                disabled={submitting}
                className="btn-amber inline-flex min-h-[48px] w-full items-center justify-center gap-2 px-5 py-3 text-sm disabled:opacity-60"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>{submitting ? "Gönderiliyor..." : "Ücretsiz Taslak Talebi Gönder"}</span>
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-titanium inline-flex min-h-[46px] w-full items-center justify-center gap-2 px-5 py-2.5 text-sm"
              >
                <MessageCircle className="h-4 w-4 text-[#22c55e]" aria-hidden="true" />
                <span>Bu Özeti WhatsApp&apos;tan Gönder</span>
              </a>

              <p className="flex items-center justify-center gap-1.5 pt-1 text-xs text-[#727b8c]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#e8a849]" aria-hidden="true" />
                <span>Görmeden ödeme yok · 24 saatte ücretsiz taslak</span>
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
