"use client";

import { useState } from "react";
import Image from "next/image";
import { Instagram, MessageCircle, Youtube } from "lucide-react";
import { CONTACT } from "@/data/site";
import { getCleanWhatsAppNumber } from "@/lib/whatsapp";
import { LegalDialog, type LegalDocType } from "@/components/bac/legal-dialog";

function TikTokIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.74a4.85 4.85 0 0 1-1.01-.05z" />
    </svg>
  );
}

const FOOTER_NAV = [
  { label: "Belajar", href: "#learn" },
  { label: "Gear", href: "#gear" },
  { label: "Safety", href: "#safety" },
  { label: "BAC", href: "#community" },
  { label: "Event", href: "#events" },
  { label: "FAQ", href: "#faq" },
];

export function Footer() {
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);
  const waHref = `https://wa.me/${getCleanWhatsAppNumber(CONTACT.whatsapp)}`;

  return (
    <footer className="relative border-t border-foam-50/10 bg-abyss-950 text-foam-50">
      <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
        {/* Top row */}
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          {/* Left: Logos + Tagline */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="relative h-12 w-12 overflow-hidden rounded-full border border-foam-50/20 bg-white">
                <Image
                  src="/images/photos/BAC.jpeg"
                  alt="Bandung Apnea Community"
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </span>
              <span className="text-xs font-bold text-reef-400">x</span>
              <span className="relative h-12 w-12 overflow-hidden rounded-full border border-foam-50/20 bg-white">
                <Image
                  src="/images/photos/f_1.png"
                  alt="Every Dive.id"
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </span>
            </div>
            <p className="mt-3 text-xs text-foam-100/65">Dive into the blue.</p>
          </div>

          {/* Center: Navigation links */}
          <nav
            aria-label="Navigasi footer"
            className="grid grid-cols-4 gap-x-8 gap-y-3 text-sm text-foam-100/80"
          >
            {FOOTER_NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-lagoon-300"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right: Socials with icons + WhatsApp */}
          <div className="flex flex-col gap-3 text-sm text-foam-100/80">
            <div className="flex flex-wrap items-center gap-5">
              <a
                href="https://instagram.com/everydive.id"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex items-center gap-2 transition-colors hover:text-lagoon-300"
              >
                <Instagram className="h-4 w-4" />
                <span>Instagram</span>
              </a>
              <a
                href="https://tiktok.com/@everydive.id"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="inline-flex items-center gap-2 transition-colors hover:text-lagoon-300"
              >
                <TikTokIcon className="h-4 w-4" />
                <span>TikTok</span>
              </a>
              <a
                href="https://youtube.com/@BandungApneaCommunity"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="inline-flex items-center gap-2 transition-colors hover:text-lagoon-300"
              >
                <Youtube className="h-4 w-4" />
                <span>YouTube</span>
              </a>
            </div>
            <div>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-lagoon-300"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Disclaimer & Bottom bar */}
        <div className="mt-10 border-t border-foam-50/10 pt-6">
          <p className="text-xs leading-relaxed text-foam-100/55">
            Disclaimer: freedive adalah aktivitas berisiko. Website ini bersifat
            edukasi dan bukan pengganti pelatihan. Belajarlah langsung dengan
            instruktur dan jangan pernah freedive sendirian.
          </p>

          <div className="mt-5 flex flex-col items-start justify-between gap-3 text-xs text-foam-100/55 sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} Bandung Apnea Community x Every Dive.id</p>
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => setLegalDoc("privacy")}
                className="transition-colors hover:text-lagoon-300"
              >
                Kebijakan Privasi
              </button>
              <button
                type="button"
                onClick={() => setLegalDoc("terms")}
                className="transition-colors hover:text-lagoon-300"
              >
                Syarat & Ketentuan
              </button>
            </div>
          </div>
        </div>
      </div>

      <LegalDialog type={legalDoc} onClose={() => setLegalDoc(null)} />
    </footer>
  );
}
