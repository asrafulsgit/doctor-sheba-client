import PatientDetails from "@/components/admin/patients/PatientDetails";

 
import { createPageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return createPageMetadata({
    title: "Admin Patient Record",
    description:
      "View an individual patient record in the protected DoctorSheba administration workspace.",
    path: `/admin/patients/${encodeURIComponent(id)}`,
    noindex: true,
  });
}

const page = () => {
  return (
    <>
      <PatientDetails />
    </>
  );
};

export default page;
