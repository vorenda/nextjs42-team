import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Direct Title Loans | Fast Cash Using Your Car Title',
  description: 'Get fast cash with Direct Title Loans. Use your car title as collateral and keep driving. Same-day approval available in California, Texas, and Washington.',
  openGraph: {
    title: 'Direct Title Loans | Fast Cash Using Your Car Title',
    description: 'Get fast cash with Direct Title Loans. Same-day approval, keep driving your car.',
    type: 'website',
  },
}

const services = [
  {
    name: 'Car Title Loans',
    slug: 'car-title-loans',
    icon: '🚗',
    description: 'Use your car or truck as collateral. Borrow up to $50,000 based on your vehicle\'s value.',
  },
  {
    name: 'RV Title Loans',
    slug: 'rv-title-loans',
    icon: '🚌',
    description: 'Own an RV or camper? Use it to get the cash you need while keeping your vehicle.',
  },
  {
    name: 'Motorcycle Title Loans',
    slug: 'motorcycle-title-loans',
    icon: '🏍',
    description: 'Your motorcycle can help you get quick cash. Same-day approvals available.',
  },
  {
    name: 'Commercial Truck Loans',
    slug: 'commercial-truck-title-loans',
    icon: '🚚',
    description: 'Big rigs and commercial vehicles accepted. Higher loan amounts available.',
  },
  {
    name: 'Title Loan Refinancing',
    slug: 'title-loan-refinancing',
    icon: '🔁',
    description: 'Already have a title loan? Refinance for better rates and lower payments.',
  },
  {
    name: 'Online Title Loans',
    slug: 'online-title-loans',
    icon: '💻',
    description: 'Apply from home and get approved online. Funds deposited directly to your account.',
  },
]

const states = [
  {
    name: 'California',
    slug: 'california',
    description: 'Los Angeles, San Diego, and more cities across the Golden State.',
  },
  {
    name: 'Texas',
    slug: 'texas',
    description: 'Dallas, Houston, and other major Texas cities.',
  },
  {
    name: 'Washington',
    slug: 'washington',
    description: 'Seattle, Tacoma, and throughout Washington State.',
  },
]

const testimonials = [
  {
    content: 'Got approved in less than an hour and had cash in my hand the same day. The process was so easy!',
    name: 'Maria G.',
    location: 'Los Angeles, CA',
  },
  {
    content: 'I was able to keep driving my truck while paying off the loan. No hassle, no stress. Highly recommend!',
    name: 'James T.',
    location: 'Dallas, TX',
  },
  {
    content: 'The staff was super helpful and explained everything clearly. Got a better rate than I expected.',
    name: 'Sarah M.',
    location: 'Seattle, WA',
  },
]

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content animate-fade-in-up">
            <span className="badge hero-badge">Fast Approvals</span>
            <h1 className="hero-title">
              Get Cash Fast with <span className="text-gradient">Title Loans</span>
            </h1>
            <p className="hero-subtitle">
              Use your car title as collateral and keep driving. Same-day approval available. No credit check required.
            </p>

            <div className="hero-cta">
              <Link href="/apply" className="btn btn-primary btn-lg animate-glow">
                Apply Now
              </Link>
              <a href="tel:+18005551234" className="btn btn-secondary btn-lg">
                Call (800) 555-1234
              </a>
            </div>

            <div className="hero-stats">
              <div className="stat">
                <div className="stat-value">$50K+</div>
                <div className="stat-label">Max Loan Amount</div>
              </div>
              <div className="stat">
                <div className="stat-value">24hr</div>
                <div className="stat-label">Fast Approval</div>
              </div>
              <div className="stat">
                <div className="stat-value">50+</div>
                <div className="stat-label">Locations</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section bg-secondary">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-outline section-badge">Our Services</span>
            <h2 className="section-title">Title Loan Options</h2>
            <p className="section-subtitle">
              Choose the loan type that fits your needs. We accept cars, trucks, RVs, motorcycles, and more.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="feature-card"
              >
                <div className="feature-icon">{service.icon}</div>
                <h3 className="card-title">{service.name}</h3>
                <p className="card-body">{service.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-outline section-badge">Why Choose Us</span>
            <h2 className="section-title">The Direct Title Loans Difference</h2>
            <p className="section-subtitle">
              We make getting cash fast and simple. Here&apos;s why thousands choose us.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="card text-center">
              <div className="feature-icon mx-auto">⚡</div>
              <h4 className="card-title">Same-Day Cash</h4>
              <p className="card-body">Get approved and receive your cash the same day you apply.</p>
            </div>

            <div className="card text-center">
              <div className="feature-icon mx-auto">🚗</div>
              <h4 className="card-title">Keep Your Car</h4>
              <p className="card-body">We hold the title, not your vehicle. Keep driving while you repay.</p>
            </div>

            <div className="card text-center">
              <div className="feature-icon mx-auto">✅</div>
              <h4 className="card-title">Bad Credit OK</h4>
              <p className="card-body">We don&apos;t base approval on your credit score. Your car&apos;s value matters most.</p>
            </div>

            <div className="card text-center">
              <div className="feature-icon mx-auto">💰</div>
              <h4 className="card-title">Flexible Payments</h4>
              <p className="card-body">Choose a payment plan that works for your budget.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Locations Section */}
      <section className="section bg-secondary">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-outline section-badge">Our Locations</span>
            <h2 className="section-title">Serving You Across 3 States</h2>
            <p className="section-subtitle">Find a Direct Title Loans location near you.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {states.map((state) => (
              <Link key={state.slug} href={`/locations/${state.slug}`} className="card">
                <h3 className="card-title">{state.name}</h3>
                <p className="card-body">{state.description}</p>
                <span className="text-accent">View {state.name} Locations &rarr;</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-outline section-badge">Testimonials</span>
            <h2 className="section-title">What Our Customers Say</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card">
                <div className="testimonial-content">
                  &ldquo;{testimonial.content}&rdquo;
                </div>
                <div className="stars">★★★★★</div>
                <div className="testimonial-author">
                  <div className="testimonial-avatar"></div>
                  <div>
                    <div className="testimonial-name">{testimonial.name}</div>
                    <div className="testimonial-location">{testimonial.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-secondary">
        <div className="container">
          <div className="text-center" style={{ maxWidth: '600px', margin: '0 auto' }}>
            <h2 className="section-title">Ready to Get Started?</h2>
            <p className="section-subtitle mb-8">
              Apply now and get the cash you need today. Same-day approvals available.
            </p>
            <div className="flex justify-center gap-4 flex-wrap">
              <Link href="/apply" className="btn btn-primary btn-lg animate-glow">
                Apply Now
              </Link>
              <a href="tel:+18005551234" className="btn btn-outline-accent btn-lg">
                Call (800) 555-1234
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
