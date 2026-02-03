import Link from "next/link";
import { TrendingUp, ArrowLeft } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | SellerRank",
  description:
    "SellerRank privacy policy - Learn how we collect, use, and protect your data.",
};

export default function PrivacyPage() {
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
        <h1 className="text-4xl font-bold text-white mb-4">Privacy Policy</h1>
        <p className="text-slate-400 mb-12">Last updated: January 26, 2026</p>

        <div className="prose prose-invert prose-slate max-w-none">
          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-white mb-4">
              1. Introduction
            </h2>
            <p className="text-slate-400 leading-relaxed mb-4">
              SellerRank (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is
              committed to protecting your privacy. This Privacy Policy explains
              how we collect, use, disclose, and safeguard your information when
              you use our Amazon marketplace optimization platform and related
              services.
            </p>
            <p className="text-slate-400 leading-relaxed">
              By using SellerRank, you agree to the collection and use of
              information in accordance with this policy. If you do not agree
              with the terms of this privacy policy, please do not access the
              site or use our services.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-white mb-4">
              2. Information We Collect
            </h2>

            <h3 className="text-xl font-medium text-white mb-3">
              2.1 Personal Information
            </h3>
            <p className="text-slate-400 leading-relaxed mb-4">
              We may collect personal information that you voluntarily provide
              when using our services, including:
            </p>
            <ul className="list-disc list-inside text-slate-400 space-y-2 mb-6">
              <li>
                Name and contact information (email address, phone number)
              </li>
              <li>
                Business information (company name, Amazon Seller Central
                credentials)
              </li>
              <li>
                Payment information (processed securely through third-party
                providers)
              </li>
              <li>Communication preferences and support inquiries</li>
            </ul>

            <h3 className="text-xl font-medium text-white mb-3">
              2.2 Amazon Data
            </h3>
            <p className="text-slate-400 leading-relaxed mb-4">
              To provide our marketplace optimization services, we access and
              process data from your Amazon Seller Central account, including:
            </p>
            <ul className="list-disc list-inside text-slate-400 space-y-2 mb-6">
              <li>Product listings and inventory data</li>
              <li>Sales and revenue information</li>
              <li>Order and fulfillment data</li>
              <li>Advertising campaign performance metrics</li>
              <li>Customer reviews and feedback (anonymized)</li>
            </ul>

            <h3 className="text-xl font-medium text-white mb-3">
              2.3 Automatically Collected Information
            </h3>
            <p className="text-slate-400 leading-relaxed">
              When you access our platform, we automatically collect certain
              information including IP address, browser type, device
              information, pages visited, and usage patterns through cookies and
              similar technologies.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-white mb-4">
              3. How We Use Your Information
            </h2>
            <p className="text-slate-400 leading-relaxed mb-4">
              We use the information we collect to:
            </p>
            <ul className="list-disc list-inside text-slate-400 space-y-2">
              <li>
                Provide, maintain, and improve our marketplace optimization
                services
              </li>
              <li>Process transactions and send related information</li>
              <li>
                Generate analytics, insights, and recommendations for your
                Amazon business
              </li>
              <li>Respond to your comments, questions, and support requests</li>
              <li>Send promotional communications (with your consent)</li>
              <li>
                Monitor and analyze usage trends to improve user experience
              </li>
              <li>
                Detect, prevent, and address technical issues and security
                threats
              </li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-white mb-4">
              4. Data Security
            </h2>
            <p className="text-slate-400 leading-relaxed mb-4">
              We implement industry-standard security measures to protect your
              information:
            </p>
            <ul className="list-disc list-inside text-slate-400 space-y-2">
              <li>256-bit SSL/TLS encryption for all data transmission</li>
              <li>SOC 2 Type II certified infrastructure</li>
              <li>Regular security audits and penetration testing</li>
              <li>Access controls and authentication protocols</li>
              <li>Encrypted data storage with regular backups</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-white mb-4">
              5. Data Sharing and Disclosure
            </h2>
            <p className="text-slate-400 leading-relaxed mb-4">
              We do not sell your personal information. We may share your
              information in the following circumstances:
            </p>
            <ul className="list-disc list-inside text-slate-400 space-y-2">
              <li>
                With service providers who assist in operating our platform
              </li>
              <li>
                To comply with legal obligations or respond to lawful requests
              </li>
              <li>To protect our rights, privacy, safety, or property</li>
              <li>
                In connection with a merger, acquisition, or sale of assets
              </li>
              <li>With your explicit consent</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-white mb-4">
              6. Your Rights
            </h2>
            <p className="text-slate-400 leading-relaxed mb-4">
              Depending on your location, you may have the following rights:
            </p>
            <ul className="list-disc list-inside text-slate-400 space-y-2">
              <li>Access and receive a copy of your personal data</li>
              <li>Rectify inaccurate personal data</li>
              <li>Request deletion of your personal data</li>
              <li>Object to or restrict processing of your data</li>
              <li>Data portability</li>
              <li>Withdraw consent at any time</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-white mb-4">
              7. Cookies and Tracking
            </h2>
            <p className="text-slate-400 leading-relaxed">
              We use cookies and similar tracking technologies to collect and
              track information and improve our services. You can instruct your
              browser to refuse all cookies or indicate when a cookie is being
              sent. However, some features of our service may not function
              properly without cookies.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-white mb-4">
              8. Data Retention
            </h2>
            <p className="text-slate-400 leading-relaxed">
              We retain your personal information for as long as your account is
              active or as needed to provide services. We will retain and use
              your information as necessary to comply with legal obligations,
              resolve disputes, and enforce our agreements.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-white mb-4">
              9. International Transfers
            </h2>
            <p className="text-slate-400 leading-relaxed">
              Your information may be transferred to and processed in countries
              other than your country of residence. We ensure appropriate
              safeguards are in place to protect your information in compliance
              with applicable data protection laws.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-white mb-4">
              10. Children&apos;s Privacy
            </h2>
            <p className="text-slate-400 leading-relaxed">
              Our services are not directed to individuals under 18. We do not
              knowingly collect personal information from children. If we become
              aware that we have collected personal information from a child, we
              will take steps to delete such information.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-white mb-4">
              11. Changes to This Policy
            </h2>
            <p className="text-slate-400 leading-relaxed">
              We may update this privacy policy from time to time. We will
              notify you of any changes by posting the new privacy policy on
              this page and updating the &quot;Last updated&quot; date. You are
              advised to review this policy periodically for any changes.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">
              12. Contact Us
            </h2>
            <p className="text-slate-400 leading-relaxed">
              If you have any questions about this Privacy Policy, please
              contact us at:
            </p>
            <div className="mt-4 p-6 rounded-xl bg-slate-900 border border-slate-800">
              <p className="text-white font-medium">SellerRank</p>
              <p className="text-slate-400">Email: privacy@sellerrank.io</p>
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
