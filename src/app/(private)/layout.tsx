import PrivateLayout from "@/components/layout/PrivateLayout";
import { ReactNode } from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

const layout = ({ children }: { children: ReactNode }) => {
  return <PrivateLayout>{children}</PrivateLayout>;
};

export default layout;
