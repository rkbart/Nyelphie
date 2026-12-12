import { ProductManager } from "@/components/admin/product-manager";
import { listProducts } from "@/lib/db";

export const dynamic = "force-dynamic";

export default function AdminProductsPage() {
  return <ProductManager initialProducts={listProducts()} />;
}
