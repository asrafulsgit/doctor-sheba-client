import DashboardHeader from "@/components/shared/DashboardHeader";
import MyDoctorsGrid from "./MyDoctorsGrid";

const PatientMyDoctors = () => {
  return (
    <>
      <DashboardHeader
        title="My Doctors"
        description="Doctors you have consulted with."
      />

      <MyDoctorsGrid />
    </>
  );
};

export default PatientMyDoctors;
