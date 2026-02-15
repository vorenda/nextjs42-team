import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Same Day Title Loans | Get Cash Today',
  description: 'Need cash today? Get same-day approval on your title loan. Apply now and get funded fast.',
};

export default function SDAPage() {
  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)]">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary-800)] via-[var(--color-bg-primary)] to-[var(--color-primary-900)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--color-accent-900)_0%,_transparent_50%)] opacity-30" />

        {/* Content */}
        <div className="relative max-w-6xl mx-auto px-4 py-16 sm:py-24">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--color-accent-500)] to-[var(--color-accent-600)] flex items-center justify-center shadow-lg">
                <svg className="w-7 h-7 text-[var(--color-text-inverse)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <span className="text-2xl font-bold text-[var(--color-text-primary)]" style={{ fontFamily: 'var(--font-display)' }}>
                Direct Title Loans
              </span>
            </Link>
          </div>

          {/* Urgency Badge */}
          <div className="flex justify-center mb-6">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--color-error)]/20 border border-[var(--color-error)]/30 text-[var(--color-error-light)] text-sm font-semibold">
              <span className="w-2 h-2 rounded-full bg-[var(--color-error)] animate-pulse" />
              Limited Time Offer - Apply Today
            </span>
          </div>

          {/* Main Headline */}
          <div className="text-center max-w-4xl mx-auto mb-12">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[var(--color-text-primary)] mb-6 leading-tight" style={{ fontFamily: 'var(--font-display)' }}>
              Get <span className="text-[var(--color-accent-500)]">Same-Day Cash</span> with Your Car Title
            </h1>
            <p className="text-xl text-[var(--color-text-secondary)] mb-8 max-w-2xl mx-auto">
              Need money fast? Use your car title as collateral and get approved in minutes.
              Keep driving your car while accessing the cash you need.
            </p>

            {/* CTA Button */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/apply"
                className="btn btn-primary btn-lg text-lg px-10 py-4 animate-glow"
              >
                Apply Now - Get Cash Today
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <a
                href="tel:1-800-555-0123"
                className="flex items-center gap-2 text-[var(--color-text-secondary)] hover:text-[var(--color-accent-500)] transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span className="font-medium">1-800-555-0123</span>
              </a>
            </div>
          </div>

          {/* Trust Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { value: '$50M+', label: 'Loans Funded' },
              { value: '15K+', label: 'Happy Customers' },
              { value: '24hr', label: 'Fast Funding' },
              { value: '4.9/5', label: 'Customer Rating' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-[var(--color-accent-500)]" style={{ fontFamily: 'var(--font-display)' }}>
                  {stat.value}
                </div>
                <div className="text-sm text-[var(--color-text-muted)]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Strip */}
      <section className="bg-[var(--color-bg-secondary)] border-y border-[var(--color-border-subtle)]">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: '⚡', title: 'Same Day Funding', desc: 'Get your money within 24 hours' },
              { icon: '🚗', title: 'Keep Your Car', desc: 'Continue driving while you repay' },
              { icon: '✅', title: 'Bad Credit OK', desc: 'No credit check required' },
              { icon: '📋', title: 'Easy Process', desc: 'Simple online application' },
            ].map((benefit, index) => (
              <div key={index} className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[var(--color-primary-700)] flex items-center justify-center text-2xl flex-shrink-0">
                  {benefit.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-[var(--color-text-primary)]">{benefit.title}</h3>
                  <p className="text-sm text-[var(--color-text-muted)]">{benefit.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3-Step Process */}
      <section className="py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="badge badge-outline mb-4">How It Works</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[var(--color-text-primary)] mb-4" style={{ fontFamily: 'var(--font-display)' }}>
              Get Cash in 3 Simple Steps
            </h2>
            <p className="text-[var(--color-text-secondary)] max-w-2xl mx-auto">
              Our streamlined process gets you the money you need without the hassle
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Apply Online',
                description: 'Fill out our simple application form with your vehicle and contact information. Takes just 5 minutes.',
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                ),
              },
              {
                step: '02',
                title: 'Get Approved',
                description: 'Our team reviews your application and vehicle value. Most applicants get approved within 30 minutes.',
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
              },
              {
                step: '03',
                title: 'Get Your Cash',
                description: 'Sign your documents and receive your funds. Same-day funding available for qualified applicants.',
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
              },
            ].map((item, index) => (
              <div key={index} className="relative">
                {/* Connector Line */}
                {index < 2 && (
                  <div className="hidden md:block absolute top-16 left-[calc(50%+60px)] w-[calc(100%-120px)] h-0.5 bg-gradient-to-r from-[var(--color-accent-500)] to-[var(--color-accent-500)]/20" />
                )}

                <div className="bg-[var(--color-surface-card)] border border-[var(--color-border-subtle)] rounded-2xl p-8 text-center hover:border-[var(--color-accent-500)] transition-colors">
                  {/* Step Number */}
                  <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-[var(--color-accent-500)] to-[var(--color-accent-600)] flex items-center justify-center text-[var(--color-text-inverse)] shadow-lg">
                    {item.icon}
                  </div>

                  <span className="text-xs font-bold text-[var(--color-accent-500)] tracking-widest">STEP {item.step}</span>
                  <h3 className="text-xl font-bold text-[var(--color-text-primary)] mt-2 mb-3" style={{ fontFamily: 'var(--font-display)' }}>
                    {item.title}
                  </h3>
                  <p className="text-[var(--color-text-secondary)]">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="bg-[var(--color-bg-secondary)] py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[var(--color-text-primary)] mb-4" style={{ fontFamily: 'var(--font-display)' }}>
              Why Choose Direct Title Loans?
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: '10+ Years in Business',
                description: 'Trusted by thousands of customers since 2014. We know the industry inside and out.',
                icon: '🏆',
              },
              {
                title: 'Licensed & Regulated',
                description: 'Fully licensed in California, Texas, and Washington. Your protection is our priority.',
                icon: '📜',
              },
              {
                title: 'No Hidden Fees',
                description: 'Transparent pricing with no surprises. Know exactly what you owe before signing.',
                icon: '💯',
              },
              {
                title: 'Competitive Rates',
                description: 'We work with you to find the best rate based on your vehicle and needs.',
                icon: '📊',
              },
              {
                title: 'Flexible Payments',
                description: 'Choose a payment schedule that works for your budget. Early payoff available.',
                icon: '📅',
              },
              {
                title: 'Dedicated Support',
                description: 'Our friendly team is here to help you every step of the way.',
                icon: '💬',
              },
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-6 bg-[var(--color-surface-card)] border border-[var(--color-border-subtle)] rounded-xl hover:border-[var(--color-accent-500)] transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-[var(--color-primary-700)] flex items-center justify-center text-2xl flex-shrink-0">
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-[var(--color-text-primary)] mb-1">{item.title}</h3>
                  <p className="text-sm text-[var(--color-text-muted)]">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="bg-gradient-to-br from-[var(--color-primary-700)] to-[var(--color-primary-800)] border border-[var(--color-border-subtle)] rounded-3xl p-8 sm:p-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-[var(--color-text-primary)] mb-4" style={{ fontFamily: 'var(--font-display)' }}>
              Ready to Get Started?
            </h2>
            <p className="text-[var(--color-text-secondary)] mb-8 max-w-xl mx-auto">
              Apply now and see how much cash you can get with your car title.
              No obligation, no credit check to apply.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/apply"
                className="btn btn-primary btn-lg text-lg px-10"
              >
                Apply Now
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <span className="text-[var(--color-text-muted)]">or call</span>
              <a
                href="tel:1-800-555-0123"
                className="text-2xl font-bold text-[var(--color-accent-500)] hover:text-[var(--color-accent-400)] transition-colors"
              >
                1-800-555-0123
              </a>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap items-center justify-center gap-6 mt-10 pt-8 border-t border-[var(--color-border-subtle)]">
              <div className="flex items-center gap-2 text-sm text-[var(--color-text-muted)]">
                <svg className="w-5 h-5 text-[var(--color-success)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <span>SSL Secured</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-[var(--color-text-muted)]">
                <svg className="w-5 h-5 text-[var(--color-success)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <span>Data Protected</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-[var(--color-text-muted)]">
                <svg className="w-5 h-5 text-[var(--color-success)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>State Licensed</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[var(--color-bg-secondary)] border-t border-[var(--color-border-subtle)] py-8">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--color-accent-500)] to-[var(--color-accent-600)] flex items-center justify-center">
                <svg className="w-5 h-5 text-[var(--color-text-inverse)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <span className="font-bold text-[var(--color-text-primary)]" style={{ fontFamily: 'var(--font-display)' }}>
                Direct Title Loans
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-sm text-[var(--color-text-muted)]">
              <Link href="/privacy" className="hover:text-[var(--color-accent-500)]">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-[var(--color-accent-500)]">Terms of Service</Link>
              <Link href="/disclosures" className="hover:text-[var(--color-accent-500)]">Disclosures</Link>
            </div>

            <p className="text-sm text-[var(--color-text-muted)]">
              &copy; {new Date().getFullYear()} Direct Title Loans. All rights reserved.
            </p>
          </div>

          {/* Compliance Disclaimer */}
          <div className="mt-6 pt-6 border-t border-[var(--color-border-subtle)]">
            <p className="text-xs text-[var(--color-text-muted)] text-center max-w-4xl mx-auto">
              Title loans are subject to state regulations. Not all applicants qualify. Loan amounts and terms vary by state and applicant qualifications.
              Direct Title Loans is licensed in California (License #123456), Texas (License #789012), and Washington (License #345678).
              See our <Link href="/disclosures" className="text-[var(--color-accent-500)] hover:underline">Disclosures</Link> page for full terms and conditions.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
