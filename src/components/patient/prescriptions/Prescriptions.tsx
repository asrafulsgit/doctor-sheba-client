"use client";
import DashboardHeader from "@/components/shared/DashboardHeader";
import PrescriptionGrid from "./PrescriptionGrid";

const PatientPrescriptions = () => {
  return (
    <>
      <DashboardHeader
        title="Prescriptions"
        description="Digital prescriptions from your consultations."
      />

      <PrescriptionGrid />
    </>
  );
};

export default PatientPrescriptions;
