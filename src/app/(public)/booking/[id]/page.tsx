import Booking from "@/components/patient/booking/Booking";

import { createPageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return createPageMetadata({
    title: "Appointment Booking",
    description:
      "Choose an available doctor schedule and confirm appointment details through DoctorSheba's signed-in booking flow.",
    path: `/booking/${encodeURIComponent(id)}`,
    noindex: true,
  });
}

const page = () => {
  return <Booking />;
};

export default page;
