import Specialties from "@/components/public/specialties/Specialties";

import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Medical Specialties",
  description:
    "Explore medical specialties on DoctorSheba, learn about areas of care, and continue to the doctor directory to compare relevant practitioners.",
  path: "/specialties",
});

const page = () => {
  return <Specialties />;
};

export default page;
