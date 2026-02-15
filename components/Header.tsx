"use client";

import Link from "next/link";
import { useState } from "react";

const services = [
  { name: "Car Title Loans", href: "/services/car-title-loans" },
  { name: "RV Title Loans", href: "/services/rv-title-loans" },
  { name: "Motorcycle Title Loans", href: "/services/motorcycle-title-loans" },
  { name: "Commercial Truck Title Loans", href: "/services/commercial-truck-title-loans" },
  { name: "Title Loan Refinancing", href: "/services/title-loan-refinancing" },
  { name: "Online Title Loans", href: "/services/online-title-loans" },
];

const locations = [
  { name: "California", href: "/locations/california" },
  { name: "Texas", href: "/locations/texas" },
  { name: "Washington", href: "/locations/washington" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [locationsOpen, setLocationsOpen] = useState(false);

  return (
    <header className="header">
      <div className="container header-inner">
        <Link href="/" className="logo">
          <div className="logo-icon">$</div>
          <span>Direct Title Loans</span>
        </Link>

        <nav className="nav-main">
          <div className="relative">
            <button
              onClick={() => setServicesOpen(!servicesOpen)}
              className="nav-link flex items-center gap-1"
              aria-expanded={servicesOpen}
            >
              Services
              <svg
                className={`w-4 h-4 transition-transform ${servicesOpen ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {servicesOpen && (
              <div className="absolute top-full left-0 mt-2 w-64 bg-[var(--color-bg-secondary)] border border-[var(--color-border-subtle)] rounded-lg shadow-lg py-2 z-50">
                {services.map((service) => (
                  <Link
                    key={service.href}
                    href={service.href}
                    className="block px-4 py-2 text-[var(--color-text-secondary)] hover:text-[var(--color-accent-500)] hover:bg-[var(--color-bg-tertiary)] transition-colors"
                    onClick={() => setServicesOpen(false)}
                  >
                    {service.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="relative">
            <button
              onClick={() => setLocationsOpen(!locationsOpen)}
              className="nav-link flex items-center gap-1"
              aria-expanded={locationsOpen}
            >
              Locations
              <svg
                className={`w-4 h-4 transition-transform ${locationsOpen ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {locationsOpen && (
              <div className="absolute top-full left-0 mt-2 w-48 bg-[var(--color-bg-secondary)] border border-[var(--color-border-subtle)] rounded-lg shadow-lg py-2 z-50">
                {locations.map((location) => (
                  <Link
                    key={location.href}
                    href={location.href}
                    className="block px-4 py-2 text-[var(--color-text-secondary)] hover:text-[var(--color-accent-500)] hover:bg-[var(--color-bg-tertiary)] transition-colors"
                    onClick={() => setLocationsOpen(false)}
                  >
                    {location.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link href="/about" className="nav-link">
            About
          </Link>
          <Link href="/contact" className="nav-link">
            Contact
          </Link>
        </nav>

        <div className="header-cta">
          <Link href="/apply" className="btn btn-primary">
            Apply Now
          </Link>
        </div>

        <button
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[var(--color-bg-secondary)] border-t border-[var(--color-border-subtle)]">
          <nav className="container py-4">
            <div className="mb-4">
              <p className="text-[var(--color-text-muted)] text-sm uppercase tracking-wide mb-2">Services</p>
              {services.map((service) => (
                <Link
                  key={service.href}
                  href={service.href}
                  className="block py-2 text-[var(--color-text-secondary)] hover:text-[var(--color-accent-500)]"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {service.name}
                </Link>
              ))}
            </div>
            <div className="mb-4">
              <p className="text-[var(--color-text-muted)] text-sm uppercase tracking-wide mb-2">Locations</p>
              {locations.map((location) => (
                <Link
                  key={location.href}
                  href={location.href}
                  className="block py-2 text-[var(--color-text-secondary)] hover:text-[var(--color-accent-500)]"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {location.name}
                </Link>
              ))}
            </div>
            <Link
              href="/about"
              className="block py-2 text-[var(--color-text-secondary)] hover:text-[var(--color-accent-500)]"
              onClick={() => setMobileMenuOpen(false)}
            >
              About
            </Link>
            <Link
              href="/contact"
              className="block py-2 text-[var(--color-text-secondary)] hover:text-[var(--color-accent-500)]"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </Link>
            <Link
              href="/apply"
              className="btn btn-primary w-full mt-4"
              onClick={() => setMobileMenuOpen(false)}
            >
              Apply Now
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
