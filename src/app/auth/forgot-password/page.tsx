import ForgotPassword from "@/components/auth/ForgotPassword";

import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Forgot Password",
  description:
    "Request a password recovery link for your DoctorSheba account using the email address associated with your sign-in.",
  path: "/auth/forgot-password",
  noindex: true,
});

const page = () => {
  return <ForgotPassword />;
};

export default page;
