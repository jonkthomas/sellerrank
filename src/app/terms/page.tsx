import Link from "next/link";
import { TrendingUp, ArrowLeft } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | SellerRank",
  description:
    "SellerRank terms of service - Read our terms and conditions for using our platform.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#F97316] to-[#FBBF24] p-0.5 group-hover:shadow-[0_0_30px_rgba(249,115,22,0.5)] transition-shadow duration-300">
                <div className="w-full h-full rounded-[10px] bg-slate-950 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-[#F97316]" />
                </div>
              </div>
              <span className="text-xl font-bold text-white">
                Seller<span className="text-[#F97316]">Rank</span>
              </span>
            </Link>
            <Link
              href="/"
              className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="container mx-auto px-4 py-16 max-w-4xl">
        <h1 className="text-4xl font-bold text-white mb-4">Terms of Service</h1>
        <p className="text-slate-400 mb-12">Last updated: January 26, 2026</p>

        <div className="prose prose-invert prose-slate max-w-none">
          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-white mb-4">
              1. Agreement to Terms
            </h2>
            <p className="text-slate-400 leading-relaxed mb-4">
              Welcome to SellerRank. These Terms of Service (&quot;Terms&quot;)
              govern your access to and use of our Amazon marketplace
              optimization platform, including our website, applications, and
              related services (collectively, the &quot;Service&quot;).
            </p>
            <p className="text-slate-400 leading-relaxed">
              By accessing or using the Service, you agree to be bound by these
              Terms. If you disagree with any part of these terms, you may not
              access the Service. These Terms apply to all visitors, users, and
              others who access or use the Service.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-white mb-4">
              2. Description of Service
            </h2>
            <p className="text-slate-400 leading-relaxed mb-4">
              SellerRank provides Amazon marketplace optimization tools and
              services, including but not limited to:
            </p>
            <ul className="list-disc list-inside text-slate-400 space-y-2">
              <li>Intelligent repricing algorithms and automation</li>
              <li>Inventory forecasting and management tools</li>
              <li>Profit analytics and financial reporting</li>
              <li>Listing optimization recommendations</li>
              <li>Multi-marketplace management capabilities</li>
              <li>Competitor intelligence and monitoring</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-white mb-4">
              3. Account Registration
            </h2>
            <p className="text-slate-400 leading-relaxed mb-4">
              To use certain features of the Service, you must register for an
              account. When you register, you agree to:
            </p>
            <ul className="list-disc list-inside text-slate-400 space-y-2 mb-4">
              <li>Provide accurate, current, and complete information</li>
              <li>Maintain and update your information as needed</li>
              <li>Keep your password secure and confidential</li>
              <li>Be responsible for all activities under your account</li>
              <li>Notify us immediately of any unauthorized access</li>
            </ul>
            <p className="text-slate-400 leading-relaxed">
              You must be at least 18 years old to create an account. By
              creating an account, you represent that you are at least 18 years
              of age and have the legal capacity to enter into these Terms.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-white mb-4">
              4. Amazon Seller Central Integration
            </h2>
            <p className="text-slate-400 leading-relaxed mb-4">
              To use our services, you must connect your Amazon Seller Central
              account. By doing so, you:
            </p>
            <ul className="list-disc list-inside text-slate-400 space-y-2">
              <li>
                Authorize us to access and use your Amazon Seller Central data
              </li>
              <li>Confirm you have the authority to grant such access</li>
              <li>Agree to comply with Amazon&apos;s Terms of Service</li>
              <li>Understand that we are not affiliated with Amazon</li>
              <li>
                Accept responsibility for maintaining valid Amazon credentials
              </li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-white mb-4">
              5. Subscription and Payments
            </h2>

            <h3 className="text-xl font-medium text-white mb-3">5.1 Billing</h3>
            <p className="text-slate-400 leading-relaxed mb-4">
              Paid subscriptions are billed in advance on a monthly or annual
              basis. You authorize us to charge your payment method for all fees
              incurred. All fees are non-refundable except as expressly stated
              in our refund policy.
            </p>

            <h3 className="text-xl font-medium text-white mb-3">
              5.2 Free Trial
            </h3>
            <p className="text-slate-400 leading-relaxed mb-4">
              We may offer a free trial period. At the end of the trial, your
              account will automatically convert to a paid subscription unless
              you cancel before the trial ends.
            </p>

            <h3 className="text-xl font-medium text-white mb-3">
              5.3 Refund Policy
            </h3>
            <p className="text-slate-400 leading-relaxed">
              We offer a 30-day money-back guarantee for first-time subscribers.
              If you are not satisfied with our Service within the first 30 days
              of your paid subscription, contact us for a full refund. This
              guarantee applies only to the first subscription period.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-white mb-4">
              6. Acceptable Use
            </h2>
            <p className="text-slate-400 leading-relaxed mb-4">
              You agree not to use the Service to:
            </p>
            <ul className="list-disc list-inside text-slate-400 space-y-2">
              <li>Violate any laws or regulations</li>
              <li>Infringe on intellectual property rights</li>
              <li>Transmit malware or harmful code</li>
              <li>Attempt to gain unauthorized access to our systems</li>
              <li>Interfere with or disrupt the Service</li>
              <li>Engage in any activity that could harm other users</li>
              <li>Use the Service for any fraudulent purpose</li>
              <li>Violate Amazon&apos;s Terms of Service or policies</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-white mb-4">
              7. Intellectual Property
            </h2>
            <p className="text-slate-400 leading-relaxed mb-4">
              The Service and its original content, features, and functionality
              are owned by SellerRank and are protected by international
              copyright, trademark, patent, trade secret, and other intellectual
              property laws.
            </p>
            <p className="text-slate-400 leading-relaxed">
              You retain ownership of any data you provide to the Service. By
              using the Service, you grant us a limited license to use, process,
              and store your data solely for the purpose of providing the
              Service.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-white mb-4">
              8. Disclaimer of Warranties
            </h2>
            <p className="text-slate-400 leading-relaxed mb-4">
              THE SERVICE IS PROVIDED &quot;AS IS&quot; AND &quot;AS
              AVAILABLE&quot; WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR
              IMPLIED. WE DO NOT GUARANTEE THAT:
            </p>
            <ul className="list-disc list-inside text-slate-400 space-y-2">
              <li>The Service will be uninterrupted or error-free</li>
              <li>
                Results obtained from the Service will be accurate or reliable
              </li>
              <li>The Service will meet your specific requirements</li>
              <li>Any errors in the Service will be corrected</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-white mb-4">
              9. Limitation of Liability
            </h2>
            <p className="text-slate-400 leading-relaxed">
              TO THE MAXIMUM EXTENT PERMITTED BY LAW, SELLERRANK SHALL NOT BE
              LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR
              PUNITIVE DAMAGES, INCLUDING BUT NOT LIMITED TO LOSS OF PROFITS,
              DATA, OR BUSINESS OPPORTUNITIES, REGARDLESS OF WHETHER WE WERE
              ADVISED OF THE POSSIBILITY OF SUCH DAMAGES. OUR TOTAL LIABILITY
              SHALL NOT EXCEED THE AMOUNT YOU PAID US IN THE TWELVE MONTHS
              PRECEDING THE CLAIM.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-white mb-4">
              10. Indemnification
            </h2>
            <p className="text-slate-400 leading-relaxed">
              You agree to indemnify and hold harmless SellerRank and its
              officers, directors, employees, and agents from any claims,
              damages, losses, liabilities, costs, and expenses (including
              reasonable attorney&apos;s fees) arising from your use of the
              Service or violation of these Terms.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-white mb-4">
              11. Termination
            </h2>
            <p className="text-slate-400 leading-relaxed mb-4">
              We may terminate or suspend your account and access to the Service
              immediately, without prior notice, for any reason, including if
              you breach these Terms. Upon termination:
            </p>
            <ul className="list-disc list-inside text-slate-400 space-y-2">
              <li>Your right to use the Service will immediately cease</li>
              <li>We may delete your account and associated data</li>
              <li>
                All provisions that should survive termination will remain in
                effect
              </li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-white mb-4">
              12. Changes to Terms
            </h2>
            <p className="text-slate-400 leading-relaxed">
              We reserve the right to modify these Terms at any time. We will
              provide notice of material changes by updating the &quot;Last
              updated&quot; date and, where appropriate, notifying you via email
              or through the Service. Your continued use of the Service after
              such changes constitutes acceptance of the new Terms.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-white mb-4">
              13. Governing Law
            </h2>
            <p className="text-slate-400 leading-relaxed">
              These Terms shall be governed by and construed in accordance with
              the laws of the State of Delaware, United States, without regard
              to its conflict of law provisions. Any disputes arising under
              these Terms shall be resolved in the state or federal courts
              located in Delaware.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-white mb-4">
              14. Severability
            </h2>
            <p className="text-slate-400 leading-relaxed">
              If any provision of these Terms is found to be unenforceable or
              invalid, that provision will be limited or eliminated to the
              minimum extent necessary so that these Terms will otherwise remain
              in full force and effect.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">
              15. Contact Us
            </h2>
            <p className="text-slate-400 leading-relaxed">
              If you have any questions about these Terms of Service, please
              contact us at:
            </p>
            <div className="mt-4 p-6 rounded-xl bg-slate-900 border border-slate-800">
              <p className="text-white font-medium">SellerRank</p>
              <p className="text-slate-400">Email: legal@sellerrank.io</p>
              <p className="text-slate-400">Website: https://sellerrank.io</p>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} SellerRank. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
