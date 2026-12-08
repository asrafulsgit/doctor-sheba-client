import AdminSpecialties from "@/components/admin/specialties/Specialties";
import { Suspense } from "react";

const page = () => {
  return (
    <Suspense fallback={null}>
      <AdminSpecialties />
    </Suspense>
  );
};

export default page;
