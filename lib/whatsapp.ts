import { CONTACT } from "@/data/site";
import { formatIDR, rentDays, formatDateLabel } from "@/lib/format";
import type { CartItem } from "@/lib/cart-store";
import type { Course } from "@/data/courses";

/**
 * Membersihkan nomor HP / WhatsApp ke format angka murni (e.g. 6281200008888)
 */
export function getCleanWhatsAppNumber(rawNumber: string = CONTACT.whatsapp): string {
  const digitsOnly = rawNumber.replace(/\D/g, "");
  if (digitsOnly.startsWith("0")) {
    return "62" + digitsOnly.slice(1);
  }
  return digitsOnly;
}

/**
 * Menghasilkan link WhatsApp untuk pemesanan peralatan di keranjang (Beli / Sewa).
 */
export function buildCartWhatsAppUrl(
  items: CartItem[],
  subtotal: number,
  customerName?: string
): string {
  const phone = getCleanWhatsAppNumber();

  let message = `Halo EVERY DIVE · BAC, saya ingin memesan peralatan freediving:\n\n`;

  if (customerName?.trim()) {
    message += `*Nama:* ${customerName.trim()}\n\n`;
  }

  message += `*DAFTAR PESANAN:*\n`;

  items.forEach((item, index) => {
    const isRent = item.mode === "rent";
    const modeLabel = isRent ? "SEWA" : "BELI";
    message += `\n${index + 1}. *${item.name}* [${modeLabel}]\n`;
    message += `   • Jumlah: ${item.quantity}x\n`;
    message += `   • Harga: ${formatIDR(item.unitPrice)}${isRent ? "/hari" : ""}\n`;

    if (isRent && item.startDate && item.endDate) {
      const days = rentDays(item.startDate, item.endDate) ?? 1;
      message += `   • Periode: ${formatDateLabel(item.startDate)} s/d ${formatDateLabel(item.endDate)} (${days} hari)\n`;
      message += `   • Subtotal: ${formatIDR(item.unitPrice * item.quantity * days)}\n`;
    } else {
      message += `   • Subtotal: ${formatIDR(item.unitPrice * item.quantity)}\n`;
    }
  });

  message += `\n*TOTAL KESELURUHAN:* ${formatIDR(subtotal)}\n\n`;
  message += `Mohon konfirmasi ketersediaan stok & panduan pembayarannya. Terima kasih!`;

  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

/**
 * Menghasilkan link WhatsApp untuk pendaftaran kursus freediving.
 */
export function buildCourseBookingWhatsAppUrl(params: {
  course: Course;
  name: string;
  email: string;
  date: string;
}): string {
  const { course, name, email, date } = params;
  const phone = getCleanWhatsAppNumber();

  let message = `Halo EVERY DIVE · BAC, saya ingin mendaftar kursus freediving:\n\n`;
  message += `*KURSUS:* ${course.name}\n`;
  message += `*Level / Sertifikasi:* ${course.certification}\n`;
  message += `*Durasi:* ${course.duration}\n`;
  message += `*Investasi Kursus:* ${formatIDR(course.price)}\n\n`;

  message += `*DATA PENDAFTAR:*\n`;
  message += `• Nama: ${name}\n`;
  message += `• Email: ${email}\n`;
  message += `• Rencana Tanggal Mulai: ${formatDateLabel(date) || date}\n\n`;

  message += `Mohon info ketersediaan slot instruktur dan langkah selanjutnya. Terima kasih!`;

  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

