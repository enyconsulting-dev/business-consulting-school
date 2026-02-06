import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Success Stories",
  description:
    "Read how our students have transformed their careers and built successful consulting practices.",
};

export default function ReviewsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
