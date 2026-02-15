import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  getCityData,
  generateCityStaticParams,
  type CityPageData,
} from "@/lib/cities";

// Static generation with ISR
export const revalidate = 86400; // 24 hours

// Generate static params for all cities
export async function generateStaticParams() {
  return generateCityStaticParams();
}

// Generate metadata for SEO
export async function generateMetadata({
  params,
}: {
  params: Promise<{ state: string; city: string }>;
}): Promise<Metadata> {
  const { state, city } = await params;
  const data = getCityData(state, city);

  if (!data) {
    return {
      title: "Location Not Found | Direct Title Loans",
    };
  }

  return {
    title: data.seo.title,
    description: data.seo.metaDescription,
    alternates: {
      canonical: data.seo.canonicalUrl,
    },
  };
}

// FinancialService Schema
function FinancialServiceSchema({ data }: { data: CityPageData }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FinancialService",
    name: data.nap.name,
    description: `Fast title loans in ${data.city}, ${data.stateCode}. Same-day approval, keep driving your car.`,
    address: {
      "@type": "PostalAddress",
      streetAddress: data.nap.street,
      addressLocality: data.nap.city,
      addressRegion: data.nap.state,
      postalCode: data.nap.zip,
    },
    telephone: data.nap.phone,
    geo: {
      "@type": "GeoCoordinates",
      latitude: data.nap.coordinates.latitude,
      longitude: data.nap.coordinates.longitude,
    },
    areaServed: data.city,
    openingHours: ["Mo-Fr 09:00-18:00", "Sa 10:00-16:00"],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// FAQPage Schema
function FAQSchema({ data }: { data: CityPageData }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: data.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// BreadcrumbList Schema
function BreadcrumbSchema({ data }: { data: CityPageData }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: data.breadcrumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.label,
      item: `https://directtitleloans.com${crumb.url}`,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export default async function CityPage({
  params,
}: {
  params: Promise<{ state: string; city: string }>;
}) {
  const { state, city } = await params;
  const data = getCityData(state, city);

  if (!data) {
    notFound();
  }

  return (
    <>
      {/* Schema Markup */}
      <FinancialServiceSchema data={data} />
      <FAQSchema data={data} />
      <BreadcrumbSchema data={data} />

      {/* Breadcrumbs */}
      <div className="bg-secondary py-4" style={{ marginTop: "80px" }}>
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            {data.breadcrumbs.map((crumb, index) => (
              <span key={crumb.url}>
                {index > 0 && <span className="separator">/</span>}
                {index === data.breadcrumbs.length - 1 ? (
                  <span className="current">{crumb.label}</span>
                ) : (
                  <Link href={crumb.url}>{crumb.label}</Link>
                )}
              </span>
            ))}
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="hero" style={{ paddingTop: "var(--space-12)" }}>
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-up">
              <span className="badge hero-badge">
                {data.city}, {data.stateCode}
              </span>
              <h1 className="hero-title">
                {data.hero.h1.split(data.city)[0]}
                <span className="text-gradient">{data.city}</span>
                {data.hero.h1.split(data.city)[1]}
              </h1>
              <p className="hero-subtitle">
                Get same-day cash using your car title. Our {data.city} branch
                near {data.localProof.landmarks[0]} serves {data.countyName} and
                surrounding areas.
              </p>

              <div
                className="flex flex-col gap-4"
                style={{ maxWidth: "400px" }}
              >
                <Link
                  href={data.hero.ctaUrl}
                  className="btn btn-primary btn-lg animate-glow"
                >
                  {data.hero.ctaText}
                </Link>
                <a
                  href={`tel:${data.nap.phone.replace(/[^0-9]/g, "")}`}
                  className="btn btn-outline-accent btn-lg"
                >
                  <span>Call {data.nap.phone}</span>
                </a>
              </div>
            </div>

            {/* NAP Section */}
            <div className="nap-section animate-fade-in">
              <h3 style={{ marginBottom: "var(--space-6)" }}>
                Visit Our {data.city} Branch
              </h3>

              <div className="nap-item">
                <div className="nap-icon">&#128205;</div>
                <div>
                  <div className="nap-label">Address</div>
                  <div className="nap-value">
                    {data.nap.street}
                    <br />
                    {data.nap.city}, {data.nap.state} {data.nap.zip}
                  </div>
                </div>
              </div>

              <div className="nap-item">
                <div className="nap-icon">&#128222;</div>
                <div>
                  <div className="nap-label">Phone</div>
                  <div className="nap-value">
                    <a href={`tel:${data.nap.phone.replace(/[^0-9]/g, "")}`}>
                      {data.nap.phone}
                    </a>
                  </div>
                </div>
              </div>

              <div className="nap-item">
                <div className="nap-icon">&#128338;</div>
                <div>
                  <div className="nap-label">Hours</div>
                  <div className="nap-value">
                    Mon-Fri: 9am - 6pm
                    <br />
                    Sat: 10am - 4pm
                    <br />
                    Sun: Closed
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Local Proof Section (CRITICAL - Anti-Doorway) */}
      <section className="section">
        <div className="container">
          <div className="local-proof">
            <h2 style={{ marginBottom: "var(--space-6)" }}>
              Find Us in {data.city}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <div className="local-proof-item">
                  <div className="local-proof-icon">&#128205;</div>
                  <div>
                    <strong>Directions</strong>
                    <p
                      className="mt-2"
                      style={{ color: "var(--color-text-secondary)" }}
                    >
                      {data.localProof.directions}
                    </p>
                  </div>
                </div>

                <div className="local-proof-item">
                  <div className="local-proof-icon">&#127969;</div>
                  <div>
                    <strong>Nearby Landmarks</strong>
                    <ul
                      className="mt-2"
                      style={{
                        color: "var(--color-text-secondary)",
                        paddingLeft: "var(--space-4)",
                      }}
                    >
                      {data.localProof.landmarks.slice(0, 4).map((landmark) => (
                        <li key={landmark}>{landmark}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <div className="local-proof-item">
                  <div className="local-proof-icon">&#128739;</div>
                  <div>
                    <strong>Major Highway</strong>
                    <p
                      className="mt-2"
                      style={{ color: "var(--color-text-secondary)" }}
                    >
                      {data.localProof.highway} - {data.localProof.exit}
                    </p>
                  </div>
                </div>

                <div className="local-proof-item">
                  <div className="local-proof-icon">&#128100;</div>
                  <div>
                    <strong>Serving {data.countyName}</strong>
                    <p
                      className="mt-2"
                      style={{ color: "var(--color-text-secondary)" }}
                    >
                      We serve all of {data.countyName} and surrounding areas.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Available (Links UP to Pillar Pages) */}
      <section className="section bg-secondary">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Services at This Location</h2>
            <p className="section-subtitle">{data.productLinks.intro}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.productLinks.services.slice(0, 6).map((service) => (
              <Link href={service.url} key={service.slug} className="card">
                <h3 className="card-title">{service.name}</h3>
                <p className="card-body">
                  {service.name === "Car Title Loans" &&
                    "Use your car or truck title to get cash. Borrow up to $50,000."}
                  {service.name === "Motorcycle Title Loans" &&
                    "Your motorcycle can help you get quick cash today."}
                  {service.name === "RV Title Loans" &&
                    "Own an RV or camper? Get cash while keeping your vehicle."}
                  {service.name === "Commercial Truck Title Loans" &&
                    "Big rigs and commercial vehicles accepted."}
                  {service.name === "Title Loan Refinancing" &&
                    "Already have a title loan? We can help you refinance."}
                  {service.name === "Online Title Loans" &&
                    "Apply from home and get funds deposited to your account."}
                  {service.name === "Bad Credit Title Loans" &&
                    "Bad credit? No problem. We focus on your vehicle's value."}
                  {service.name === "Same Day Title Loans" &&
                    "Get approved and funded the same day you apply."}
                </p>
                <span className="text-accent">Learn More &rarr;</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* State Compliance Section (YMYL Required) */}
      <section className="section">
        <div className="container">
          <div className="compliance-box">
            <div className="compliance-title">
              <span>&#9878;</span> {data.stateCompliance.headline}
            </div>
            <p className="compliance-text mb-4">{data.stateCompliance.intro}</p>
            <ul
              className="compliance-text"
              style={{
                paddingLeft: "var(--space-6)",
                marginBottom: "var(--space-4)",
              }}
            >
              {data.stateCompliance.keyPoints.map((point, index) => (
                <li key={index}>{point}</li>
              ))}
            </ul>
            <p className="compliance-text" style={{ fontStyle: "italic" }}>
              <strong>Disclaimer:</strong> {data.stateCompliance.disclaimer}
            </p>
          </div>
        </div>
      </section>

      {/* Nearby Locations (Same State Only - Silo) */}
      {data.nearbyLocations.cities.length > 0 && (
        <section className="section bg-secondary">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Other {data.state} Locations</h2>
              <p className="section-subtitle">{data.nearbyLocations.intro}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {data.nearbyLocations.cities.map((nearbyCity) => (
                <Link
                  href={nearbyCity.url}
                  key={nearbyCity.slug}
                  className="location-card"
                >
                  <div className="location-name">{nearbyCity.name}</div>
                  <div className="location-distance">
                    {nearbyCity.distanceMiles} miles
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Local FAQ */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">{data.city} Title Loan FAQ</h2>
          </div>

          <div style={{ maxWidth: "800px", margin: "0 auto" }}>
            {data.faq.map((item, index) => (
              <div className="faq-item" key={index}>
                <details className="faq-details">
                  <summary className="faq-question">
                    {item.question}
                    <span className="faq-icon">+</span>
                  </summary>
                  <div className="faq-answer">
                    <p>{item.answer}</p>
                  </div>
                </details>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-secondary">
        <div className="container">
          <div
            className="text-center"
            style={{ maxWidth: "600px", margin: "0 auto" }}
          >
            <h2 className="section-title">Ready to Get Cash in {data.city}?</h2>
            <p className="section-subtitle mb-8">
              Visit our {data.city} branch today or apply online. Same-day
              approvals available.
            </p>
            <div className="flex justify-center gap-4 flex-wrap">
              <Link
                href={data.hero.ctaUrl}
                className="btn btn-primary btn-lg animate-glow"
              >
                Apply Now
              </Link>
              <a
                href={`tel:${data.nap.phone.replace(/[^0-9]/g, "")}`}
                className="btn btn-outline-accent btn-lg"
              >
                Call {data.nap.phone}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
