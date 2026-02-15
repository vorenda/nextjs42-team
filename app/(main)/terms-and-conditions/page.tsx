import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Terms and Conditions | Direct Title Loans",
  description:
    "Terms and Conditions of Use for Direct Title Loans. Read our terms governing the use of our title loan services in California, Texas, and Washington.",
};

export default function TermsAndConditionsPage() {
  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Terms and Conditions" },
  ];

  const effectiveDate = "January 1, 2024";
  const lastUpdated = "February 15, 2026";
  const supportEmail = "support@directtitleloans.com";
  const disputeEmail = "disputes@directtitleloans.com";

  return (
    <div className="pt-24">
      <div className="container">
        <Breadcrumbs items={breadcrumbs} />
        <article className="section max-w-4xl mx-auto">
          <header className="mb-12">
            <h1>Terms and Conditions of Use</h1>
            <p className="text-muted">
              <strong>Effective Date:</strong> {effectiveDate}
            </p>
            <p className="text-muted">
              <strong>Last Updated:</strong> {lastUpdated}
            </p>
          </header>

          <div className="legal-content space-y-8">
            <p>
              These Terms and Conditions (&quot;Terms,&quot;
              &quot;Agreement&quot;) govern your use of Direct Title Loans
              (&quot;Website,&quot; &quot;Site,&quot; &quot;we,&quot;
              &quot;us,&quot; &quot;our&quot;) and all services provided through
              the Website (&quot;Service&quot;). By accessing or using this
              Website, you agree to be bound by these Terms and our{" "}
              <Link href="/privacy-policy">Privacy Policy</Link>.
            </p>

            <p>
              <strong>
                If you do not agree to these Terms, do not use this Website.
              </strong>
            </p>

            <hr className="border-border-subtle" />

            <section>
              <h2>1. Description of Service</h2>

              <h3>1.1 We Are Not a Lender</h3>
              <p>
                Direct Title Loans is{" "}
                <strong>not a lender, broker, or financial institution.</strong>{" "}
                We operate as a lead generator and marketing service. Our
                Website connects consumers seeking title loan products with
                third-party lenders and financial service providers
                (&quot;Service Providers&quot;) in our network.
              </p>
              <p>We do not:</p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>Make loans or extend credit</li>
                <li>Make credit decisions</li>
                <li>Set loan terms, rates, or fees</li>
                <li>Guarantee loan approval</li>
                <li>Act as your agent or representative</li>
              </ul>

              <h3>1.2 How the Service Works</h3>
              <p>When you submit a loan request form on our Website:</p>
              <ol className="list-decimal pl-6 mb-4 space-y-1">
                <li>
                  We collect your information as described in our Privacy Policy
                </li>
                <li>
                  We transmit your information to one or more Service Providers
                  in our network
                </li>
                <li>
                  Service Providers independently evaluate your request and may
                  contact you
                </li>
                <li>
                  Any loan transaction is solely between you and the Service
                  Provider
                </li>
              </ol>
              <p>
                <strong>
                  We may receive compensation from Service Providers for
                  connecting them with consumers.
                </strong>
              </p>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h2>2. Eligibility</h2>
              <p>To use this Website, you must:</p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>Be a legal resident of the United States</li>
                <li>
                  Be a resident of California, Texas, or Washington (our service
                  areas)
                </li>
                <li>Be at least 18 years of age</li>
                <li>Have a valid email address and phone number</li>
                <li>Own a vehicle with a clear title in your name</li>
                <li>Provide accurate and truthful information</li>
              </ul>
              <p>
                By using this Website, you represent and warrant that you meet
                all eligibility requirements.
              </p>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h2>3. Your Consent to Share Information</h2>

              <h3>3.1 Authorization to Share Personal Information</h3>
              <p>
                <strong>IMPORTANT:</strong> By submitting a loan request form,
                you expressly authorize us to share ALL information you
                provide—including your full Social Security Number, financial
                information, vehicle information, and employment information—with
                Service Providers in our network, whether or not you specifically
                selected them.
              </p>

              <h3>3.2 Authorization for Credit Reports</h3>
              <p>
                By submitting a loan request, you provide written instructions
                under the Fair Credit Reporting Act (FCRA) authorizing Service
                Providers to:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>
                  Obtain your credit report and credit score from one or more
                  credit reporting agencies (TransUnion, Experian, Equifax)
                </li>
                <li>
                  Verify your identity and information against national databases
                </li>
                <li>Evaluate your creditworthiness</li>
              </ul>
              <p>
                <strong>Credit inquiries may impact your credit score.</strong>
              </p>

              <h3>3.3 Information Retention by Service Providers</h3>
              <p>
                Service Providers may retain your information regardless of
                whether they offer you a loan. To stop communications from a
                Service Provider, you must contact them directly.
              </p>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h2>4. No Guarantee of Results</h2>
              <p>We do not guarantee that:</p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>You will be connected with any Service Provider</li>
                <li>Any Service Provider will offer you a title loan</li>
                <li>
                  You will receive any specific loan terms, rates, or amounts
                </li>
                <li>Rates offered are the best available in the market</li>
              </ul>
              <p>
                Loan approval, terms, and rates are determined solely by Service
                Providers based on your credit profile, income, vehicle value,
                and other factors.
              </p>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h2>5. Consent to Receive Communications</h2>

              <h3>5.1 Telephone Calls</h3>
              <p>
                By providing your telephone number, you provide{" "}
                <strong>express written consent</strong> for us and our Service
                Providers and marketing partners to contact you at that number
                using:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>Live telephone calls</li>
                <li>Auto-dialed calls</li>
                <li>Pre-recorded or artificial voice messages</li>
                <li>Telemarketing calls</li>
              </ul>
              <p>
                <strong>
                  This consent applies even if your number is listed on any
                  federal, state, or internal Do-Not-Call list.
                </strong>
              </p>

              <h3>5.2 SMS/Text Messages</h3>
              <p>
                By providing your mobile telephone number, you consent to receive
                SMS/text messages from us and our Service Providers and marketing
                partners, including:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>Informational messages about your loan request</li>
                <li>Marketing and promotional messages</li>
                <li>Auto-dialed text messages</li>
              </ul>
              <p>
                <strong>
                  Message frequency varies. Message and data rates may apply.
                </strong>{" "}
                Consult your mobile carrier&apos;s pricing plan.
              </p>

              <h3>5.3 How to Opt Out</h3>
              <p>You may revoke your consent at any time:</p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>
                  <strong>Text messages:</strong> Reply STOP to any message
                </li>
                <li>
                  <strong>Phone calls:</strong> Request removal when contacted,
                  or email {supportEmail}
                </li>
                <li>
                  <strong>Email:</strong> Click &quot;unsubscribe&quot; or email{" "}
                  {supportEmail}
                </li>
              </ul>
              <p>
                <strong>
                  Your consent to receive communications is not a condition of
                  purchasing any product or service.
                </strong>
              </p>

              <h3>5.4 Call Recording</h3>
              <p>
                Calls to and from us or our Service Providers may be monitored or
                recorded for quality assurance and training purposes.
              </p>

              <h3>5.5 Your Representations</h3>
              <p>
                By providing a telephone number, you represent and warrant that:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>You are the owner or authorized user of that number</li>
                <li>
                  You are authorized to consent to receiving calls and texts at
                  that number
                </li>
                <li>You will notify us promptly if your number changes</li>
              </ul>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h2>6. Electronic Communications and E-Consent</h2>

              <h3>6.1 Consent to Electronic Communications</h3>
              <p>
                By using this Website, you consent to receive communications from
                us electronically, including via email and notices posted on the
                Website. You agree that all agreements, notices, disclosures, and
                other communications provided electronically satisfy any legal
                requirement that such communications be in writing.
              </p>

              <h3>6.2 E-SIGN Act Disclosure</h3>
              <p>
                In accordance with the Electronic Signatures in Global and
                National Commerce Act (E-SIGN Act, 15 U.S.C. 7001), by submitting
                information through this Website, you:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>Consent to conduct business electronically</li>
                <li>
                  Agree to receive disclosures, notices, and documents in
                  electronic format
                </li>
                <li>
                  Acknowledge that electronic signatures and records have the
                  same legal effect as physical signatures and paper documents
                </li>
              </ul>
              <p>
                For complete information about electronic communications, please
                review our <Link href="/e-consent">E-Consent</Link> page.
              </p>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h2>7. Intellectual Property</h2>

              <h3>7.1 Our Content</h3>
              <p>
                All content on this Website—including text, graphics, logos,
                images, software, and compilation—is the property of Direct Title
                Loans or its licensors and is protected by copyright, trademark,
                and other intellectual property laws.
              </p>

              <h3>7.2 Limited License</h3>
              <p>
                We grant you a limited, non-exclusive, non-transferable license
                to access and use this Website for personal, non-commercial
                purposes. You may not:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>Copy, modify, or distribute Website content</li>
                <li>Use the Website for commercial purposes without permission</li>
                <li>Use data mining, robots, or similar data collection tools</li>
                <li>Frame or mirror any portion of the Website</li>
                <li>Remove any copyright or proprietary notices</li>
              </ul>

              <h3>7.3 Termination of License</h3>
              <p>
                We may terminate this license at any time for any reason. Upon
                termination, you must cease all use of the Website.
              </p>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h2>8. User Conduct</h2>
              <p>You agree not to:</p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>Provide false, misleading, or fraudulent information</li>
                <li>Use the Website for any unlawful purpose</li>
                <li>Interfere with or disrupt the Website or servers</li>
                <li>
                  Attempt to gain unauthorized access to any portion of the
                  Website
                </li>
                <li>
                  Use the Website to transmit viruses, malware, or harmful code
                </li>
                <li>Impersonate any person or entity</li>
                <li>Violate any applicable laws or regulations</li>
              </ul>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h2>9. Disclaimer of Warranties</h2>
              <p className="uppercase">
                <strong>
                  THE WEBSITE AND ALL CONTENT AND SERVICES ARE PROVIDED &quot;AS
                  IS&quot; AND &quot;AS AVAILABLE&quot; WITHOUT WARRANTIES OF ANY
                  KIND.
                </strong>
              </p>
              <p className="uppercase">
                TO THE FULLEST EXTENT PERMITTED BY LAW, WE DISCLAIM ALL
                WARRANTIES, EXPRESS OR IMPLIED, INCLUDING:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>IMPLIED WARRANTIES OF MERCHANTABILITY</li>
                <li>FITNESS FOR A PARTICULAR PURPOSE</li>
                <li>NON-INFRINGEMENT</li>
                <li>WARRANTIES ARISING FROM COURSE OF DEALING OR USAGE OF TRADE</li>
              </ul>
              <p className="uppercase">WE DO NOT WARRANT THAT:</p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>THE WEBSITE WILL BE UNINTERRUPTED OR ERROR-FREE</li>
                <li>DEFECTS WILL BE CORRECTED</li>
                <li>THE WEBSITE IS FREE OF VIRUSES OR HARMFUL COMPONENTS</li>
                <li>INFORMATION ON THE WEBSITE IS ACCURATE OR COMPLETE</li>
              </ul>
              <p className="uppercase">
                <strong>YOUR USE OF THE WEBSITE IS AT YOUR SOLE RISK.</strong>
              </p>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h2>10. Limitation of Liability</h2>
              <p className="uppercase">
                <strong>
                  TO THE FULLEST EXTENT PERMITTED BY LAW, WE SHALL NOT BE LIABLE
                  FOR ANY:
                </strong>
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>
                  DIRECT, INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR
                  PUNITIVE DAMAGES
                </li>
                <li>
                  LOSS OF PROFITS, DATA, USE, GOODWILL, OR OTHER INTANGIBLE
                  LOSSES
                </li>
                <li>
                  DAMAGES RESULTING FROM YOUR USE OF OR INABILITY TO USE THE
                  WEBSITE
                </li>
                <li>
                  DAMAGES RESULTING FROM ANY CONDUCT OR CONTENT OF THIRD PARTIES
                </li>
                <li>
                  DAMAGES RESULTING FROM UNAUTHORIZED ACCESS TO YOUR INFORMATION
                </li>
              </ul>
              <p className="uppercase">
                <strong>
                  THIS LIMITATION APPLIES REGARDLESS OF THE THEORY OF LIABILITY
                  (CONTRACT, TORT, STRICT LIABILITY, OR OTHERWISE) AND EVEN IF WE
                  HAVE BEEN ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.
                </strong>
              </p>
              <p>
                Some jurisdictions do not allow exclusion of certain warranties
                or limitation of liability. In such jurisdictions, our liability
                is limited to the maximum extent permitted by law.
              </p>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h2>11. Indemnification</h2>
              <p>
                You agree to indemnify, defend, and hold harmless Direct Title
                Loans, its officers, directors, employees, agents, and affiliates
                from and against any claims, liabilities, damages, losses, costs,
                and expenses (including reasonable attorneys&apos; fees) arising
                from or related to:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>Your use of the Website</li>
                <li>Your violation of these Terms</li>
                <li>Your violation of any third-party rights</li>
                <li>Your provision of inaccurate or false information</li>
                <li>
                  Your provision of a telephone number you do not own or are not
                  authorized to use
                </li>
              </ul>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h2>12. Dispute Resolution</h2>

              <h3>12.1 Agreement to Arbitrate</h3>
              <p>
                <strong>PLEASE READ THIS SECTION CAREFULLY. IT AFFECTS YOUR LEGAL
                RIGHTS.</strong>
              </p>
              <p>
                You and Direct Title Loans agree that any dispute, claim, or
                controversy arising out of or relating to these Terms, the
                Website, or the Service (&quot;Dispute&quot;) shall be resolved
                exclusively through <strong>binding individual arbitration</strong>{" "}
                rather than in court, except as provided below.
              </p>

              <h3>12.2 Class Action Waiver</h3>
              <p>
                <strong>
                  YOU AND WE AGREE TO WAIVE THE RIGHT TO PARTICIPATE IN A CLASS
                  ACTION, CLASS ARBITRATION, OR OTHER REPRESENTATIVE ACTION.
                </strong>
              </p>
              <p>
                All Disputes must be brought in your individual capacity, not as
                a plaintiff or class member in any purported class, collective,
                or representative proceeding.
              </p>

              <h3>12.3 Informal Resolution First</h3>
              <p>
                Before initiating arbitration, you agree to attempt informal
                resolution:
              </p>
              <ol className="list-decimal pl-6 mb-4 space-y-1">
                <li>Contact us at {disputeEmail} describing the Dispute</li>
                <li>We will attempt to resolve the Dispute within 30 days</li>
                <li>
                  If unresolved after 30 days, either party may initiate
                  arbitration
                </li>
              </ol>

              <h3>12.4 Small Claims Court Option</h3>
              <p>
                Either party may bring an individual action in small claims court
                if the Dispute qualifies and is brought within 30 days after the
                informal resolution period.
              </p>

              <h3>12.5 Arbitration Procedures</h3>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>
                  <strong>Administrator:</strong> American Arbitration
                  Association (AAA)
                </li>
                <li>
                  <strong>Rules:</strong> Commercial Arbitration Rules and
                  Consumer-Related Disputes Supplementary Procedures
                </li>
                <li>
                  <strong>Location:</strong> To be agreed upon by the parties
                </li>
                <li>
                  <strong>Arbitrator Authority:</strong> The arbitrator has
                  exclusive authority to resolve all Disputes, including
                  arbitrability
                </li>
                <li>
                  <strong>Governing Law:</strong> The Federal Arbitration Act (9
                  U.S.C. 1-16) governs interpretation and enforcement of this
                  arbitration agreement
                </li>
              </ul>

              <h3>12.6 Arbitration Fees</h3>
              <p>
                Each party is responsible for its own arbitration fees as
                determined by the arbitration administrator&apos;s rules. No
                award of attorneys&apos; fees shall be made.
              </p>

              <h3>12.7 Opt-Out Right</h3>
              <p>
                You may opt out of this arbitration agreement within 30 days of
                first using the Website by sending written notice to{" "}
                {disputeEmail} with:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>Your name and address</li>
                <li>A statement that you wish to opt out of arbitration</li>
                <li>Your signature</li>
              </ul>
              <p>
                If you opt out, you may pursue claims in court, but the class
                action waiver remains in effect.
              </p>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h2>13. Third-Party Websites and Services</h2>

              <h3>13.1 Links to Third Parties</h3>
              <p>
                This Website may contain links to third-party websites. We do not
                control these websites and are not responsible for their content,
                privacy practices, or availability.
              </p>

              <h3>13.2 Service Provider Relationships</h3>
              <p>
                Once we connect you with a Service Provider, your relationship
                with that Service Provider is governed by their terms and
                policies, not ours.{" "}
                <strong>
                  We are not responsible for any Service Provider&apos;s:
                </strong>
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>Acts or omissions</li>
                <li>Loan products, terms, or rates</li>
                <li>Decision to approve or deny your application</li>
                <li>Communications with you</li>
                <li>Privacy practices</li>
              </ul>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h2>14. Modifications to Terms</h2>
              <p>
                We reserve the right to modify these Terms at any time. Changes
                are effective immediately upon posting to the Website. The
                &quot;Last Updated&quot; date indicates when changes were made.
              </p>
              <p>
                Your continued use of the Website after modifications constitutes
                acceptance of the updated Terms. If you do not agree to changes,
                you must stop using the Website.
              </p>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h2>15. Modifications to Service</h2>
              <p>
                We may modify, suspend, or discontinue the Website or any part of
                the Service at any time, with or without notice. We are not
                liable to you or any third party for any modification,
                suspension, or discontinuation.
              </p>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h2>16. Termination</h2>
              <p>
                We may terminate or suspend your access to the Website at any
                time, for any reason, without notice. Upon termination:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-1">
                <li>Your license to use the Website is immediately revoked</li>
                <li>You must cease all use of Website content</li>
                <li>
                  Sections 9-12 (Disclaimers, Limitation of Liability,
                  Indemnification, Dispute Resolution) survive termination
                </li>
              </ul>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h2>17. Governing Law</h2>
              <p>
                These Terms are governed by the laws of the State of California,
                without regard to conflict of law principles, except that the
                Federal Arbitration Act governs the arbitration agreement.
              </p>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h2>18. Severability</h2>
              <p>
                If any provision of these Terms is found invalid or
                unenforceable, that provision shall be modified to the minimum
                extent necessary to make it enforceable, or severed if
                modification is not possible. All other provisions remain in full
                force and effect.
              </p>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h2>19. Entire Agreement</h2>
              <p>
                These Terms, together with our Privacy Policy and any other legal
                notices on the Website, constitute the entire agreement between
                you and us regarding the Website and supersede all prior
                agreements.
              </p>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h2>20. No Waiver</h2>
              <p>
                Our failure to enforce any provision of these Terms does not
                waive our right to enforce that provision or any other provision
                in the future.
              </p>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h2>21. Assignment</h2>
              <p>
                You may not assign or transfer these Terms or your rights
                hereunder. We may assign these Terms without restriction.
              </p>
            </section>

            <hr className="border-border-subtle" />

            <section>
              <h2>22. Contact Information</h2>
              <p>For questions about these Terms:</p>
              <p>
                <strong>Email:</strong> {supportEmail}
              </p>
              <p>
                <strong>Website:</strong> directtitleloans.com
              </p>
            </section>

            <hr className="border-border-subtle" />

            <p className="text-muted italic">
              These Terms and Conditions were last updated on {lastUpdated}.
            </p>
          </div>
        </article>
      </div>
    </div>
  );
}
