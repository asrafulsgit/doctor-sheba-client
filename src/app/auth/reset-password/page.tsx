import ResetPassword from "@/components/auth/ResetPassword";
import { Suspense } from "react";

import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Reset Password",
  description:
    "Set a new password for your DoctorSheba account using the password reset link sent to your email.",
  path: "/auth/reset-password",
  noindex: true,
});

const page = () => {
  return <Suspense fallback={null}><ResetPassword /></Suspense>;
};

export default page;
