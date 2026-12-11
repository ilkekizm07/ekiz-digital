"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ShieldCheck, X } from "lucide-react";
import { AGENCY_CONFIG } from "@/data/agency";

export function KvkkModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[1200] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="6698 KVKK Aydınlatma Metni"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="max-h-[84vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/15 bg-[#0d1017] p-6 sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2 text-base font-semibold text-white">
                <ShieldCheck className="h-5 w-5 text-[#e8a849]" aria-hidden="true" />
                <span>6698 Sayılı KVKK Aydınlatma Metni</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Kapat"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 text-[#a2aab8] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#a2aab8]">
              <p>
                <strong className="text-white">Veri Sorumlusu:</strong> Ekiz Digital (Antalya, Türkiye · İletişim:{" "}
                {AGENCY_CONFIG.email} · {AGENCY_CONFIG.phoneDisplay}).
              </p>
              <p>
                <strong className="text-white">İşlenen Veriler ve Amaç:</strong> Sitemizdeki teklif ve ücretsiz ön taslak formları aracılığıyla paylaştığınız işletme adı, telefon numarası ve proje notu bilgileri yalnızca size özel fiyat teklifi ve 24 saatlik ücretsiz ön taslak hazırlamak, iletişim talebinizi yanıtlamak amacıyla işlenir.
              </p>
              <p>
                <strong className="text-white">Aktarım ve Saklama:</strong> Kişisel verileriniz üçüncü taraf reklam ağlarına satılmaz. Yalnızca talep iletimi için güvenli HTTPS iletişim kanalları üzerinden işlenir ve talebiniz üzerine derhal silinir.
              </p>
              <p>
                <strong className="text-white">KVKK Madde 11 Haklarınız:</strong> Verilerinizin işlenip işlenmediğini öğrenme, düzeltilmesini veya silinmesini talep etme haklarınız için {AGENCY_CONFIG.email} adresine her zaman başvurabilirsiniz.
              </p>
            </div>

            <div className="mt-6 flex justify-end border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="btn-amber min-h-[42px] px-5 py-2 text-xs"
              >
                Anladım
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function CookieConsentBar({ onOpenKvkk }: { onOpenKvkk: () => void }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      try {
        const saved = window.localStorage.getItem("ekiz_digital_cookie_v2");
        if (!saved) setVisible(true);
      } catch {
        setVisible(true);
      }
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  const decide = (choice: "accepted" | "rejected") => {
    try {
      window.localStorage.setItem("ekiz_digital_cookie_v2", choice);
    } catch {
      // ignore storage failure
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed inset-x-4 bottom-20 z-[1050] mx-auto max-w-2xl rounded-2xl border border-white/15 bg-[#0d1017]/95 p-4 shadow-2xl backdrop-blur-md md:bottom-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <p className="text-xs leading-relaxed text-[#a2aab8]">
          Sitemiz yalnızca temel site işlevselliği için zorunlu çerezleri kullanır; reklam amaçlı 3. taraf takip çerezi yüklemez.{" "}
          <button
            type="button"
            onClick={onOpenKvkk}
            className="font-semibold text-[#e8a849] underline underline-offset-2"
          >
            KVKK Metni
          </button>
        </p>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => decide("rejected")}
            className="btn-titanium min-h-[38px] px-3.5 py-1.5 text-xs"
          >
            Reddet
          </button>
          <button
            type="button"
            onClick={() => decide("accepted")}
            className="btn-amber min-h-[38px] px-3.5 py-1.5 text-xs"
          >
            Kabul Et
          </button>
        </div>
      </div>
    </div>
  );
}
