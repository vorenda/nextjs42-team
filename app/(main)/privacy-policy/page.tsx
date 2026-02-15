import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Privacy Policy | Direct Title Loans",
  description:
    "Privacy Policy for Direct Title Loans. Learn how we collect, use, and protect your personal information when you use our title loan services.",
};

export default function PrivacyPolicyPage() {
  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Privacy Policy" },
  ];

  const effectiveDate = "January 1, 2024";
  const lastUpdated = "February 15, 2026";
  const supportEmail = "privacy@directtitleloans.com";

  return (
    <div className="pt-24">
      <div className="container">
        <Breadcrumbs items={breadcrumbs} />
        <article className="section max-w-4xl mx-auto">
          <header className="mb-12">
            <h1>Privacy Policy</h1>
            <p className="text-muted">
              <strong>Effective Date:</strong> {effectiveDate}
            </p>
            <p className="text-muted">
              <strong>Last Updated:</strong> {lastUpdated}
            </p>
          </header>

          <div className="legal-content space-y-8">
            <p>
              This Privacy Policy (&quot;Policy&quot;) describes how Direct
              Title Loans (&quot;Website,&quot; &quot;Site,&quot; &quot;we,&quot;
              &quot;us,&quot; &quot;our&quot;) collects, uses, shares, and
              protects information from users (&quot;you,&quot;
              &quot;your,&quot; &quot;User&quot;) of the Website.
            </p>

            <p>
              Direct Title Loans operates as a lead generator and marketing
              service. <strong>We are not a lender, broker, or financial
              institution.</strong> We connect consumers seeking financial
              products with third-party lenders and service providers in our
              network.
            </p>

            <p>
              By using this Website and submitting information through our
              online forms, you acknowledge that you have read, understood, and
              agree to the terms of this Privacy Policy and our{" "}
              <Link href="/terms-and-conditions">Terms and Conditions</Link>. If
              you do not agree with these terms, do not use this Website or
              submit any information.
            </p>

            <hr className="border-border-subtle" />

            <section>
              <h2>1. Eligibility</h2>
              <p>
                This Website is available only to legal residents of the United
                States who are at least 18 years of age. By using this Website,
                you represent and warrant that you meet these eligibility
                requirements. We currently serve residents of California, Texas,
                and Washington.
              </p>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h2>2. Information We Collect</h2>

              <h3>2.1 Personally Identifiable Information (PII)</h3>
              <p>
                When you submit a loan request form on our Website, we collect
                the following categories of personal information:
              </p>

              <h4>Identity Information:</h4>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>Full legal name (first and last)</li>
                <li>Date of birth</li>
                <li>Social Security Number</li>
                <li>Driver&apos;s license number or state ID</li>
              </ul>

              <h4>Contact Information:</h4>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>Email address</li>
                <li>Phone number (including mobile)</li>
                <li>Residential address</li>
              </ul>

              <h4>Financial Information:</h4>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>
                  Employment information (employer name, income, pay frequency)
                </li>
                <li>
                  Bank account information (bank name, account type, routing
                  number, account number)
                </li>
                <li>Information about existing debts or financial obligations</li>
              </ul>

              <h4>Vehicle Information:</h4>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>Vehicle make, model, and year</li>
                <li>Vehicle Identification Number (VIN)</li>
                <li>Current mileage</li>
                <li>Title status and lien information</li>
              </ul>

              <h4>Technical Information:</h4>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>IP address</li>
                <li>Browser type and version</li>
                <li>Device identifiers</li>
                <li>Operating system</li>
              </ul>

              <h3>2.2 Non-Personally Identifiable Information (NPII)</h3>
              <p>
                We automatically collect certain non-personal information when
                you visit our Website, including:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>Browser type and settings</li>
                <li>Operating system</li>
                <li>Referring/exit pages and URLs</li>
                <li>Date and time of visits</li>
                <li>Pages viewed and click patterns</li>
                <li>Internet Service Provider</li>
                <li>Geographic location (city/region level)</li>
              </ul>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h2>3. How We Use Your Information</h2>

              <h3>3.1 Primary Uses</h3>
              <p>We use your information to:</p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>
                  <strong>Connect you with lenders:</strong> Your primary
                  purpose for visiting our site. We transmit your information to
                  third-party lenders and financial service providers in our
                  network who may offer you title loan products.
                </li>
                <li>
                  <strong>Process and fulfill your request:</strong> To evaluate
                  and route your title loan request to appropriate lenders.
                </li>
                <li>
                  <strong>Verify your identity:</strong> To prevent fraud and
                  ensure you are who you claim to be.
                </li>
                <li>
                  <strong>Communicate with you:</strong> To respond to inquiries
                  and provide information about your request status.
                </li>
              </ul>

              <h3>3.2 Secondary Uses</h3>
              <p>We may also use your information to:</p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>Improve our Website and services</li>
                <li>Analyze usage patterns and optimize user experience</li>
                <li>
                  Protect against fraudulent, unauthorized, or illegal activity
                </li>
                <li>
                  Comply with legal obligations and enforce our Terms and
                  Conditions
                </li>
              </ul>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h2>4. How We Share Your Information</h2>

              <h3>4.1 Sharing with Lenders and Financial Service Providers</h3>
              <p>
                <strong>
                  By submitting your information on this Website, you expressly
                  authorize us to share ALL information you provide—including
                  your Social Security Number and banking information—with
                  third-party lenders and financial service providers in our
                  network.
                </strong>
              </p>
              <p>These lenders may:</p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>Use your information to evaluate your title loan request</li>
                <li>Contact you regarding loan offers and related products</li>
                <li>
                  Obtain your credit report from one or more credit bureaus
                  (TransUnion, Experian, Equifax)
                </li>
                <li>
                  Retain your information regardless of whether they extend a
                  loan offer
                </li>
              </ul>

              <h3>4.2 Sharing with Third-Party Marketers</h3>
              <p>
                We may share certain information (excluding your Social Security
                Number and banking information) with third-party marketing
                partners who may contact you about products and services that
                may interest you. These communications may include:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>Direct mail</li>
                <li>Email marketing</li>
                <li>Telemarketing calls</li>
                <li>SMS/text messages</li>
                <li>Online targeted advertising</li>
              </ul>
              <p>
                <strong>
                  You may opt out of third-party marketing communications at any
                  time
                </strong>{" "}
                by contacting us at {supportEmail} or by using the unsubscribe
                mechanism in any marketing communication you receive.
              </p>

              <h3>4.3 Other Disclosures</h3>
              <p>We may disclose your information:</p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>
                  <strong>Legal compliance:</strong> When required by law, court
                  order, subpoena, or government investigation
                </li>
                <li>
                  <strong>Protection of rights:</strong> To protect our rights,
                  property, or safety, or that of our users or the public
                </li>
                <li>
                  <strong>Business transfers:</strong> In connection with a
                  merger, acquisition, bankruptcy, or sale of assets, your
                  information may be transferred to the acquiring entity
                </li>
                <li>
                  <strong>Service providers:</strong> To third-party vendors who
                  assist with Website operations, subject to confidentiality
                  obligations
                </li>
              </ul>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h2>5. Credit Reporting and Verification</h2>
              <p>
                <strong>Important:</strong> By submitting a loan request, you
                authorize lenders in our network to:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>
                  Verify your identity using your Social Security Number and
                  other identifying information
                </li>
                <li>
                  Obtain consumer reports about you from credit reporting
                  agencies
                </li>
                <li>
                  Request credit reports from TransUnion, Experian, Equifax, or
                  other agencies
                </li>
              </ul>
              <p>
                <strong>Credit inquiries may affect your credit score.</strong>{" "}
                The nature and impact of credit inquiries (soft vs. hard pull)
                depends on the lender&apos;s practices and is governed by their
                policies, not ours.
              </p>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h2>6. Telephone and SMS Communications</h2>

              <h3>6.1 Your Consent</h3>
              <p>
                By providing your telephone number and submitting a loan
                request, you provide express written consent for us and our
                third-party lenders and marketing partners to contact you at
                that number, including:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>Telemarketing calls</li>
                <li>Auto-dialed calls</li>
                <li>Pre-recorded voice messages</li>
                <li>SMS/text messages</li>
              </ul>
              <p>
                <strong>
                  This consent applies even if your number is listed on any
                  Do-Not-Call registry,
                </strong>{" "}
                including the National Do Not Call Registry, state registries,
                or internal company lists.
              </p>

              <h3>6.2 Your Rights Under the TCPA</h3>
              <p>
                Your consent is not a condition of purchasing any goods or
                services. You may revoke consent at any time by:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>Replying STOP to any text message</li>
                <li>Contacting us at {supportEmail}</li>
                <li>
                  Calling any number that contacts you and requesting removal
                </li>
              </ul>

              <h3>6.3 Carrier Charges</h3>
              <p>
                Message and data rates may apply based on your carrier plan. We
                are not responsible for charges imposed by your carrier.
              </p>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h2>7. Cookies and Tracking Technologies</h2>

              <h3>7.1 What We Use</h3>
              <p>We use the following technologies to collect NPII:</p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>
                  <strong>Cookies:</strong> Small text files stored on your
                  device that help us recognize you and remember your
                  preferences
                </li>
                <li>
                  <strong>Web beacons/pixel tags:</strong> Small images embedded
                  in web pages or emails that track user activity
                </li>
                <li>
                  <strong>Log files:</strong> Server records of your activity on
                  our Website
                </li>
              </ul>

              <h3>7.2 Types of Cookies</h3>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>
                  <strong>Session cookies:</strong> Temporary cookies deleted
                  when you close your browser
                </li>
                <li>
                  <strong>Persistent cookies:</strong> Remain on your device
                  until they expire or you delete them
                </li>
                <li>
                  <strong>Third-party cookies:</strong> Placed by our advertising
                  and analytics partners
                </li>
              </ul>

              <h3>7.3 Managing Cookies</h3>
              <p>You can control cookies through your browser settings:</p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>Block all cookies</li>
                <li>Accept only first-party cookies</li>
                <li>Clear existing cookies</li>
              </ul>
              <p>
                Note that disabling cookies may affect Website functionality.
              </p>

              <h3>7.4 Do Not Track</h3>
              <p>
                We do not currently respond to &quot;Do Not Track&quot; browser
                signals. However, you can opt out of certain tracking as
                described above.
              </p>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h2>8. Data Security</h2>
              <p>
                We implement reasonable administrative, technical, and physical
                safeguards to protect your information, including:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>SSL/TLS encryption for data transmission</li>
                <li>Secure data storage with access controls</li>
                <li>Employee training on data protection</li>
                <li>Regular security assessments</li>
              </ul>
              <p>
                <strong>
                  However, no method of transmission or storage is 100% secure.
                </strong>{" "}
                We cannot guarantee absolute security of your information. You
                transmit information at your own risk.
              </p>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h2>9. Data Retention</h2>
              <p>
                We retain your personal information for as long as necessary to:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>Fulfill the purposes described in this Policy</li>
                <li>Comply with legal obligations</li>
                <li>Resolve disputes and enforce agreements</li>
              </ul>
              <p>
                After this period, we will securely delete or anonymize your
                information.
              </p>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h2>10. Children&apos;s Privacy</h2>
              <p>
                This Website is not intended for anyone under 18 years of age.
                We do not knowingly collect personal information from children
                under 18. If we discover we have collected information from a
                child under 18, we will promptly delete it.
              </p>
              <p>
                We comply with the Children&apos;s Online Privacy Protection Act
                (COPPA) and do not knowingly collect information from children
                under 13.
              </p>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h2>11. Your Rights and Choices</h2>

              <h3>11.1 Access and Correction</h3>
              <p>
                You may request access to or correction of your personal
                information by contacting us at {supportEmail}.
              </p>

              <h3>11.2 Deletion</h3>
              <p>
                You may request deletion of your personal information from our
                active databases by contacting us at {supportEmail}. Note that:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>
                  We may retain certain information as required by law or for
                  legitimate business purposes
                </li>
                <li>
                  Information already shared with third parties is subject to
                  their privacy policies
                </li>
                <li>
                  You must contact third parties directly to request deletion
                  from their systems
                </li>
              </ul>

              <h3>11.3 Opt-Out of Marketing</h3>
              <p>To stop receiving marketing communications from us:</p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>Email us at {supportEmail}</li>
                <li>Click &quot;unsubscribe&quot; in any marketing email</li>
                <li>Reply STOP to any text message</li>
                <li>Call us and request removal from marketing lists</li>
              </ul>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h2>12. California Privacy Rights (CCPA/CPRA)</h2>
              <p>
                If you are a California resident, you have additional rights
                under the California Consumer Privacy Act (CCPA) as amended by
                the California Privacy Rights Act (CPRA). For complete
                information about your California privacy rights, please visit
                our{" "}
                <Link href="/ccpa-privacy-rights">CCPA Privacy Rights</Link>{" "}
                page.
              </p>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h2>13. Third-Party Websites</h2>
              <p>
                Our Website may contain links to third-party websites. We are
                not responsible for the privacy practices of these websites. We
                encourage you to review the privacy policies of any website you
                visit.
              </p>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h2>14. Changes to This Policy</h2>
              <p>
                We may update this Privacy Policy at any time. Changes are
                effective immediately upon posting to the Website. The
                &quot;Last Updated&quot; date at the top of this Policy
                indicates when the most recent changes were made.
              </p>
              <p>
                Your continued use of the Website after changes are posted
                constitutes your acceptance of the updated Policy.
              </p>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h2>15. Contact Us</h2>
              <p>
                If you have questions about this Privacy Policy or wish to
                exercise your privacy rights, contact us:
              </p>
              <p>
                <strong>Email:</strong> {supportEmail}
              </p>
              <p>
                <strong>Website:</strong> directtitleloans.com
              </p>
            </section>

            <hr className="border-border-subtle" />

            <p className="text-muted italic">
              This Privacy Policy was last updated on {lastUpdated}.
            </p>
          </div>
        </article>
      </div>
    </div>
  );
}
