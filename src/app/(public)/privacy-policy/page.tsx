import Privacy from "@/components/public/privacy/Privacy";

import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Privacy Policy",
  description:
    "Read how DoctorSheba explains the information collected through the platform, how it is used, and the choices available to patients and doctors.",
  path: "/privacy-policy",
});

const page = () => {
  return <Privacy />;
};

export default page;
