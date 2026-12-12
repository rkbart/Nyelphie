export type Variant = { label: string; price: number };

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: string;
  price: number;
  unit: string;
  art: string;
  short: string;
  description: string;
  details: string[];
  notes: string[];
  tags: string[];
  featured: boolean;
  available: boolean;
  variants: Variant[];
};

export type CartLine = {
  key: string;
  productId: string;
  name: string;
  variant: string;
  unitPrice: number;
  quantity: number;
  art: string;
};

export type OrderStatus = "pending" | "confirmed" | "ready" | "completed" | "cancelled";

export type OrderItem = {
  productId: string;
  name: string;
  variant: string;
  unitPrice: number;
  quantity: number;
};

export type Order = {
  id: string;
  reference: string;
  createdAt: string;
  customer: { name: string; email: string; phone: string };
  fulfilment: "pickup" | "delivery";
  address?: string;
  notes?: string;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  status: OrderStatus;
  payment: "cash-on-pickup" | "gcash";
  pickupDate: string;
  pickupSlot: string;
};

export type Inquiry = {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  createdAt: string;
  status: "new" | "handled";
};

export type Database = {
  products: Product[];
  orders: Order[];
  inquiries: Inquiry[];
};
