export type EventLevel = "Beginner" | "Advanced" | "All Levels";
export type EventCategory =
  | "Discovery"
  | "Exploration"
  | "Training"
  | "Conservation";

export interface DiveEvent {
  id: string;
  name: string;
  image: string;
  imageAlt: string;
  /** Tanggal ISO jadwal (contoh). */
  date: string;
  endDate?: string;
  location: string;
  level: EventLevel;
  category: EventCategory;
  duration: string;
  /** Harga dalam IDR; null = acara gratis. */
  price: number | null;
  spotsLeft: number;
  spotsTotal: number;
  description: string;
  highlights: string[];
}

/** Belum ada acara terjadwal saat ini. */
export const EVENTS: DiveEvent[] = [];

export const EVENT_CATEGORIES: EventCategory[] = [
  "Discovery",
  "Exploration",
  "Training",
  "Conservation",
];
