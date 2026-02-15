import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Direct Title Loans. We're here to help you get the cash you need quickly and easily.",
};

export default function ContactPage() {
  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Contact Us" },
  ];

  return (
    <div className="pt-24">
      <div className="container">
        <Breadcrumbs items={breadcrumbs} />
        <div className="section">
          <h1>Contact Us</h1>
          <p>Contact page content will be built by builder-legal teammate.</p>
        </div>
      </div>
    </div>
  );
}
