import VerifyEmail from "@/components/auth/VerifyEmail";
import { Suspense } from "react";

import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Verify Email",
  description:
    "Verify the email address for your DoctorSheba account by requesting or entering the one-time code sent to your inbox.",
  path: "/auth/verify-email",
  noindex: true,
});

const page = () => {
  return <Suspense fallback={null}><VerifyEmail /></Suspense>;
};

export default page;
