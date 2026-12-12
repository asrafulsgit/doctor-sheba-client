import Contact from "@/components/public/contact/Contact";

import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Contact Us",
  description:
    "Contact DoctorSheba for platform support and general service information. Use the enquiry form for account or service questions, not medical advice.",
  path: "/contact",
});

const page = () => {
  return <Contact />;
};

export default page;
