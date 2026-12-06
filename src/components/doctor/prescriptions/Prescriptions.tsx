"use client";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import DashboardHeader from "@/components/shared/DashboardHeader";
import PrescriptionFilter from "./PrescriptionFilter";
import { useState } from "react";
import { CustomDialog } from "@/hooks/useDialog";
import AppointmentPicker from "./AppointmentPicker";
import PrescriptionGrid from "./PrescriptionGrid";

const DoctorPrescriptions = () => {
  const [isCreate, setIsCreate] = useState(false);

  return (
    <>
      <DashboardHeader
        title="Prescriptions"
        description="Prescriptions you've issued."
        actions={
          <Button onClick={() => setIsCreate(true)}>
            <Plus className="h-4 w-4" />
            New prescription
          </Button>
        }
      />
      <PrescriptionFilter />

      <PrescriptionGrid />

      {isCreate && (
        <CustomDialog
          open={isCreate}
          onOpenChange={setIsCreate}
          title="Select a appointment"
        >
          <AppointmentPicker />
        </CustomDialog>
      )}
    </>
  );
};

export default DoctorPrescriptions;
