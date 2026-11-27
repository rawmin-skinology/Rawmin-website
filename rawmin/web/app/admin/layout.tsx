import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Portal: RAWMIN Skinology",
  description: "Internal administrative dashboard for customer inquiries and lead management.",
  robots: { index: false, follow: false },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

