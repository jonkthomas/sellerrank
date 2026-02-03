"use client";

import Link from "next/link";
import { TrendingUp, Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      {/* Header */}
      <header className="border-b border-slate-800">
        <div className="container mx-auto px-4 py-4">
          <Link href="/" className="flex items-center gap-2 group w-fit">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#F97316] to-[#FBBF24] p-0.5 group-hover:shadow-[0_0_30px_rgba(249,115,22,0.5)] transition-shadow duration-300">
              <div className="w-full h-full rounded-[10px] bg-slate-950 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-[#F97316]" />
              </div>
            </div>
            <span className="text-xl font-bold text-white">
              Seller<span className="text-[#F97316]">Rank</span>
            </span>
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 flex items-center justify-center px-4">
        <div className="text-center max-w-lg">
          {/* 404 graphic */}
          <div className="relative mb-8">
            <div className="text-[150px] sm:text-[200px] font-bold leading-none gradient-text-animated opacity-20">
              404
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-[#F97316] to-[#FBBF24] flex items-center justify-center">
                <TrendingUp className="w-12 h-12 text-white" />
              </div>
            </div>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Page Not Found
          </h1>

          <p className="text-lg text-slate-400 mb-8">
            Looks like this page went off to find better margins elsewhere.
            Let&apos;s get you back on track.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#F97316] to-[#EA580C] text-white font-semibold hover:shadow-[0_10px_40px_rgba(249,115,22,0.4)] transition-all duration-300"
            >
              <Home className="w-5 h-5" />
              Go Home
            </Link>

            <button
              onClick={() => window.history.back()}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-slate-700 text-slate-300 font-semibold hover:border-slate-600 hover:text-white transition-all duration-300"
            >
              <ArrowLeft className="w-5 h-5" />
              Go Back
            </button>
          </div>

          {/* Helpful links */}
          <div className="mt-12 pt-8 border-t border-slate-800">
            <p className="text-sm text-slate-500 mb-4">
              Maybe you were looking for:
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <Link
                href="/#features"
                className="text-[#F97316] hover:underline"
              >
                Features
              </Link>
              <Link href="/#pricing" className="text-[#F97316] hover:underline">
                Pricing
              </Link>
              <Link
                href="/#testimonials"
                className="text-[#F97316] hover:underline"
              >
                Testimonials
              </Link>
              <Link href="/#faq" className="text-[#F97316] hover:underline">
                FAQ
              </Link>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-6">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} SellerRank. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
