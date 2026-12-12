import { InquiryManager } from "@/components/admin/inquiry-manager";
import { listInquiries } from "@/lib/db";

export const dynamic = "force-dynamic";

export default function AdminInquiriesPage() {
  return <InquiryManager initialInquiries={listInquiries()} />;
}
