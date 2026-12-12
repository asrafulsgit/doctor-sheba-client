import PatientDetails from "@/components/doctor/patientDetails/PatientDetails";

import { createPageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return createPageMetadata({
    title: "Doctor Patient Record",
    description:
      "Review an individual patient record and associated health information in the protected DoctorSheba doctor workspace.",
    path: `/doctor/patients/${encodeURIComponent(id)}`,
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
