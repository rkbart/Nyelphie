import { OrdersTable } from "@/components/admin/orders-table";
import { listOrders } from "@/lib/db";

export const dynamic = "force-dynamic";

export default function AdminOrdersPage() {
  return <OrdersTable initialOrders={listOrders()} />;
}
