import productsSeed from "@/data/products.json";
import type { Database, Inquiry, Order, Product } from "./types";

type Cache = { db: Database | null };
const globalForDb = globalThis as unknown as { __nyelphieDb?: Cache };
const cache: Cache = (globalForDb.__nyelphieDb ??= { db: null });

const daysAgo = (days: number) => {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date.toISOString();
};

function seed(): Database {
  const products = productsSeed as Product[];
  const order = (
    reference: string,
    days: number,
    customer: Order["customer"],
    items: Order["items"],
    status: Order["status"],
    fulfilment: Order["fulfilment"],
  ): Order => {
    const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
    const deliveryFee = fulfilment === "delivery" && subtotal < 1500 ? 99 : 0;
    return {
      id: crypto.randomUUID(),
      reference,
      createdAt: daysAgo(days),
      customer,
      fulfilment,
      address: fulfilment === "delivery" ? "12 K-1st Street, Kamias, Quezon City" : undefined,
      items,
      subtotal,
      deliveryFee,
      total: subtotal + deliveryFee,
      status,
      payment: "cash-on-pickup",
      pickupDate: new Date(Date.now() + 86400000).toISOString().slice(0, 10),
      pickupSlot: "2:00 PM",
    };
  };

  const inquiries: Inquiry[] = [
    {
      id: crypto.randomUUID(),
      name: "Trina Salazar",
      email: "trina.salazar@example.com",
      phone: "09175550112",
      subject: "Grooming appointment",
      message:
        "Hi! I'd like to book a groom for Miso, a 6 kg shih tzu who is nervous about dryers. Are there slots this Saturday afternoon?",
      createdAt: daysAgo(1),
      status: "new",
    },
    {
      id: crypto.randomUUID(),
      name: "Daniel Ong",
      email: "daniel.ong@example.com",
      phone: "09175550143",
      subject: "Food advice",
      message:
        "My 9-year-old lab has been leaving food in the bowl. Can I bring him in for a nutrition consult before buying another bag?",
      createdAt: daysAgo(3),
      status: "handled",
    },
  ];

  return {
    products,
    orders: [
      order(
        "NYL-DEMO24A",
        1,
        { name: "Camille Reyes", email: "camille.reyes@example.com", phone: "09175550101" },
        [
          { productId: "p-chicken-dog-food", name: "Farmhouse Chicken Adult Dog Food", variant: "2 kg bag", unitPrice: 1250, quantity: 1 },
          { productId: "p-liver-treats", name: "Freeze-Dried Beef Liver Treats", variant: "70 g pouch", unitPrice: 320, quantity: 2 },
        ],
        "pending",
        "delivery",
      ),
      order(
        "NYL-DEMO23B",
        4,
        { name: "Jio Mendoza", email: "jio.mendoza@example.com", phone: "09175550155" },
        [
          { productId: "p-salmon-cat-food", name: "Salmon Pâté Cat Food", variant: "12-pack", unitPrice: 1020, quantity: 2 },
        ],
        "completed",
        "pickup",
      ),
      order(
        "NYL-DEMO22C",
        6,
        { name: "Andrea Lim", email: "andrea.lim@example.com", phone: "09175550176" },
        [
          { productId: "p-donut-bed", name: "Cloud Donut Bed", variant: "Medium (60 cm)", unitPrice: 2450, quantity: 1 },
          { productId: "p-slow-bowl", name: "Slow-Feed Ceramic Bowl", variant: "Sage green", unitPrice: 590, quantity: 1 },
        ],
        "ready",
        "pickup",
      ),
    ],
    inquiries,
  };
}

/**
 * Serverless-friendly store: seeded in memory on first read and reset when the
 * process restarts. No filesystem writes, so it deploys to Vercel as-is.
 */
export function getDb(): Database {
  cache.db ??= seed();
  return cache.db;
}

export function updateDb<T>(mutate: (db: Database) => T): T {
  return mutate(getDb());
}

export const listProducts = (): Product[] => getDb().products;
export const findProduct = (slug: string) =>
  getDb().products.find((p) => p.slug === slug);
export const listOrders = (): Order[] =>
  [...getDb().orders].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
export const findOrder = (reference: string) =>
  getDb().orders.find((order) => order.reference === reference);
export const listInquiries = (): Inquiry[] =>
  [...getDb().inquiries].sort((a, b) => b.createdAt.localeCompare(a.createdAt));

let counter = 0;
export function makeReference(prefix = "NYL") {
  counter = (counter + 1) % 1296;
  return `${prefix}-${Date.now().toString(36).slice(-5).toUpperCase()}${counter
    .toString(36)
    .toUpperCase()
    .padStart(2, "0")}`;
}
