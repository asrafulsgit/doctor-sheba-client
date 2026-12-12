import AdminPayments from "@/components/admin/payments/Payments";
import { Suspense } from "react";

import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Admin Payments",
  description:
    "Review payment records and administrative payment queues in the protected DoctorSheba workspace.",
  path: "/admin/payments",
  noindex: true,
});

const page = () => {
  return <Suspense fallback={null}>
      <AdminPayments />
    </Suspense>;
};

export default page;
