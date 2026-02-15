import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "E-Consent | Direct Title Loans",
  description:
    "Consent for Electronic Signatures, Records, and Disclosures for Direct Title Loans. Understand how we communicate with you electronically.",
};

export default function EConsentPage() {
  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "E-Consent" },
  ];

  const effectiveDate = "January 1, 2024";
  const lastUpdated = "February 15, 2026";
  const supportEmail = "support@directtitleloans.com";

  return (
    <div className="pt-24">
      <div className="container">
        <Breadcrumbs items={breadcrumbs} />
        <article className="section max-w-4xl mx-auto">
          <header className="mb-12">
            <h1>Consent for Electronic Signatures, Records, and Disclosures (E-Consent)</h1>
            <p className="text-muted">
              <strong>Effective Date:</strong> {effectiveDate}
            </p>
            <p className="text-muted">
              <strong>Last Updated:</strong> {lastUpdated}
            </p>
          </header>

          <div className="legal-content space-y-8">
            <p>
              This E-Consent disclosure (&quot;E-Consent&quot;) applies to all
              communications between you and Direct Title Loans
              (&quot;Website,&quot; &quot;we,&quot; &quot;us,&quot;
              &quot;our&quot;) and to communications with third-party lenders
              and service providers (&quot;Service Providers&quot;) you may be
              connected with through our Website.
            </p>

            <p>
              <strong>
                Please read this E-Consent carefully before submitting any
                information on our Website.
              </strong>
            </p>

            <hr className="border-border-subtle" />

            <section>
              <h2>1. Your Consent</h2>
              <p>By submitting your information through our Website, you:</p>
              <ol className="list-decimal pl-6 mb-4 space-y-2">
                <li>
                  <strong>Consent to electronic communications:</strong> You
                  agree to receive all communications, documents, disclosures,
                  and notices from us and our Service Providers electronically
                  rather than in paper form.
                </li>
                <li>
                  <strong>Consent to electronic signatures:</strong> You agree
                  that your electronic signature has the same legal effect as a
                  handwritten signature.
                </li>
                <li>
                  <strong>Consent to electronic records:</strong> You agree that
                  electronic records satisfy any requirement that documents be
                  &quot;in writing.&quot;
                </li>
                <li>
                  <strong>Acknowledge E-SIGN Act applicability:</strong> You
                  acknowledge this consent is provided pursuant to the
                  Electronic Signatures in Global and National Commerce Act
                  (E-SIGN Act), 15 U.S.C. 7001 et seq.
                </li>
              </ol>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h2>2. Scope of Communications Covered</h2>
              <p>This E-Consent applies to all electronic communications related to:</p>

              <h3>From Us:</h3>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>Confirmation of your title loan request submission</li>
                <li>Status updates on your request</li>
                <li>Privacy notices and disclosures</li>
                <li>Changes to our terms and policies</li>
                <li>Marketing and promotional communications (where you have consented)</li>
                <li>Responses to your inquiries</li>
              </ul>

              <h3>From Service Providers (once connected):</h3>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>Loan applications and agreements</li>
                <li>Truth in Lending disclosures</li>
                <li>Privacy notices</li>
                <li>Account statements and payment information</li>
                <li>Due date reminders</li>
                <li>Collection notices</li>
                <li>Any legally required disclosures</li>
              </ul>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h2>3. Methods of Electronic Delivery</h2>
              <p>Electronic communications may be delivered by:</p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>
                  <strong>Email:</strong> To the email address you provide
                </li>
                <li>
                  <strong>Website posting:</strong> Through your account portal
                  or on our Website
                </li>
                <li>
                  <strong>SMS/Text message:</strong> To the mobile number you
                  provide
                </li>
                <li>
                  <strong>In-app notifications:</strong> If accessing through a
                  mobile application
                </li>
                <li>
                  <strong>Downloadable documents:</strong> PDF or other
                  electronic document formats
                </li>
              </ul>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h2>4. Hardware and Software Requirements</h2>
              <p>
                To receive, access, and retain electronic communications, you
                need:
              </p>

              <h3>Hardware:</h3>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>
                  A computer, smartphone, or tablet with internet access
                </li>
                <li>
                  Sufficient storage space to save or download documents
                </li>
              </ul>

              <h3>Software:</h3>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>
                  A current, supported web browser:
                  <ul className="list-disc pl-6 mt-2 space-y-1">
                    <li>Google Chrome (current version)</li>
                    <li>Mozilla Firefox (current version)</li>
                    <li>Apple Safari (current version)</li>
                    <li>Microsoft Edge (current version)</li>
                  </ul>
                </li>
                <li>
                  A PDF reader (such as Adobe Acrobat Reader) for certain
                  documents
                </li>
                <li>
                  An active email account capable of receiving emails with
                  attachments
                </li>
              </ul>

              <h3>Connectivity:</h3>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>A reliable internet connection</li>
              </ul>

              <p>
                <strong>
                  If these requirements change, we will notify you and provide
                  updated requirements.
                </strong>
              </p>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h2>5. How to Obtain Paper Copies</h2>
              <p>
                You have the right to receive paper copies of any electronic
                communication. To request a paper copy:
              </p>

              <h3>From Us:</h3>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>Email: {supportEmail}</li>
                <li>We will mail a paper copy at no charge</li>
              </ul>

              <h3>From Service Providers:</h3>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>
                  Contact the Service Provider directly using the contact
                  information in their communications
                </li>
                <li>Service Provider policies on paper copies may vary</li>
              </ul>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h2>6. Withdrawing Your Consent</h2>

              <h3>6.1 How to Withdraw</h3>
              <p>
                You may withdraw your consent to receive electronic
                communications at any time by:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>Emailing us at {supportEmail}</li>
                <li>
                  Contacting Service Providers directly regarding their
                  communications
                </li>
              </ul>

              <h3>6.2 Effect of Withdrawal</h3>
              <p>
                <strong>Withdrawal from Us:</strong> If you withdraw consent
                before being connected with a Service Provider, we may be unable
                to process your request.
              </p>
              <p>
                <strong>Withdrawal from Service Providers:</strong> Once
                connected with a Service Provider, your withdrawal must be
                submitted directly to them. Withdrawal may limit their ability
                to service your account. The Service Provider&apos;s policies
                will govern the effect of withdrawal.
              </p>

              <h3>6.3 Prior Communications</h3>
              <p>
                Withdrawal of consent does not affect the legal validity or
                enforceability of:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>Communications delivered before your withdrawal</li>
                <li>Electronic signatures you provided before withdrawal</li>
                <li>Agreements entered into electronically before withdrawal</li>
              </ul>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h2>7. Updating Your Contact Information</h2>
              <p>
                <strong>
                  You are responsible for keeping your contact information
                  current.
                </strong>
              </p>
              <p>
                If your email address, phone number, or mailing address changes,
                you must:
              </p>
              <ol className="list-decimal pl-6 mb-4 space-y-1">
                <li>
                  Update your information with us by emailing {supportEmail}
                </li>
                <li>
                  Update your information with any Service Provider you have
                  been connected with
                </li>
              </ol>
              <p>
                Failure to maintain current contact information may result in
                missed communications, which could affect your loan application
                or account.
              </p>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h2>8. Communications Are Legally Binding</h2>
              <p>
                All electronic communications provided under this E-Consent:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>Constitute &quot;writings&quot; under applicable law</li>
                <li>Have the same legal effect as paper documents</li>
                <li>Are admissible as evidence in legal proceedings</li>
                <li>
                  Satisfy any requirement for written notice or disclosure
                </li>
              </ul>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h2>9. Record Retention</h2>

              <h3>Our Retention:</h3>
              <p>
                We retain electronic records in accordance with our records
                retention policies and applicable law. We are not required to
                maintain copies indefinitely.
              </p>

              <h3>Your Responsibility:</h3>
              <p>We recommend you:</p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>Save or print copies of all important communications</li>
                <li>
                  Maintain your own records of electronic agreements and
                  disclosures
                </li>
                <li>
                  Download any documents you may need before account closure
                </li>
              </ul>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h2>10. Communications from Service Providers</h2>
              <p>Once you are connected with a Service Provider:</p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>
                  The Service Provider is responsible for providing legally
                  required disclosures
                </li>
                <li>
                  Service Provider communications are governed by their own
                  E-Consent and privacy policies
                </li>
                <li>
                  You should review each Service Provider&apos;s E-Consent
                  carefully
                </li>
                <li>
                  Your consent to their electronic communications may be
                  collected separately
                </li>
              </ul>
              <p>
                <strong>
                  We are not responsible for Service Provider communications or
                  their compliance with electronic disclosure requirements.
                </strong>
              </p>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h2>11. Changes to This E-Consent</h2>
              <p>
                We may modify this E-Consent at any time. If we make material
                changes that affect your rights:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>We will notify you by email or Website posting</li>
                <li>Your continued use of the Website constitutes acceptance</li>
              </ul>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h2>12. Federal and State Law Compliance</h2>
              <p>This E-Consent is designed to comply with:</p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>
                  Electronic Signatures in Global and National Commerce Act
                  (E-SIGN), 15 U.S.C. 7001 et seq.
                </li>
                <li>
                  Uniform Electronic Transactions Act (UETA) as adopted by
                  California, Texas, and Washington
                </li>
                <li>
                  Other applicable federal and state electronic signature and
                  disclosure laws
                </li>
              </ul>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h2>13. Contact Us</h2>
              <p>
                If you have questions about this E-Consent or need assistance:
              </p>
              <p>
                <strong>Email:</strong> {supportEmail}
              </p>
              <p>
                <strong>Website:</strong> directtitleloans.com
              </p>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h2>14. Acknowledgment</h2>
              <p>
                <strong>
                  By submitting your information on our Website, you acknowledge
                  that:
                </strong>
              </p>
              <ol className="list-decimal pl-6 mb-4 space-y-1">
                <li>You have read and understand this E-Consent</li>
                <li>
                  You consent to receive electronic communications as described
                  above
                </li>
                <li>
                  You have the hardware and software required to receive
                  electronic communications
                </li>
                <li>
                  You can access, download, and print electronic communications
                </li>
                <li>
                  You understand how to withdraw consent and the consequences of
                  doing so
                </li>
                <li>You agree to keep your contact information current</li>
              </ol>
            </section>

            <hr className="border-border-subtle" />

            <p className="text-muted italic">
              This E-Consent was last updated on {lastUpdated}.
            </p>
          </div>
        </article>
      </div>
    </div>
  );
}
