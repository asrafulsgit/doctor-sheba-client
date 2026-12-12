import Doctors from "@/components/public/doctors/Doctors";
import { Suspense } from "react";

import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Find Doctors",
  description:
    "Search DoctorSheba's doctor directory by name, specialty, experience, gender, and schedule availability to compare care options in Bangladesh.",
  path: "/doctors",
});

const page = () => {
  return <Suspense fallback={null}><Doctors /></Suspense>;
};

export default page;
