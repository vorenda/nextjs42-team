import Link from "next/link";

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

const company = [
  { name: "About Us", href: "/about" },
  { name: "Apply Now", href: "/apply" },
  { name: "Contact", href: "/contact" },
];

const legal = [
  { name: "Privacy Policy", href: "/privacy-policy" },
  { name: "Terms & Conditions", href: "/terms-and-conditions" },
  { name: "E-Consent", href: "/e-consent" },
  { name: "CCPA Privacy Rights", href: "/ccpa-privacy-rights" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <div className="logo-icon">$</div>
              <span>Direct Title Loans</span>
            </div>
            <p className="footer-description">
              Fast, easy title loans with same-day approval. Keep driving your car while you repay.
            </p>
          </div>

          <div>
            <h4 className="footer-title">Services</h4>
            <ul className="footer-links">
              {services.map((service) => (
                <li key={service.href}>
                  <Link href={service.href}>{service.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="footer-title">Locations</h4>
            <ul className="footer-links">
              {locations.map((location) => (
                <li key={location.href}>
                  <Link href={location.href}>{location.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="footer-title">Company</h4>
            <ul className="footer-links">
              {company.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="compliance-box mb-8">
          <div className="compliance-title">
            <span>&#9888;</span> Important Disclosure
          </div>
          <p className="compliance-text">
            Title loans are high-cost loans. APR varies by state and ranges from 36% to 199%. Loan terms
            typically range from 30 days to 36 months. Example: A $5,000 loan at 120% APR for 12 months would
            have monthly payments of approximately $550. Title loans should be used for short-term financial
            needs only. Failure to repay may result in loss of your vehicle.
          </p>
        </div>

        <div className="footer-bottom">
          <div className="footer-legal">
            {legal.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.name}
              </Link>
            ))}
          </div>
          <p className="footer-copyright">
            &copy; {currentYear} Direct Title Loans. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
