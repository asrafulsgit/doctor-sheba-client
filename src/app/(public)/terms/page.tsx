import Terms from "@/components/public/terms/Terms";

import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Terms & Conditions",
  description:
    "Review the DoctorSheba terms for accounts, appointments, payments, platform use, and the services available to patients and doctors.",
  path: "/terms",
});

const page = () => {
  return <Terms />;
};

export default page;
