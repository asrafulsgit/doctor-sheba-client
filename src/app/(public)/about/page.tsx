import About from "@/components/public/about/About";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "About Us",
  description:
    "Learn how DoctorSheba brings doctor discovery and appointment management together to help people find care and doctors organize their practice in Bangladesh.",
  path: "/about",
});

const page = () => {
  return <About />;
};

export default page;
