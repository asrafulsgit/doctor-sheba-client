import Register from "@/components/auth/Register";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Create an Account",
  description:
    "Create a DoctorSheba patient account to discover doctors, book appointments, and access your personal healthcare workspace.",
  path: "/auth/register",
  noindex: true,
});

const page = () => {
  return <Register />;
};

export default page;
