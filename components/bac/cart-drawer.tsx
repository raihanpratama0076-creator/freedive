"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  CalendarDays,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
  CheckCircle2,
  TriangleAlert,
  Waves,
} from "lucide-react";
import {
  cartSubtotal,
  lineTotal,
  rentItemIncomplete,
  useCartStore,
  type CartItem,
} from "@/lib/cart-store";
import { formatIDR, rentDays, todayISO, formatDateLabel } from "@/lib/format";
import { toast } from "sonner";
import { useEscapeKey } from "@/lib/use-escape-key";
import { buildCartWhatsAppUrl } from "@/lib/whatsapp";
import { MessageCircle } from "lucide-react";

function RentDatePicker({ item }: { item: CartItem }) {
  const updateRentDates = useCartStore((s) => s.updateRentDates);
  const days = rentDays(item.startDate, item.endDate);
  const invalid =
    item.startDate &&
    item.endDate &&
    new Date(item.endDate) < new Date(item.startDate);

  return (
    <div className="mt-3 rounded-xl border border-ocean-400/25 bg-abyss-800/60 p-3">
      <div className="mb-2 flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-ocean-300">
        <CalendarDays className="h-3.5 w-3.5" />
        PERIODE SEWA
      </div>
      <div className="grid grid-cols-2 gap-2">
        <label className="block">
          <span className="mb-1 block text-[10px] font-semibold uppercase tracking-wider text-foam-100/60">
            Mulai
          </span>
          <input
            type="date"
            value={item.startDate ?? ""}
            min={todayISO()}
            onChange={(e) =>
              updateRentDates(item.id, e.target.value, item.endDate ?? "")
            }
            className="w-full rounded-lg border border-foam-50/15 bg-abyss-900/80 px-2.5 py-1.5 text-xs text-foam-50 [color-scheme:dark] focus:border-lagoon-400/60 focus:outline-none"
            aria-label={`Tanggal mulai sewa untuk ${item.name}`}
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-[10px] font-semibold uppercase tracking-wider text-foam-100/60">
            Kembali
          </span>
          <input
            type="date"
            value={item.endDate ?? ""}
            min={item.startDate ?? todayISO()}
            onChange={(e) =>
              updateRentDates(item.id, item.startDate ?? "", e.target.value)
            }
            className="w-full rounded-lg border border-foam-50/15 bg-abyss-900/80 px-2.5 py-1.5 text-xs text-foam-50 [color-scheme:dark] focus:border-lagoon-400/60 focus:outline-none"
            aria-label={`Tanggal pengembalian sewa untuk ${item.name}`}
          />
        </label>
      </div>
      <div className="mt-2 flex items-center justify-between text-[11px]">
        {invalid ? (
          <span className="flex items-center gap-1 font-semibold text-reef-400">
            <TriangleAlert className="h-3.5 w-3.5" /> Tanggal kembali sebelum tanggal mulai
          </span>
        ) : days ? (
          <span className="text-foam-100/70">
            {days} hari × {formatIDR(item.unitPrice)}/hari
          </span>
        ) : (
          <span className="text-foam-100/50">Pilih tanggal untuk konfirmasi harga</span>
        )}
        {days && !invalid && (
          <span className="font-bold text-lagoon-300">
            {formatIDR(days * item.unitPrice * item.quantity)}
          </span>
        )}
      </div>
    </div>
  );
}

function CartLine({ item }: { item: CartItem }) {
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: 30, transition: { duration: 0.25 } }}
      className="relative overflow-hidden rounded-2xl border border-foam-50/10 bg-abyss-850/80 p-3"
    >
      <div className="flex gap-3">
        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-abyss-800">
          <Image
            src={item.image}
            alt={item.name}
            fill
            sizes="80px"
            className="object-cover"
          />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-foam-50">{item.name}</p>
              <p className="mt-0.5 text-[11px] text-foam-100/55">{item.category}</p>
            </div>
            <button
              onClick={() => {
                removeItem(item.id);
                toast(`${item.name} dihapus dari keranjang`);
              }}
              className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-foam-100/50 transition-colors hover:bg-reef-500/15 hover:text-reef-400"
              aria-label={`Hapus ${item.name} dari keranjang`}
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="mt-1.5 flex items-center justify-between">
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-bold tracking-wider ${
                item.mode === "rent"
                  ? "bg-ocean-400/20 text-ocean-300"
                  : "bg-lagoon-400/20 text-lagoon-300"
              }`}
            >
              {item.mode === "rent"
                ? `SEWA · ${formatIDR(item.unitPrice)}/hari`
                : "BELI"}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                className="grid h-7 w-7 place-items-center rounded-full border border-foam-50/15 text-foam-100/80 transition-colors hover:border-lagoon-300/50 hover:text-lagoon-300"
                aria-label={`Kurangi jumlah ${item.name}`}
              >
                <Minus className="h-3 w-3" />
              </button>
              <span className="w-5 text-center text-sm font-bold tabular-nums">
                {item.quantity}
              </span>
              <button
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                className="grid h-7 w-7 place-items-center rounded-full border border-foam-50/15 text-foam-100/80 transition-colors hover:border-lagoon-300/50 hover:text-lagoon-300"
                aria-label={`Tambah jumlah ${item.name}`}
              >
                <Plus className="h-3 w-3" />
              </button>
            </div>
          </div>
        </div>
      </div>
      {item.mode === "rent" && <RentDatePicker item={item} />}
      {item.mode === "buy" && (
        <p className="mt-2 text-right text-sm font-bold text-lagoon-300">
          {formatIDR(lineTotal(item))}
        </p>
      )}
    </motion.li>
  );
}

export function CartDrawer() {
  const { items, isOpen, setOpen, clear } = useCartStore();
  const [customerName, setCustomerName] = useState("");
  const [checkoutState, setCheckoutState] = useState<
    "idle" | "processing" | "done"
  >("idle");
  useEscapeKey(() => setOpen(false), isOpen);

  const incompleteRent = items.filter(rentItemIncomplete);
  const invalidRent = items.some(
    (i) =>
      i.startDate &&
      i.endDate &&
      new Date(i.endDate) < new Date(i.startDate)
  );
  const subtotal = cartSubtotal(items);

  const handleCheckout = () => {
    if (incompleteRent.length > 0 || invalidRent) {
      toast.error("Harap atur tanggal sewa yang valid terlebih dahulu", {
        description: "Setiap peralatan sewa memerlukan tanggal mulai dan pengembalian.",
      });
      return;
    }
    setCheckoutState("processing");

    setTimeout(() => {
      const waUrl = buildCartWhatsAppUrl(items, subtotal, customerName);
      window.open(waUrl, "_blank", "noopener,noreferrer");
      setCheckoutState("done");
      toast.success("Membuka WhatsApp untuk mengirim rincian pesanan!");
    }, 600);
  };

  const resetAfterDone = () => {
    clear();
    setCheckoutState("idle");
    setOpen(false);
    toast.success("Ringkasan pemesanan tersimpan secara lokal - sampai jumpa di dive shop!");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[80] bg-abyss-950/70 backdrop-blur-sm"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 33 }}
            className="fixed inset-y-0 right-0 z-[90] flex w-full max-w-md flex-col border-l border-foam-50/10 bg-abyss-900/95 backdrop-blur-2xl"
            role="dialog"
            aria-modal="true"
            aria-label="Keranjang belanja"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-foam-50/10 px-6 py-5">
              <div className="flex items-center gap-2.5">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-lagoon-400/15 text-lagoon-300">
                  <ShoppingBag className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="font-display text-lg font-bold tracking-wide text-foam-50">
                    Keranjangmu
                  </h2>
                  <p className="text-[11px] text-foam-100/55">
                    {items.length === 0
                      ? "Belum ada item"
                      : `${items.length} item siap`}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="grid h-10 w-10 place-items-center rounded-full text-foam-100 transition-colors hover:bg-foam-50/10"
                aria-label="Tutup keranjang"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            {checkoutState === "done" ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  className="grid h-20 w-20 place-items-center rounded-full bg-emerald-500/20 text-emerald-400"
                >
                  <MessageCircle className="h-10 w-10" strokeWidth={1.8} />
                </motion.div>
                <h3 className="font-display text-2xl font-bold text-foam-50">
                  Pesanan Dikirim ke WhatsApp!
                </h3>
                <p className="text-sm leading-relaxed text-foam-100/70">
                  Rincian pesanan beserta detail harga, jumlah, dan periode sewa telah disiapkan di chat WhatsApp. Tim EVERY DIVE · BAC akan segera merespons konfirmasi ketersediaan & pembayaran Anda.
                </p>
                <div className="flex flex-col gap-2 w-full mt-2">
                  <a
                    href={buildCartWhatsAppUrl(items, subtotal, customerName)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-emerald-400"
                  >
                    <MessageCircle className="h-4 w-4" /> Buka WhatsApp Lagi
                  </a>
                  <button
                    onClick={resetAfterDone}
                    className="rounded-full border border-foam-50/20 px-6 py-2.5 text-xs font-semibold text-foam-100/80 transition-colors hover:bg-foam-50/10"
                  >
                    Selesai & Bersihkan Keranjang
                  </button>
                </div>
              </div>
            ) : items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
                <div className="grid h-20 w-20 place-items-center rounded-full border border-dashed border-foam-50/20 text-foam-100/40">
                  <Waves className="h-9 w-9" strokeWidth={1.4} />
                </div>
                <h3 className="font-display text-xl font-bold text-foam-50">
                  Keranjangmu kosong
                </h3>
                <p className="text-sm leading-relaxed text-foam-100/60">
                  Jelajahi katalog peralatan - masker, fins, paket lengkap dan
                  lainnya siap menemanimu di petualangan berikutnya.
                </p>
                <a
                  href="#gear"
                  onClick={() => setOpen(false)}
                  className="rounded-full bg-lagoon-400 px-6 py-3 text-sm font-bold text-abyss-950 transition-colors hover:bg-lagoon-300"
                >
                  Lihat peralatan
                </a>
              </div>
            ) : (
              <>
                <ul className="flex-1 space-y-3 overflow-y-auto px-5 py-5">
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <CartLine key={item.id} item={item} />
                    ))}
                  </AnimatePresence>
                </ul>

                {/* Footer */}
                <div className="border-t border-foam-50/10 px-6 py-5">
                  {(incompleteRent.length > 0 || invalidRent) && (
                    <p className="mb-3 flex items-start gap-2 rounded-xl border border-reef-500/30 bg-reef-500/10 px-3 py-2.5 text-[12px] font-semibold text-reef-300">
                      <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" />
                      {invalidRent
                        ? "Tanggal pengembalian sewa sebelum tanggal mulai."
                        : "Atur tanggal sewa untuk setiap item SEWA untuk melanjutkan."}
                    </p>
                  )}
                  <div className="mb-1 flex items-center justify-between text-sm">
                    <span className="text-foam-100/70">Subtotal</span>
                    <span className="font-bold text-foam-50 tabular-nums">
                      {formatIDR(subtotal)}
                    </span>
                  </div>
                  <p className="mb-4 text-[11px] leading-relaxed text-foam-100/50">
                    Sewa dihitung per hari × durasi yang dipilih. Tanpa biaya
                    tersembunyi - deposit dan pengiriman, jika ada, selalu
                    ditampilkan di sini terlebih dahulu.
                  </p>
                  <div className="mb-3">
                    <label className="block text-[11px] font-semibold text-foam-100/70 mb-1">
                      Nama Pemesan (Opsional)
                    </label>
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Masukkan nama kamu..."
                      className="w-full rounded-xl border border-foam-50/15 bg-abyss-950/70 px-3.5 py-2 text-xs text-foam-50 placeholder:text-foam-100/35 focus:border-lagoon-400 focus:outline-none"
                    />
                  </div>

                  <button
                    onClick={handleCheckout}
                    disabled={checkoutState === "processing"}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-emerald-500 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:bg-emerald-400 hover:shadow-[0_0_30px_-8px_rgba(16,185,129,0.6)] disabled:opacity-70"
                  >
                    {checkoutState === "processing" ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                        Menyiapkan WhatsApp…
                      </>
                    ) : (
                      <>
                        <MessageCircle className="h-4 w-4" />
                        Pesan Sekarang via WhatsApp
                      </>
                    )}
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
