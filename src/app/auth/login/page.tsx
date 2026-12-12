import Login from "@/components/auth/Login";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Sign In",
  description:
    "Sign in to DoctorSheba to manage appointments, health records, doctor schedules, and account features for your role.",
  path: "/auth/login",
  noindex: true,
});

const page = () => {
  return <Login />;
};

export default page;
