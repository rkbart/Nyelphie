import { ImageResponse } from "next/og";
import { findProduct } from "@/lib/db";
import { peso } from "@/lib/format";

export const alt = "Nyelphie Pet Supplies product";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Share card for product links: name, category and starting price on the brand green.
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = findProduct(slug);
  const name = product?.name ?? "Nyelphie Pet Supplies";
  const from = product ? Math.min(...product.variants.map((variant) => variant.price)) : null;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#1f4a3c",
          color: "#f5f3ea",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30, color: "#93b29a" }}>
          <div style={{ width: 22, height: 22, borderRadius: 11, background: "#f2c14e" }} />
          Nyelphie Pet Supplies, Quezon City
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {product && <div style={{ fontSize: 34, color: "#f2c14e" }}>{product.category}</div>}
          <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1, letterSpacing: -3, maxWidth: 980 }}>{name}</div>
        </div>
        <div style={{ display: "flex", fontSize: 36, color: "rgba(245,243,234,0.8)" }}>
          {from !== null ? `From ${peso(from)}` : "Good food, better walks."}
        </div>
      </div>
    ),
    size,
  );
}
