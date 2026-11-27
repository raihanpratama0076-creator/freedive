"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { EASE_OUT } from "@/lib/motion";
import { useEscapeKey } from "@/lib/use-escape-key";

export type LegalDocType = "privacy" | "terms" | null;

interface LegalItem {
  label: string;
  description: string;
}

const PRIVACY_ITEMS: LegalItem[] = [
  {
    label: "YANG KAMI SIMPAN",
    description:
      "Identitas, kontak, level sertifikasi, data kesehatan selam, dan riwayat pesanan.",
  },
  {
    label: "TIDAK DIJUAL",
    description: "Data pribadi Anda tidak kami jual kepada siapa pun.",
  },
  {
    label: "DIBAGIKAN KE BAC",
    description:
      "Hanya yang diperlukan untuk mengatur dan mengamankan kegiatan selam yang Anda ikuti.",
  },
  {
    label: "DATA KESEHATAN",
    description: "Diproses hanya dengan persetujuan eksplisit Anda.",
  },
  {
    label: "HAK ANDA",
    description:
      "Akses, perbaiki, hapus data, atau tarik persetujuan kapan saja. Hubungi everydive.id@gmail.com.",
  },
  {
    label: "KEAMANAN",
    description:
      "Enkripsi dan akses terbatas. Kebocoran data diberitahukan paling lambat 3 × 24 jam.",
  },
];

const TERMS_ITEMS: LegalItem[] = [
  {
    label: "USIA",
    description:
      "Minimal 18 tahun. Di bawah itu, perlu izin tertulis orang tua atau wali.",
  },
  {
    label: "PEMESANAN",
    description:
      "Sah setelah ada konfirmasi tertulis dan pembayaran diterima.",
  },
  {
    label: "KESEHATAN",
    description:
      "Isi formulir kesehatan dengan jujur. Freediving berisiko, termasuk blackout tanpa peringatan.",
  },
  {
    label: "KESELAMATAN",
    description:
      "Selalu bersama buddy dan ikuti arahan instruktur. Anda boleh menolak selam yang terasa tidak aman.",
  },
  {
    label: "PEMBATALAN",
    description:
      "Refund mengikuti jadwal H-14 dan H-7. Batal karena cuaca atau keselamatan: jadwal ulang atau refund.",
  },
  {
    label: "LAUT",
    description:
      "Tidak menyentuh, memberi makan, atau mengambil biota dan karang.",
  },
];

export function LegalDialog({
  type,
  onClose,
}: {
  type: LegalDocType;
  onClose: () => void;
}) {
  useEscapeKey(onClose, !!type);

  const isPrivacy = type === "privacy";
  const title = isPrivacy ? "Kebijakan Privasi" : "Syarat & Ketentuan";
  const subtitle = isPrivacy
    ? "Data Anda dipakai untuk menyelam dengan aman, bukan untuk dijual. Ini ringkasannya."
    : "Sebelum menyelam bersama kami, ada enam hal penting yang perlu Anda setujui.";
  const items = isPrivacy ? PRIVACY_ITEMS : TERMS_ITEMS;
  const ctaLabel = isPrivacy ? "Saya Mengerti" : "Saya Mengerti dan Setuju";

  return (
    <AnimatePresence>
      {type && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-abyss-950/85 backdrop-blur-md"
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            initial={{ opacity: 0, y: 36, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.35, ease: EASE_OUT }}
            className="fixed inset-x-4 top-1/2 z-[90] mx-auto max-h-[90vh] max-w-xl -translate-y-1/2 overflow-hidden rounded-3xl border border-foam-50/12 bg-abyss-950 shadow-[0_24px_80px_-20px_rgba(2,10,18,0.95)]"
            role="dialog"
            aria-modal="true"
            aria-label={title}
          >
            {/* Subtle wave decoration at top */}
            <svg
              aria-hidden="true"
              viewBox="0 0 600 90"
              fill="none"
              className="pointer-events-none absolute inset-x-0 top-0 h-24 w-full opacity-25"
              preserveAspectRatio="none"
            >
              <path
                d="M-20 42 C 90 12, 190 72, 310 42 C 430 12, 520 64, 620 32"
                stroke="#2dd9c7"
                strokeWidth="1"
              />
              <path
                d="M-20 62 C 110 32, 210 86, 330 56 C 450 26, 530 78, 620 48"
                stroke="#4aa3d0"
                strokeWidth="1"
              />
            </svg>

            <div className="relative max-h-[90vh] overflow-y-auto px-6 py-7 sm:px-9 sm:py-9">
              {/* Top bar */}
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold tracking-[0.28em] text-foam-100/65">
                  EVERY DIVE . BAC
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  className="grid h-9 w-9 place-items-center rounded-full border border-foam-50/15 bg-abyss-900/80 text-foam-50 transition-colors hover:border-lagoon-300/50 hover:text-lagoon-300"
                  aria-label={`Tutup ${title}`}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Header */}
              <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-foam-50 sm:text-4xl">
                {title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-foam-100/70">
                {subtitle}
              </p>

              {/* Content rows */}
              <div className="mt-6 divide-y divide-foam-50/10 border-t border-foam-50/10">
                {items.map((item) => (
                  <div
                    key={item.label}
                    className="grid gap-1.5 py-4 sm:grid-cols-[140px_1fr] sm:gap-5"
                  >
                    <span className="text-[11px] font-bold tracking-[0.14em] text-lagoon-300">
                      {item.label}
                    </span>
                    <p className="text-sm leading-relaxed text-foam-50/90">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>

              {isPrivacy && (
                <p className="mt-4 text-xs text-foam-100/55">
                  Sesuai UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi.
                </p>
              )}

              {/* CTA */}
              <button
                type="button"
                onClick={onClose}
                className="mt-7 w-full rounded-full bg-lagoon-400 py-3.5 text-sm font-bold text-abyss-950 transition-all hover:bg-lagoon-300 hover:shadow-[0_0_28px_-6px_rgba(45,217,199,0.55)]"
              >
                {ctaLabel}
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
