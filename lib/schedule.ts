import { business } from "./content";

const minutes = (time: string) => {
  const match = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i.exec(time.trim());
  if (!match) return 0;
  const hour = (Number(match[1]) % 12) + (match[3].toUpperCase() === "PM" ? 12 : 0);
  return hour * 60 + Number(match[2]);
};

/** Slots that fit inside the shop's closing time for the chosen day. */
export function pickupSlotsForDate(date: string) {
  const day = new Date(date + "T00:00:00").getDay();
  if (Number.isNaN(day)) return [...business.pickupSlots];
  const close = day === 0 ? "5:00 PM" : "7:00 PM";
  return business.pickupSlots.filter((slot) => minutes(slot) < minutes(close));
}
