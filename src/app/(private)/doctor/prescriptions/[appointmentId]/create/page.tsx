import CreatePrescription from "@/components/doctor/prescriptions/CreatePrescription";

import { createPageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ appointmentId: string }>;
}) {
  const { appointmentId } = await params;

  return createPageMetadata({
    title: "Create Prescription",
    description:
      "Write a prescription for a patient appointment in the protected DoctorSheba doctor workspace.",
    path: `/doctor/prescriptions/${encodeURIComponent(appointmentId)}/create`,
    noindex: true,
  });
}

const page = () => {
  return (
    <>
      <CreatePrescription />
    </>
  );
};

export default page;
