import Link from "next/link";
import { Metadata } from "next";
import { states, getStateSlug } from "@/lib/data";

export const metadata: Metadata = {
  title: "Find a Title Loan Location Near You | Direct Title Loans",
  description:
    "Find Direct Title Loans locations across California, Texas, and Washington. Get fast title loans with same-day approval at a branch near you.",
  openGraph: {
    title: "Find a Title Loan Location Near You | Direct Title Loans",
    description:
      "Find Direct Title Loans locations across California, Texas, and Washington. Get fast title loans with same-day approval at a branch near you.",
    type: "website",
  },
};

export default function LocationsPage() {
  return (
    <div className="hero">
      <div className="container">
        {/* Breadcrumbs */}
        <nav className="breadcrumbs mb-8">
          <Link href="/">Home</Link>
          <span className="separator">/</span>
          <span className="current">Locations</span>
        </nav>

        {/* Hero Section */}
        <div className="section-header">
          <span className="badge section-badge">Nationwide Service</span>
          <h1 className="section-title">
            Find a <span className="text-gradient">Location</span> Near You
          </h1>
          <p className="section-subtitle">
            Direct Title Loans has locations across multiple states. Find a
            branch near you and get fast title loans with same-day approval.
          </p>
        </div>

        {/* States Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {states.map((state) => (
            <Link
              key={state.code}
              href={`/locations/${getStateSlug(state.name)}`}
              className="feature-card group"
            >
              <div className="feature-icon">
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-[var(--color-text-primary)] mb-2">
                {state.name}
              </h2>
              <p className="text-[var(--color-text-muted)] mb-4">
                {state.cityCount} {state.cityCount === 1 ? "Location" : "Locations"}
              </p>
              <span className="inline-flex items-center gap-2 text-[var(--color-accent-500)] font-semibold group-hover:gap-3 transition-all">
                View Locations
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </span>
            </Link>
          ))}
        </div>

        {/* Why Choose Us Section */}
        <section className="section mt-16">
          <div className="section-header">
            <h2 className="section-title">
              Why Choose <span className="text-gradient">Direct Title Loans</span>?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="card text-center">
              <div className="feature-icon mx-auto mb-4">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12,6 12,12 16,14" />
                </svg>
              </div>
              <h3 className="card-title">Same-Day Approval</h3>
              <p className="card-body">
                Get approved and funded the same day you apply.
              </p>
            </div>

            <div className="card text-center">
              <div className="feature-icon mx-auto mb-4">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
                  <line x1="1" y1="10" x2="23" y2="10" />
                </svg>
              </div>
              <h3 className="card-title">Keep Your Car</h3>
              <p className="card-body">
                Continue driving while you repay your loan.
              </p>
            </div>

            <div className="card text-center">
              <div className="feature-icon mx-auto mb-4">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
              <h3 className="card-title">No Credit Check</h3>
              <p className="card-body">
                Bad credit? No problem. We focus on your vehicle value.
              </p>
            </div>

            <div className="card text-center">
              <div className="feature-icon mx-auto mb-4">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <line x1="12" y1="1" x2="12" y2="23" />
                  <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
              </div>
              <h3 className="card-title">Up to $50,000</h3>
              <p className="card-body">
                Borrow up to $50,000 based on your vehicle value.
              </p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="section">
          <div className="local-proof text-center">
            <h2 className="text-3xl font-bold text-[var(--color-text-primary)] mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-[var(--color-text-secondary)] mb-8 max-w-2xl mx-auto">
              Apply online in minutes or visit one of our convenient locations.
              Our friendly team is ready to help you get the cash you need.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/apply" className="btn btn-primary btn-lg">
                Apply Now
              </Link>
              <Link href="/contact" className="btn btn-secondary btn-lg">
                Contact Us
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
