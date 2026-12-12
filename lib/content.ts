import raw from "@/data/content.json";
import faqs from "@/data/faqs.json";
import products from "@/data/products.json";
import testimonials from "@/data/testimonials.json";

export type Business = typeof raw.business;
export type Promo = (typeof raw.promos)[number];
export type GalleryItem = (typeof raw.gallery)[number];
export type Service = (typeof raw.services)[number];
export type Testimonial = (typeof testimonials)[number];
export type Faq = (typeof faqs)[number];

export const content = raw;
export const business = raw.business;
export const promos = raw.promos;
export const gallery = raw.gallery;
export const values = raw.values;
export const timeline = raw.timeline;
export const team = raw.team;
export const services = raw.services;
export { faqs, products, testimonials };
