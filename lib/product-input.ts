import type { Product, Variant } from "@/lib/types";
import { clean, isSlug, money } from "@/lib/validation";
import { artOptions, productCategories } from "@/lib/image-options";

export type ProductInput = Omit<Product, "id">;

export function parseProduct(
  body: Record<string, unknown>,
  takenSlugs: string[],
): { data?: ProductInput; fields?: Record<string, string> } {
  const fields: Record<string, string> = {};
  const name = clean(body.name, 90);
  const slug = clean(body.slug, 90).toLowerCase();
  const category = clean(body.category, 30);
  const unit = clean(body.unit, 30);
  const art = clean(body.art, 40);
  const short = clean(body.short, 180);
  const description = clean(body.description, 2000);
  const price = money(body.price);

  if (name.length < 2) fields.name = "Name must be at least 2 characters.";
  if (!isSlug(slug)) fields.slug = "Use lowercase letters, numbers and hyphens only.";
  if (takenSlugs.includes(slug)) fields.slug = "That URL slug is already used.";
  if (!productCategories.includes(category as (typeof productCategories)[number]))
    fields.category = "Choose a category.";
  if (unit.length < 2) fields.unit = "Add a unit, e.g. 2 kg bag or one size.";
  if (!artOptions.includes(art as (typeof artOptions)[number]))
    fields.art = "Choose a product illustration.";
  if (short.length < 10) fields.short = "Add a short one-line description.";
  if (description.length < 30) fields.description = "Description is too short.";
  if (!(price > 0)) fields.price = "Price must be greater than zero.";

  const list = (value: unknown) =>
    Array.isArray(value)
      ? value.map((item) => clean(item, 60)).filter(Boolean).slice(0, 20)
      : clean(value, 500)
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean)
          .slice(0, 20);

  const details = list(body.details);
  const notes = list(body.notes);
  const tags = list(body.tags);

  const rawVariants = Array.isArray(body.variants) ? body.variants : [];
  const variants: Variant[] = [];
  for (const raw of rawVariants.slice(0, 4) as Record<string, unknown>[]) {
    const label = clean(raw.label, 60);
    const variantPrice = money(raw.price);
    if (label.length < 2) continue;
    if (!(variantPrice > 0)) continue;
    variants.push({ label, price: variantPrice });
  }
  if (variants.length === 0) {
    fields.variants = "Add at least one size or pack with a valid price.";
  }

  if (Object.keys(fields).length > 0) return { fields };

  return {
    data: {
      slug,
      name,
      category,
      price,
      unit,
      art,
      short,
      description,
      details,
      notes,
      tags,
      featured: Boolean(body.featured),
      available: body.available === undefined ? true : Boolean(body.available),
      variants,
    },
  };
}
