import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Direct Title Loans - your trusted partner for fast, fair title loans in California, Texas, and Washington.",
};

export default function AboutPage() {
  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "About Us" },
  ];

  return (
    <div className="pt-24">
      <div className="container">
        <Breadcrumbs items={breadcrumbs} />
        <div className="section">
          <h1>About Direct Title Loans</h1>
          <p>About page content will be built by builder-legal teammate.</p>
        </div>
      </div>
    </div>
  );
}
