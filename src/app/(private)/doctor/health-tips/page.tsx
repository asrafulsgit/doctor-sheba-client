import MyHealthTips from "@/components/doctor/healthTips/MyHealthTips";
import { Suspense } from "react";

const page = () => {
  return (
    <Suspense fallback={null}>
      <MyHealthTips />
    </Suspense>
  );
};

export default page;
