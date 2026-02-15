import Link from "next/link";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  states,
  getStateSlug,
  getCitiesForState,
  getStateCompliance,
  getStateNameFromSlug,
  getStateCodeFromSlug,
} from "@/lib/data";

interface StatePageProps {
  params: Promise<{
    state: string;
  }>;
}

// Generate static params for all states
export async function generateStaticParams() {
  return [
    { state: "california" },
    { state: "texas" },
    { state: "washington" },
  ];
}

// Generate metadata
export async function generateMetadata({
  params,
}: StatePageProps): Promise<Metadata> {
  const { state: stateSlug } = await params;
  const stateName = getStateNameFromSlug(stateSlug);

  if (!stateName) {
    return {
      title: "State Not Found | Direct Title Loans",
    };
  }

  return {
    title: `Title Loans in ${stateName} | Direct Title Loans`,
    description: `Get fast title loans in ${stateName}. Find Direct Title Loans locations near you with same-day approval and competitive rates.`,
    openGraph: {
      title: `Title Loans in ${stateName} | Direct Title Loans`,
      description: `Get fast title loans in ${stateName}. Find Direct Title Loans locations near you with same-day approval and competitive rates.`,
      type: "website",
    },
  };
}

export default async function StatePage({ params }: StatePageProps) {
  const { state: stateSlug } = await params;

  // Validate state exists
  const stateInfo = states.find((s) => getStateSlug(s.name) === stateSlug);
  if (!stateInfo) {
    notFound();
  }

  const stateName = stateInfo.name;
  const stateCode = stateInfo.code;

  // Get cities for this state
  const cities = getCitiesForState(stateSlug);

  // Get state compliance data
  const compliance = getStateCompliance(stateCode);

  return (
    <div className="hero">
      <div className="container">
        {/* Breadcrumbs */}
        <nav className="breadcrumbs mb-8">
          <Link href="/">Home</Link>
          <span className="separator">/</span>
          <Link href="/locations">Locations</Link>
          <span className="separator">/</span>
          <span className="current">{stateName}</span>
        </nav>

        {/* Hero Section */}
        <div className="section-header">
          <span className="badge section-badge">
            {cities.length} {cities.length === 1 ? "Location" : "Locations"}
          </span>
          <h1 className="section-title">
            Title Loans in{" "}
            <span className="text-gradient">{stateName}</span>
          </h1>
          <p className="section-subtitle">
            Get fast title loans at one of our {stateName} locations. Same-day
            approval, competitive rates, and friendly service.
          </p>
        </div>

        {/* Cities Grid */}
        <section className="mt-12">
          <h2 className="text-2xl font-bold text-[var(--color-text-primary)] mb-6">
            Our {stateName} Locations
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {cities.map((city) => (
              <Link
                key={city.id}
                href={`/locations/${stateSlug}/${city.slug}`}
                className="card group"
              >
                <div className="flex items-start gap-4">
                  <div className="feature-icon flex-shrink-0">
                    <svg
                      width="24"
                      height="24"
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
                  <div className="flex-grow">
                    <h3 className="text-xl font-bold text-[var(--color-text-primary)] mb-1 group-hover:text-[var(--color-accent-500)] transition-colors">
                      {city.city}, {city.stateCode}
                    </h3>
                    <p className="text-[var(--color-text-muted)] text-sm mb-2">
                      {city.countyName}
                    </p>
                    <p className="text-[var(--color-text-secondary)] text-sm mb-3">
                      {city.nap.street}
                    </p>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-[var(--color-accent-500)] font-semibold">
                        {city.nap.phone}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[var(--color-text-muted)] group-hover:text-[var(--color-accent-500)] transition-colors">
                        View Details
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path d="M5 12h14" />
                          <path d="m12 5 7 7-7 7" />
                        </svg>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Local landmarks preview */}
                <div className="mt-4 pt-4 border-t border-[var(--color-border-subtle)]">
                  <p className="text-xs text-[var(--color-text-muted)] uppercase tracking-wide mb-2">
                    Near
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {city.localProof.landmarks.slice(0, 3).map((landmark) => (
                      <span
                        key={landmark}
                        className="badge badge-outline text-xs"
                      >
                        {landmark}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {cities.length === 0 && (
            <div className="card text-center py-12">
              <p className="text-[var(--color-text-muted)]">
                No locations found for {stateName}. Please check back soon.
              </p>
            </div>
          )}
        </section>

        {/* State Compliance Section */}
        {compliance && (
          <section className="section mt-16">
            <div className="local-proof">
              <h2 className="text-2xl font-bold text-[var(--color-text-primary)] mb-4">
                {compliance.cityPageContent.headline}
              </h2>
              <p className="text-[var(--color-text-secondary)] mb-6">
                {compliance.cityPageContent.intro}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                {compliance.cityPageContent.keyPoints.map((point, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-[var(--color-accent-500)] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="var(--color-text-inverse)"
                        strokeWidth="3"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <p className="text-[var(--color-text-secondary)] text-sm">
                      {point}
                    </p>
                  </div>
                ))}
              </div>

              {/* Regulatory Information */}
              <div className="flex items-center gap-4 mb-6">
                <span className="text-[var(--color-text-muted)] text-sm">
                  Regulated by:
                </span>
                <a
                  href={compliance.licensing.regulatoryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--color-accent-500)] font-semibold hover:underline"
                >
                  {compliance.licensing.regulatoryBody}
                </a>
              </div>

              {/* Disclaimer */}
              <div className="compliance-box">
                <div className="compliance-title">
                  <span>&#9888;</span> Important Notice
                </div>
                <p className="compliance-text">
                  {compliance.cityPageContent.disclaimer}
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Services Available */}
        <section className="section mt-8">
          <h2 className="text-2xl font-bold text-[var(--color-text-primary)] mb-6">
            Title Loan Services in {stateName}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link href="/services/car-title-loans" className="card group">
              <h3 className="font-semibold text-[var(--color-text-primary)] group-hover:text-[var(--color-accent-500)] transition-colors">
                Car Title Loans
              </h3>
              <p className="text-sm text-[var(--color-text-muted)] mt-1">
                Use your car as collateral
              </p>
            </Link>
            <Link href="/services/motorcycle-title-loans" className="card group">
              <h3 className="font-semibold text-[var(--color-text-primary)] group-hover:text-[var(--color-accent-500)] transition-colors">
                Motorcycle Title Loans
              </h3>
              <p className="text-sm text-[var(--color-text-muted)] mt-1">
                Borrow against your bike
              </p>
            </Link>
            <Link href="/services/rv-title-loans" className="card group">
              <h3 className="font-semibold text-[var(--color-text-primary)] group-hover:text-[var(--color-accent-500)] transition-colors">
                RV Title Loans
              </h3>
              <p className="text-sm text-[var(--color-text-muted)] mt-1">
                RV and motorhome loans
              </p>
            </Link>
            <Link href="/services/online-title-loans" className="card group">
              <h3 className="font-semibold text-[var(--color-text-primary)] group-hover:text-[var(--color-accent-500)] transition-colors">
                Online Title Loans
              </h3>
              <p className="text-sm text-[var(--color-text-muted)] mt-1">
                Apply from anywhere
              </p>
            </Link>
          </div>
        </section>

        {/* CTA Section */}
        <section className="section">
          <div className="nap-section text-center">
            <h2 className="text-3xl font-bold text-[var(--color-text-primary)] mb-4">
              Get Cash Today in {stateName}
            </h2>
            <p className="text-[var(--color-text-secondary)] mb-8 max-w-2xl mx-auto">
              Apply online in minutes or visit one of our {stateName} locations.
              Our friendly team is ready to help you get the cash you need with
              same-day approval.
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
