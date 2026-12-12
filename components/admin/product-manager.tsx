"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, Check, Close, Plus, Search, Trash } from "@/components/icons";
import { StatusBadge } from "@/components/admin/status-badge";
import { ProductArt } from "@/components/product-art";
import { artOptions, productCategories } from "@/lib/image-options";
import { peso } from "@/lib/format";
import { parseProduct } from "@/lib/product-input";
import type { Product, Variant } from "@/lib/types";

type Notice = { tone: "ok" | "error"; text: string } | null;

export function ProductManager({ initialProducts }: { initialProducts: Product[] }) {
  const router = useRouter();
  const [products, setProducts] = useState(initialProducts);
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState<Product | "new" | null>(null);
  const [deleting, setDeleting] = useState<Product | null>(null);
  const [notice, setNotice] = useState<Notice>(null);

  useEffect(() => {
    setProducts(initialProducts);
  }, [initialProducts]);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 3500);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const filtered = products.filter((product) =>
    [product.name, product.category, product.slug]
      .join(" ")
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );

  async function toggle(id: string, key: "available" | "featured", value: boolean) {
    const previous = products;
    setProducts((current) =>
      current.map((product) => (product.id === id ? { ...product, [key]: value } : product)),
    );
    try {
      const response = await fetch("/api/admin/products", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, [key]: value }),
      });
      if (!response.ok) throw new Error("Update failed");
      setNotice({
        tone: "ok",
        text: key === "available" && !value ? "Hidden from the shop." : "Updated — live on the shop.",
      });
      router.refresh();
    } catch {
      setProducts(previous);
      setNotice({ tone: "error", text: "Could not save that change. Try again." });
    }
  }

  async function remove(product: Product) {
    const previous = products;
    setProducts((current) => current.filter((item) => item.id !== product.id));
    setDeleting(null);
    try {
      const response = await fetch("/api/admin/products", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: product.id }),
      });
      if (!response.ok) throw new Error("Delete failed");
      setNotice({ tone: "ok", text: `${product.name} removed from the catalogue.` });
      router.refresh();
    } catch {
      setProducts(previous);
      setNotice({ tone: "error", text: "Could not delete that product. Try again." });
    }
  }

  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow text-leaf">Catalogue</p>
          <h1 className="display-md mt-2">Products</h1>
          <p className="mt-2 text-sm text-cocoa/65">
            {products.length} products · {products.filter((p) => p.available).length} live on the shop.
            Changes appear immediately.
          </p>
        </div>
        <button type="button" onClick={() => setEditing("new")} className="btn btn-primary self-start">
          <Plus size={16} /> Add product
        </button>
      </div>

      {notice && (
        <p
          role="status"
          className={`mt-6 flex items-center gap-2 rounded-xl border px-4 py-2.5 text-[0.78rem] ${
            notice.tone === "ok"
              ? "border-[#bcd3c1] bg-sage-soft text-pine"
              : "border-red-300 bg-red-50 text-red-800"
          }`}
        >
          {notice.tone === "ok" && <Check size={15} />} {notice.text}
        </p>
      )}

      <div className="relative mt-6">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-cocoa/40" />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search products…"
          className="field max-w-sm pl-9"
          aria-label="Search products"
        />
      </div>

      <div className="mt-4 overflow-x-auto rounded-2xl border border-line bg-paper">
        <table className="w-full min-w-[760px] border-collapse text-left text-[0.8rem]">
          <thead className="border-b border-line bg-cream/60 text-[0.65rem] uppercase tracking-[0.1em] text-cocoa/60">
            <tr>
              <th className="px-4 py-3 font-semibold">Product</th>
              <th className="px-4 py-3 font-semibold">Category</th>
              <th className="px-4 py-3 font-semibold">Price</th>
              <th className="px-4 py-3 font-semibold">Live</th>
              <th className="px-4 py-3 font-semibold">Featured</th>
              <th className="px-4 py-3 text-right font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line/70">
            {filtered.map((product) => (
              <tr key={product.id} className="align-middle">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-sand">
                      <ProductArt art={product.art} name={product.name} className="h-full w-full" />
                    </div>
                    <div>
                      <p className="font-semibold">{product.name}</p>
                      <p className="text-[0.65rem] text-cocoa/45">/shop/{product.slug}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-cocoa/70">{product.category}</td>
                <td className="px-4 py-3 font-semibold">{peso(product.price)}</td>
                <td className="px-4 py-3">
                  <label className="inline-flex cursor-pointer items-center gap-2">
                    <input
                      type="checkbox"
                      checked={product.available}
                      onChange={(event) => toggle(product.id, "available", event.target.checked)}
                      className="h-4 w-4 accent-[#1f4a3c]"
                    />
                    <span className="sr-only">Available: {product.name}</span>
                  </label>
                </td>
                <td className="px-4 py-3">
                  <label className="inline-flex cursor-pointer items-center gap-2">
                    <input
                      type="checkbox"
                      checked={product.featured}
                      onChange={(event) => toggle(product.id, "featured", event.target.checked)}
                      className="h-4 w-4 accent-[#1f4a3c]"
                    />
                    <span className="sr-only">Featured: {product.name}</span>
                  </label>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setEditing(product)}
                      className="text-[0.72rem] font-semibold text-pine underline-offset-2 hover:underline"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleting(product)}
                      className="text-cocoa/40 transition-colors hover:text-red-700"
                      aria-label={`Delete ${product.name}`}
                    >
                      <Trash size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <p className="px-4 py-12 text-center text-sm text-cocoa/55">
            No products match &ldquo;{query}&rdquo;.
          </p>
        )}
      </div>

      <p className="mt-4 text-[0.68rem] text-cocoa/45">
        Deleting removes a product from the shop; existing orders keep their item snapshots.
      </p>

      {editing && (
        <ProductForm
          product={editing === "new" ? undefined : editing}
          takenSlugs={products.map((item) => item.slug)}
          onClose={() => setEditing(null)}
          onSaved={(product, mode) => {
            setEditing(null);
            setProducts((current) =>
              mode === "new"
                ? [product, ...current]
                : current.map((item) => (item.id === product.id ? product : item)),
            );
            setNotice({
              tone: "ok",
              text: mode === "new" ? `${product.name} added to the shop.` : `${product.name} updated.`,
            });
            router.refresh();
          }}
        />
      )}

      {deleting && (
        <div className="fixed inset-0 z-[90] grid place-items-center bg-pine/60 p-4" role="dialog" aria-modal="true" aria-label="Confirm delete">
          <div className="w-full max-w-sm rounded-2xl border border-line bg-paper p-6">
            <h2 className="font-display text-2xl">Remove {deleting.name}?</h2>
            <p className="mt-2 text-sm leading-relaxed text-cocoa/75">
              It will disappear from the shop immediately. Orders already placed keep
              their copy of the item.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button type="button" onClick={() => setDeleting(null)} className="btn btn-outline">
                Keep it
              </button>
              <button type="button" onClick={() => remove(deleting)} className="btn btn-primary">
                Delete product
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

type FormState = {
  name: string;
  slug: string;
  category: string;
  unit: string;
  price: string;
  art: string;
  short: string;
  description: string;
  details: string;
  notes: string;
  tags: string;
  featured: boolean;
  available: boolean;
  variants: Variant[];
};

const blank: FormState = {
  name: "",
  slug: "",
  category: "Dog Food",
  unit: "one size",
  price: "",
  art: "dog-food",
  short: "",
  description: "",
  details: "",
  notes: "",
  tags: "",
  featured: false,
  available: true,
  variants: [{ label: "One size", price: 0 }],
};

function ProductForm({
  product,
  takenSlugs,
  onClose,
  onSaved,
}: {
  product?: Product;
  takenSlugs: string[];
  onClose: () => void;
  onSaved: (product: Product, mode: "new" | "edit") => void;
}) {
  const [form, setForm] = useState<FormState>(
    product
      ? {
          name: product.name,
          slug: product.slug,
          category: product.category,
          unit: product.unit,
          price: String(product.price),
          art: product.art,
          short: product.short,
          description: product.description,
          details: product.details.join(", "),
          notes: product.notes.join(", "),
          tags: product.tags.join(", "),
          featured: product.featured,
          available: product.available,
          variants: product.variants,
        }
      : blank,
  );
  const [slugTouched, setSlugTouched] = useState(Boolean(product));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  function set<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: "" }));
  }

  function setName(value: string) {
    setForm((current) => ({
      ...current,
      name: value,
      slug: slugTouched
        ? current.slug
        : value
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, ""),
    }));
  }

  function updateVariant(index: number, patch: Partial<Variant>) {
    setForm((current) => ({
      ...current,
      variants: current.variants.map((variant, i) => (i === index ? { ...variant, ...patch } : variant)),
    }));
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setErrors({});
    const parsed = parseProduct(
      { ...form, price: Number(form.price) },
      takenSlugs.filter((slug) => slug !== product?.slug),
    );
    if (!parsed.data) {
      setErrors(parsed.fields ?? {});
      setError("Please check the highlighted fields.");
      setBusy(false);
      return;
    }

    try {
      const response = await fetch("/api/admin/products", {
        method: product ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(product ? { id: product.id, ...parsed.data } : parsed.data),
      });
      const data = await response.json();
      if (!response.ok) {
        if (data.fields) setErrors(data.fields);
        throw new Error(data.error || "Could not save that product.");
      }
      onSaved(data.product as Product, product ? "edit" : "new");
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Something went wrong.");
      setBusy(false);
    }
  }

  return (
    <div className="fixed inset-0 z-[90] flex items-start justify-center overflow-y-auto bg-pine/60 p-3 md:p-8" role="dialog" aria-modal="true" aria-label={product ? "Edit product" : "Add product"}>
      <div className="my-4 w-full max-w-3xl rounded-2xl border border-line bg-paper">
        <div className="sticky top-0 z-[1] flex items-center justify-between rounded-t-2xl border-b border-line bg-paper px-5 py-4">
          <div>
            <p className="eyebrow text-leaf">{product ? "Edit product" : "New product"}</p>
            <h2 className="font-display text-2xl">{product ? product.name : "Add to the pantry"}</h2>
          </div>
          <button type="button" onClick={onClose} className="grid h-9 w-9 place-items-center rounded-full border border-line hover:bg-cream" aria-label="Close form">
            <Close size={18} />
          </button>
        </div>

        <form onSubmit={submit} noValidate className="space-y-6 p-5 md:p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="p-name" className="label">Product name</label>
              <input id="p-name" className={`field ${errors.name ? "border-red-600" : ""}`} value={form.name} onChange={(e) => setName(e.target.value)} />
              {errors.name && <p className="mt-1 text-xs text-red-700">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="p-slug" className="label">URL slug</label>
              <input
                id="p-slug"
                className={`field ${errors.slug ? "border-red-600" : ""}`}
                value={form.slug}
                onChange={(e) => {
                  setSlugTouched(true);
                  set("slug", e.target.value.toLowerCase().replace(/\s+/g, "-"));
                }}
              />
              {errors.slug && <p className="mt-1 text-xs text-red-700">{errors.slug}</p>}
            </div>
            <div>
              <label htmlFor="p-category" className="label">Category</label>
              <select id="p-category" className="field" value={form.category} onChange={(e) => set("category", e.target.value)}>
                {productCategories.map((category) => <option key={category}>{category}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="p-price" className="label">Base price (₱)</label>
              <input id="p-price" type="number" min="1" step="1" className={`field ${errors.price ? "border-red-600" : ""}`} value={form.price} onChange={(e) => set("price", e.target.value)} />
              {errors.price && <p className="mt-1 text-xs text-red-700">{errors.price}</p>}
            </div>
            <div>
              <label htmlFor="p-unit" className="label">Unit / pack</label>
              <input id="p-unit" className={`field ${errors.unit ? "border-red-600" : ""}`} placeholder="2 kg bag, one size" value={form.unit} onChange={(e) => set("unit", e.target.value)} />
              {errors.unit && <p className="mt-1 text-xs text-red-700">{errors.unit}</p>}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="p-art" className="label">Illustration</label>
              <div className="flex items-center gap-3">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-sand">
                  <ProductArt art={form.art} name={form.name || "Product"} className="h-full w-full" />
                </div>
                <select id="p-art" className={`field ${errors.art ? "border-red-600" : ""}`} value={form.art} onChange={(e) => set("art", e.target.value)}>
                  {artOptions.map((option) => <option key={option} value={option}>{option.replace(/-/g, " ")}</option>)}
                </select>
              </div>
              <p className="mt-1 text-[0.65rem] text-cocoa/45">
                Demo store uses original illustrations instead of product photography.
              </p>
              {errors.art && <p className="mt-1 text-xs text-red-700">{errors.art}</p>}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="p-short" className="label">Short description (used on cards)</label>
              <textarea id="p-short" rows={2} className={`field resize-none ${errors.short ? "border-red-600" : ""}`} value={form.short} onChange={(e) => set("short", e.target.value)} />
              {errors.short && <p className="mt-1 text-xs text-red-700">{errors.short}</p>}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="p-description" className="label">Full description</label>
              <textarea id="p-description" rows={4} className={`field resize-none ${errors.description ? "border-red-600" : ""}`} value={form.description} onChange={(e) => set("description", e.target.value)} />
              {errors.description && <p className="mt-1 text-xs text-red-700">{errors.description}</p>}
            </div>
            <div>
              <label htmlFor="p-details" className="label">What&rsquo;s inside (comma separated)</label>
              <textarea id="p-details" rows={2} className="field resize-none" value={form.details} onChange={(e) => set("details", e.target.value)} />
            </div>
            <div>
              <label htmlFor="p-notes" className="label">Good to know (comma separated)</label>
              <textarea id="p-notes" rows={2} className="field resize-none" value={form.notes} onChange={(e) => set("notes", e.target.value)} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="p-tags" className="label">Tags / badges (comma separated)</label>
              <input id="p-tags" className="field" placeholder="Bestseller, Grain-free" value={form.tags} onChange={(e) => set("tags", e.target.value)} />
            </div>
          </div>

          <fieldset className="border-t border-line pt-5">
            <legend className="label mb-3">Sizes &amp; prices</legend>
            <div className="space-y-2">
              {form.variants.map((variant, index) => (
                <div key={index} className="flex flex-wrap gap-2">
                  <input
                    aria-label={`Variant ${index + 1} label`}
                    className="field flex-1"
                    placeholder="Label, e.g. 2 kg bag"
                    value={variant.label}
                    onChange={(e) => updateVariant(index, { label: e.target.value })}
                  />
                  <input
                    aria-label={`Variant ${index + 1} price`}
                    className="field w-28"
                    type="number"
                    min="1"
                    placeholder="Price"
                    value={variant.price || ""}
                    onChange={(e) => updateVariant(index, { price: Number(e.target.value) })}
                  />
                  <button
                    type="button"
                    onClick={() => setForm((current) => ({ ...current, variants: current.variants.filter((_, i) => i !== index) }))}
                    className="grid w-10 place-items-center rounded-lg border border-line text-cocoa/50 hover:text-red-700"
                    aria-label={`Remove variant ${index + 1}`}
                    disabled={form.variants.length <= 1}
                  >
                    <Trash size={14} />
                  </button>
                </div>
              ))}
            </div>
            {form.variants.length < 4 && (
              <button
                type="button"
                onClick={() => setForm((current) => ({ ...current, variants: [...current.variants, { label: "", price: 0 }] }))}
                className="mt-2 flex items-center gap-1.5 text-[0.72rem] font-semibold text-leaf hover:text-pine"
              >
                <Plus size={13} /> Add another size
              </button>
            )}
            {errors.variants && <p className="mt-1 text-xs text-red-700">{errors.variants}</p>}
          </fieldset>

          <div className="flex flex-wrap gap-6 border-t border-line pt-5 text-sm">
            <label className="flex items-center gap-2">
              <input type="checkbox" className="h-4 w-4 accent-[#1f4a3c]" checked={form.available} onChange={(e) => set("available", e.target.checked)} />
              Available on the shop
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" className="h-4 w-4 accent-[#1f4a3c]" checked={form.featured} onChange={(e) => set("featured", e.target.checked)} />
              Featured on the homepage
            </label>
            <span className="ml-auto flex items-center gap-2">
              <StatusBadge status={form.available ? "confirmed" : "cancelled"} />
              <span className="text-[0.68rem] text-cocoa/50">{form.available ? "Live" : "Hidden"}</span>
            </span>
          </div>

          {error && <p role="alert" className="rounded-xl border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-800">{error}</p>}

          <div className="flex flex-wrap justify-end gap-3 border-t border-line pt-5">
            <button type="button" onClick={onClose} className="btn btn-outline">Cancel</button>
            <button type="submit" disabled={busy} className="btn btn-primary">
              {busy ? "Saving…" : product ? "Save changes" : "Create product"} <ArrowRight size={15} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
