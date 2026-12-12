import UpdatePrescription from "@/components/doctor/prescriptions/UpdatePrescription";

import { createPageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ appointmentId: string; prescriptionId: string }>;
}) {
  const { appointmentId, prescriptionId } = await params;

  return createPageMetadata({
    title: "Update Prescription",
    description:
      "Review and update a patient prescription in the protected DoctorSheba doctor workspace.",
    path: `/doctor/prescriptions/${encodeURIComponent(appointmentId)}/update/${encodeURIComponent(prescriptionId)}`,
    noindex: true,
  });
}

const page = () => {
  return (
    <>
      <UpdatePrescription />
    </>
  );
};

export default page;
