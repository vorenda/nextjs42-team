import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "CCPA Privacy Rights | Direct Title Loans",
  description:
    "Your California Privacy Rights under CCPA/CPRA. Learn about your rights to know, delete, correct, and opt-out of the sale of your personal information.",
};

export default function CCPAPrivacyRightsPage() {
  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "CCPA Privacy Rights" },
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
            <h1>Your Privacy Rights</h1>
            <p className="text-muted">
              <strong>Effective Date:</strong> {effectiveDate}
            </p>
            <p className="text-muted">
              <strong>Last Updated:</strong> {lastUpdated}
            </p>
          </header>

          <div className="legal-content space-y-8">
            <p>
              This page explains your privacy rights under state privacy laws
              and how to exercise them. For complete information about our
              privacy practices, please review our{" "}
              <Link href="/privacy-policy">Privacy Policy</Link>.
            </p>

            <hr className="border-border-subtle" />

            <section>
              <h2>California Residents: Your CCPA/CPRA Rights</h2>
              <p>
                If you are a California resident, you have specific rights under
                the California Consumer Privacy Act (CCPA) as amended by the
                California Privacy Rights Act (CPRA).
              </p>

              <h3>Your Rights</h3>

              <h4>1. Right to Know</h4>
              <p>You have the right to request that we disclose:</p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>
                  The categories of personal information we collected about you
                </li>
                <li>
                  The categories of sources from which we collected your
                  personal information
                </li>
                <li>
                  Our business or commercial purpose for collecting, selling, or
                  sharing your personal information
                </li>
                <li>
                  The categories of third parties with whom we share your
                  personal information
                </li>
                <li>
                  The specific pieces of personal information we collected about
                  you
                </li>
              </ul>

              <h4>2. Right to Delete</h4>
              <p>
                You have the right to request that we delete personal
                information we collected from you, subject to certain exceptions
                allowed by law.
              </p>

              <h4>3. Right to Correct</h4>
              <p>
                You have the right to request correction of inaccurate personal
                information we maintain about you.
              </p>

              <h4>4. Right to Opt-Out of Sale or Sharing</h4>
              <p>
                You have the right to direct us not to &quot;sell&quot; or
                &quot;share&quot; your personal information. Under California
                law:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>
                  &quot;Sale&quot; includes disclosing personal information for
                  monetary or other valuable consideration
                </li>
                <li>
                  &quot;Sharing&quot; includes disclosing personal information
                  for cross-context behavioral advertising
                </li>
              </ul>
              <p>
                <strong>
                  We may sell or share your personal information with
                  third-party lenders and marketing partners as described in our
                  Privacy Policy.
                </strong>
              </p>

              <h4>5. Right to Limit Use of Sensitive Personal Information</h4>
              <p>
                You have the right to limit our use of your sensitive personal
                information (such as Social Security Number, financial account
                information) to uses necessary to provide the services you
                request.
              </p>

              <h4>6. Right to Non-Discrimination</h4>
              <p>
                We will not discriminate against you for exercising your privacy
                rights.
              </p>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h3>Categories of Personal Information We Collect</h3>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse mb-6">
                  <thead>
                    <tr className="border-b border-border-subtle">
                      <th className="text-left p-3">Category</th>
                      <th className="text-left p-3">Examples</th>
                      <th className="text-center p-3">Collected</th>
                      <th className="text-center p-3">Disclosed</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-border-subtle">
                      <td className="p-3">Identifiers</td>
                      <td className="p-3">
                        Name, address, email, phone, SSN, IP address
                      </td>
                      <td className="text-center p-3">Yes</td>
                      <td className="text-center p-3">Yes</td>
                    </tr>
                    <tr className="border-b border-border-subtle">
                      <td className="p-3">Financial Information</td>
                      <td className="p-3">
                        Bank account, income, employment info
                      </td>
                      <td className="text-center p-3">Yes</td>
                      <td className="text-center p-3">Yes</td>
                    </tr>
                    <tr className="border-b border-border-subtle">
                      <td className="p-3">Commercial Information</td>
                      <td className="p-3">
                        Loan requests, products/services considered
                      </td>
                      <td className="text-center p-3">Yes</td>
                      <td className="text-center p-3">Yes</td>
                    </tr>
                    <tr className="border-b border-border-subtle">
                      <td className="p-3">Internet Activity</td>
                      <td className="p-3">
                        Browsing history, search history on our site
                      </td>
                      <td className="text-center p-3">Yes</td>
                      <td className="text-center p-3">Yes</td>
                    </tr>
                    <tr className="border-b border-border-subtle">
                      <td className="p-3">Geolocation</td>
                      <td className="p-3">Approximate location from IP address</td>
                      <td className="text-center p-3">Yes</td>
                      <td className="text-center p-3">Yes</td>
                    </tr>
                    <tr className="border-b border-border-subtle">
                      <td className="p-3">Inferences</td>
                      <td className="p-3">
                        Profiles reflecting preferences, creditworthiness
                      </td>
                      <td className="text-center p-3">Yes</td>
                      <td className="text-center p-3">Yes</td>
                    </tr>
                    <tr className="border-b border-border-subtle">
                      <td className="p-3">Sensitive Personal Information</td>
                      <td className="p-3">
                        SSN, driver&apos;s license, financial accounts
                      </td>
                      <td className="text-center p-3">Yes</td>
                      <td className="text-center p-3">Yes</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h3>Categories of Third Parties</h3>
              <p>We disclose personal information to:</p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>Third-party lenders and financial service providers</li>
                <li>Marketing and advertising partners</li>
                <li>Data analytics providers</li>
                <li>Service providers (IT, security, customer service)</li>
              </ul>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h3>Sources of Personal Information</h3>
              <p>We collect personal information from:</p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>You, when you submit a loan request form</li>
                <li>
                  Your devices, automatically through cookies and tracking
                  technologies
                </li>
                <li>Third-party data providers (for identity verification)</li>
              </ul>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h3>Business Purposes for Collection</h3>
              <p>We collect and use personal information to:</p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>Connect you with lenders who may offer title loan products</li>
                <li>Process and route your loan requests</li>
                <li>Verify your identity and prevent fraud</li>
                <li>Communicate with you about your request</li>
                <li>Improve our Website and services</li>
                <li>Comply with legal obligations</li>
              </ul>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h3>Retention Period</h3>
              <p>
                We retain personal information as long as necessary to fulfill
                the purposes described in our Privacy Policy, typically:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>
                  Active request data: Duration of request processing plus 7
                  years
                </li>
                <li>Marketing data: Until you opt out or request deletion</li>
                <li>Analytics data: 26 months</li>
              </ul>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h2>How to Submit a Privacy Request</h2>

              <h3>Methods to Submit</h3>
              <p>
                <strong>Email:</strong> {supportEmail}
              </p>
              <p>
                <strong>Online:</strong> Complete the request form below
              </p>

              <h3>Verification Process</h3>
              <p>
                To protect your privacy, we must verify your identity before
                processing your request. We may ask you to:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>
                  Confirm information we have on file (name, email, phone,
                  address)
                </li>
                <li>Provide additional identifying information</li>
                <li>Respond to a verification email or text</li>
              </ul>
              <p>
                For sensitive requests (such as specific pieces of personal
                information), we may require additional verification steps.
              </p>

              <h3>Authorized Agents</h3>
              <p>
                You may designate an authorized agent to submit requests on your
                behalf. We may require:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>Written authorization signed by you</li>
                <li>Verification of the agent&apos;s identity</li>
                <li>
                  Direct verification from you that you authorized the agent
                </li>
              </ul>

              <h3>Response Timeline</h3>
              <p>
                We will respond within 45 days. We may extend this by an
                additional 45 days if reasonably necessary (we will notify you
                of any extension).
              </p>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h2>Do Not Sell or Share My Personal Information</h2>

              <h3>What This Means</h3>
              <p>By submitting this request, you are directing us to:</p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>Stop selling your personal information to third parties</li>
                <li>
                  Stop sharing your personal information for cross-context
                  behavioral advertising
                </li>
              </ul>
              <p>
                <strong>Note:</strong> This does not prevent us from sharing
                your information with Service Providers when you submit a loan
                request—that sharing is necessary to provide the service you
                requested.
              </p>

              <h3>Limitations</h3>
              <p>
                Your opt-out request applies only to future sharing. Information
                already shared with third parties is subject to their privacy
                policies. You must contact those third parties directly to
                exercise your rights with them.
              </p>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h2>Privacy Rights Request Form</h2>
              <div className="card p-8">
                <form className="space-y-6">
                  <div>
                    <p className="font-semibold mb-3">
                      I am a: <span className="text-error">*</span>
                    </p>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="residence"
                          value="california"
                          className="text-accent-500"
                        />
                        <span>California Resident</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="residence"
                          value="other"
                          className="text-accent-500"
                        />
                        <span>Other State Resident</span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <p className="font-semibold mb-3">
                      Request Type: <span className="text-error">*</span>
                    </p>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          name="request_type"
                          value="do_not_sell"
                          className="text-accent-500"
                        />
                        <span>Do Not Sell or Share My Personal Information</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          name="request_type"
                          value="delete"
                          className="text-accent-500"
                        />
                        <span>Delete My Personal Information</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          name="request_type"
                          value="access"
                          className="text-accent-500"
                        />
                        <span>Access/Know My Personal Information</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          name="request_type"
                          value="correct"
                          className="text-accent-500"
                        />
                        <span>Correct My Personal Information</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          name="request_type"
                          value="limit_sensitive"
                          className="text-accent-500"
                        />
                        <span>Limit Use of Sensitive Personal Information</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          name="request_type"
                          value="portability"
                          className="text-accent-500"
                        />
                        <span>Data Portability (copy of my data)</span>
                      </label>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-semibold mb-2">
                        First Name <span className="text-error">*</span>
                      </label>
                      <input
                        type="text"
                        name="first_name"
                        required
                        className="w-full px-4 py-3 bg-bg-secondary border border-border-subtle rounded-lg focus:border-accent-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold mb-2">
                        Last Name <span className="text-error">*</span>
                      </label>
                      <input
                        type="text"
                        name="last_name"
                        required
                        className="w-full px-4 py-3 bg-bg-secondary border border-border-subtle rounded-lg focus:border-accent-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-semibold mb-2">
                        Email Address <span className="text-error">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        className="w-full px-4 py-3 bg-bg-secondary border border-border-subtle rounded-lg focus:border-accent-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold mb-2">
                        Phone Number <span className="text-error">*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        className="w-full px-4 py-3 bg-bg-secondary border border-border-subtle rounded-lg focus:border-accent-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold mb-2">
                      Street Address
                    </label>
                    <input
                      type="text"
                      name="address"
                      className="w-full px-4 py-3 bg-bg-secondary border border-border-subtle rounded-lg focus:border-accent-500 focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="col-span-2">
                      <label className="block font-semibold mb-2">City</label>
                      <input
                        type="text"
                        name="city"
                        className="w-full px-4 py-3 bg-bg-secondary border border-border-subtle rounded-lg focus:border-accent-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold mb-2">State</label>
                      <input
                        type="text"
                        name="state"
                        className="w-full px-4 py-3 bg-bg-secondary border border-border-subtle rounded-lg focus:border-accent-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold mb-2">ZIP Code</label>
                      <input
                        type="text"
                        name="zip"
                        className="w-full px-4 py-3 bg-bg-secondary border border-border-subtle rounded-lg focus:border-accent-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold mb-2">
                      Additional Verification (for Access/Deletion requests)
                    </label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm text-muted mb-2">
                          Last 4 digits of SSN (if previously provided)
                        </label>
                        <input
                          type="text"
                          name="ssn_last_4"
                          maxLength={4}
                          className="w-full px-4 py-3 bg-bg-secondary border border-border-subtle rounded-lg focus:border-accent-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-sm text-muted mb-2">
                          Date of Birth
                        </label>
                        <input
                          type="date"
                          name="dob"
                          className="w-full px-4 py-3 bg-bg-secondary border border-border-subtle rounded-lg focus:border-accent-500 focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold mb-2">
                      Additional Comments or Instructions
                    </label>
                    <textarea
                      name="comments"
                      rows={4}
                      className="w-full px-4 py-3 bg-bg-secondary border border-border-subtle rounded-lg focus:border-accent-500 focus:outline-none resize-none"
                    ></textarea>
                  </div>

                  <button type="submit" className="btn btn-primary btn-lg w-full">
                    Submit Request
                  </button>
                </form>
              </div>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h2>Contact Us</h2>
              <p>For questions about your privacy rights or this page:</p>
              <p>
                <strong>Email:</strong> {supportEmail}
              </p>
              <p>
                <strong>Website:</strong> directtitleloans.com
              </p>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h2>Changes to This Page</h2>
              <p>
                We may update this page to reflect changes in privacy laws or
                our practices. Check the &quot;Last Updated&quot; date for the
                most recent version.
              </p>
            </section>

            <hr className="border-border-subtle" />

            <p className="text-muted italic">
              This page was last updated on {lastUpdated}.
            </p>
          </div>
        </article>
      </div>
    </div>
  );
}
