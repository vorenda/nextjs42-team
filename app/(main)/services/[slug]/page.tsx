import Link from "next/link";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import servicePillarData from "@/service-pillar-schema.json";
import serviceData from "@/service-schema-template.json";

// Types
interface ServicePillar {
  id: string;
  serviceName: string;
  url: string;
  seo: {
    title: string;
    metaDescription: string;
    keywords: string[];
  };
  hero: {
    h1: string;
    subheadline: string;
  };
  content: {
    whatIs: {
      heading: string;
      content: string;
    };
    whenToCall: {
      heading: string;
      items: string[];
    };
    process: {
      heading: string;
      steps: Array<{
        title: string;
        description: string;
      }>;
    };
    benefits: {
      heading: string;
      items: Array<{
        title: string;
        description: string;
      }>;
    };
    requirements: {
      heading: string;
      items: string[];
    };
  };
  faq: Array<{
    question: string;
    answer: string;
  }>;
  relatedServices: string[];
}

// Static params generation
export async function generateStaticParams() {
  return servicePillarData.pillarPages.map((service) => ({
    slug: service.id,
  }));
}

// Metadata generation
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = servicePillarData.pillarPages.find(
    (s) => s.id === slug
  ) as ServicePillar | undefined;

  if (!service) {
    return {
      title: "Service Not Found | Direct Title Loans",
    };
  }

  return {
    title: service.seo.title,
    description: service.seo.metaDescription,
    keywords: service.seo.keywords,
    openGraph: {
      title: service.seo.title,
      description: service.seo.metaDescription,
      type: "website",
      url: `https://directtitleloans.com/services/${slug}`,
    },
  };
}

// Helper to get service name from slug
function getServiceName(slug: string): string {
  const simpleService = serviceData.services.find((s) => s.slug === slug);
  return simpleService?.name || slug;
}

// Benefit icons
const benefitIcons = [
  <svg key="1" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="m9 12 2 2 4-4"/></svg>,
  <svg key="2" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>,
  <svg key="3" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>,
  <svg key="4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>,
  <svg key="5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  <svg key="6" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>,
];

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = servicePillarData.pillarPages.find(
    (s) => s.id === slug
  ) as ServicePillar | undefined;

  if (!service) {
    notFound();
  }

  // Breadcrumbs
  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: service.serviceName },
  ];

  // Service schema for JSON-LD
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "FinancialService",
    name: service.serviceName,
    description: service.seo.metaDescription,
    provider: {
      "@type": "Organization",
      name: "Direct Title Loans",
      url: "https://directtitleloans.com",
    },
    serviceType: "Title Loan",
    areaServed: "United States",
    url: `https://directtitleloans.com/services/${slug}`,
  };

  // FAQ schema for JSON-LD
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  // Get related services data
  const relatedServicesData = service.relatedServices
    .map((relatedSlug) =>
      servicePillarData.pillarPages.find((s) => s.id === relatedSlug)
    )
    .filter(Boolean) as ServicePillar[];

  return (
    <>
      {/* JSON-LD Schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Breadcrumbs */}
      <div className="bg-secondary pt-24 pb-4">
        <div className="container">
          <Breadcrumbs items={breadcrumbItems} />
        </div>
      </div>

      {/* Hero Section */}
      <section className="hero" style={{ paddingTop: "var(--space-8)" }}>
        <div className="container">
          <div className="hero-content">
            <span className="badge hero-badge">Title Loan Service</span>
            <h1 className="hero-title">{service.hero.h1}</h1>
            <p className="hero-subtitle">{service.hero.subheadline}</p>
            <div className="hero-cta">
              <Link href="/apply" className="btn btn-primary btn-lg">
                Apply Now
                <svg
                  xmlns="http://www.w3.org/2000/svg"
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
              </Link>
              <Link href="/contact" className="btn btn-secondary btn-lg">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* What Is Section */}
      <section className="section">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="section-header text-left">
              <h2 className="section-title">{service.content.whatIs.heading}</h2>
            </div>
            <p className="text-lg leading-relaxed text-[var(--color-text-secondary)]">
              {service.content.whatIs.content}
            </p>
          </div>
        </div>
      </section>

      {/* When To Use Section */}
      <section className="section bg-secondary">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="section-header text-left">
              <h2 className="section-title">
                {service.content.whenToCall.heading}
              </h2>
            </div>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {service.content.whenToCall.items.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[var(--color-accent-500)] flex items-center justify-center text-[var(--color-text-inverse)]">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </span>
                  <span className="text-[var(--color-text-secondary)]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="badge section-badge">Our Process</span>
            <h2 className="section-title">{service.content.process.heading}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.content.process.steps.map((step, index) => (
              <div key={index} className="card relative">
                <div className="absolute -top-4 -left-2 w-10 h-10 rounded-full bg-[var(--color-accent-500)] flex items-center justify-center font-bold text-[var(--color-text-inverse)]">
                  {index + 1}
                </div>
                <div className="pt-4">
                  <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                  <p className="text-sm text-[var(--color-text-muted)]">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section bg-secondary">
        <div className="container">
          <div className="section-header">
            <span className="badge section-badge">Advantages</span>
            <h2 className="section-title">{service.content.benefits.heading}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.content.benefits.items.map((benefit, index) => (
              <div key={index} className="feature-card text-left">
                <div className="feature-icon mb-4" style={{ margin: "0 0 var(--space-4) 0" }}>
                  {benefitIcons[index % benefitIcons.length]}
                </div>
                <h3 className="text-lg font-semibold mb-2">{benefit.title}</h3>
                <p className="text-sm text-[var(--color-text-muted)]">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements Section */}
      <section className="section">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="section-header text-left">
              <span className="badge section-badge">Requirements</span>
              <h2 className="section-title">
                {service.content.requirements.heading}
              </h2>
            </div>
            <div className="local-proof">
              <ul className="space-y-4">
                {service.content.requirements.items.map((item, index) => (
                  <li key={index} className="local-proof-item">
                    <span className="local-proof-icon">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                        <polyline points="14 2 14 8 20 8" />
                        <line x1="16" y1="13" x2="8" y2="13" />
                        <line x1="16" y1="17" x2="8" y2="17" />
                        <polyline points="10 9 9 9 8 9" />
                      </svg>
                    </span>
                    <span className="text-[var(--color-text-secondary)]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section bg-secondary">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="section-header">
              <span className="badge section-badge">FAQ</span>
              <h2 className="section-title">Frequently Asked Questions</h2>
            </div>
            <div className="space-y-4">
              {service.faq.map((item, index) => (
                <details key={index} className="faq-item group">
                  <summary className="faq-question list-none cursor-pointer">
                    <span>{item.question}</span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="transform transition-transform group-open:rotate-180"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </summary>
                  <div className="faq-answer">{item.answer}</div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related Services Section */}
      {relatedServicesData.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-header">
              <span className="badge section-badge">Related</span>
              <h2 className="section-title">Related Services</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedServicesData.map((related) => (
                <Link
                  key={related.id}
                  href={`/services/${related.id}`}
                  className="group"
                >
                  <article className="card h-full">
                    <h3 className="text-lg font-semibold mb-2 group-hover:text-[var(--color-accent-500)] transition-colors">
                      {related.serviceName}
                    </h3>
                    <p className="text-sm text-[var(--color-text-muted)] mb-4">
                      {related.hero.subheadline}
                    </p>
                    <span className="inline-flex items-center text-[var(--color-accent-500)] font-semibold text-sm">
                      Learn More
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="ml-1 group-hover:translate-x-1 transition-transform"
                      >
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </span>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="section bg-secondary">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Get Your {service.serviceName.replace(" Loans", "")} Loan?
            </h2>
            <p className="text-[var(--color-text-muted)] mb-8">
              Apply now and get the cash you need today. Our team is ready to
              help you through every step of the process.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/apply" className="btn btn-primary btn-lg">
                Apply Now
                <svg
                  xmlns="http://www.w3.org/2000/svg"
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
              </Link>
              <Link href="/services" className="btn btn-secondary btn-lg">
                View All Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
