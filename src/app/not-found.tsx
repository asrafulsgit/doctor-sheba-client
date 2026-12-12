import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: { absolute: "Page Not Found | DoctorSheba" },
  description: "The DoctorSheba page you requested could not be found.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-4 py-16 text-center">
      <h1 className="text-3xl font-semibold tracking-tight text-foreground">
        Page not found
      </h1>
      <p className="mt-3 text-muted-foreground">
        The page you requested does not exist or may have moved.
      </p>
      <Link className="mt-6 text-primary underline underline-offset-4" href="/">
        Return to DoctorSheba home
      </Link>
    </main>
  );
}
