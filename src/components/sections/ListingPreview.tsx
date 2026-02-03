"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  Package,
  CheckCircle2,
  AlertCircle,
  Lightbulb,
  Smartphone,
  Monitor,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { StarRating } from "@/components/ui/StarRating";
import { PrimeTag } from "@/components/ui/PrimeTag";
import { ListingScore } from "@/components/ui/ListingScore";

gsap.registerPlugin(ScrollTrigger);

// Sample listing data
const listingData = {
  title:
    "Premium Stainless Steel Kitchen Knife Set - 8 Piece Professional Chef Knives with Ergonomic Handles and Premium Knife Block",
  titleScore: 92,
  optimizedKeywords: [
    "kitchen knife set",
    "professional chef knives",
    "stainless steel",
  ],
  missingKeywords: ["german steel", "dishwasher safe"],
  price: 89.99,
  originalPrice: 129.99,
  rating: 4.7,
  reviewCount: 2847,
  isPrime: true,
  bullets: [
    {
      text: "PREMIUM GERMAN STAINLESS STEEL - Crafted from high-carbon German steel for exceptional durability and edge retention",
      score: 95,
      hasKeyword: true,
    },
    {
      text: "8-PIECE COMPLETE SET - Includes chef's knife, bread knife, carving knife, utility knife, paring knife, and kitchen shears",
      score: 88,
      hasKeyword: true,
    },
    {
      text: "ERGONOMIC HANDLES - Triple-riveted handles provide secure grip and balance for precise cutting",
      score: 75,
      hasKeyword: false,
    },
    {
      text: "ELEGANT KNIFE BLOCK - Beautiful acacia wood block keeps knives organized and protected",
      score: 82,
      hasKeyword: true,
    },
    {
      text: "LIFETIME WARRANTY - We stand behind our products with a lifetime satisfaction guarantee",
      score: 70,
      hasKeyword: false,
    },
  ],
  overallScore: 87,
  suggestions: [
    "Add 'dishwasher safe' to bullet points if applicable",
    "Include dimensions in product description",
    "Add comparison chart with competitors",
  ],
};

export function ListingPreview() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [viewMode, setViewMode] = useState<"desktop" | "mobile">("desktop");
  const [showSuggestions, setShowSuggestions] = useState(false);

  useGSAP(
    () => {
      // Header animation
      gsap.from(".listing-header", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
        opacity: 0,
        y: 60,
        duration: 0.8,
        ease: "power3.out",
        immediateRender: false,
      });

      // Preview card animation
      gsap.from(".listing-preview-card", {
        scrollTrigger: {
          trigger: ".listing-preview-card",
          start: "top 75%",
        },
        opacity: 0,
        y: 40,
        scale: 0.98,
        duration: 0.8,
        ease: "power2.out",
        immediateRender: false,
      });

      // Sidebar cards stagger
      gsap.from(".listing-sidebar-card", {
        scrollTrigger: {
          trigger: ".listing-sidebar",
          start: "top 75%",
        },
        opacity: 0,
        x: 30,
        duration: 0.6,
        stagger: 0.15,
        ease: "power2.out",
        immediateRender: false,
      });
    },
    { scope: sectionRef },
  );

  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-[#0F6B3A]";
    if (score >= 70) return "text-[#FBBF24]";
    return "text-red-400";
  };

  const getScoreBg = (score: number) => {
    if (score >= 90) return "bg-[#0F6B3A]/20";
    if (score >= 70) return "bg-[#FBBF24]/20";
    return "bg-red-500/20";
  };

  return (
    <section
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #0a0a0a 0%, #111111 50%, #0a0a0a 100%)",
      }}
    >
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-[#FF9900]/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-[#FF9900]/3 rounded-full blur-[120px]" />
        {/* Dot pattern */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `radial-gradient(rgba(255, 153, 0, 0.15) 1px, transparent 1px)`,
            backgroundSize: "24px 24px",
          }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-4">
        {/* Section header */}
        <div className="listing-header text-center max-w-3xl mx-auto mb-16">
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1a1612] border border-[#FF9900]/20 mb-6"
            whileHover={{ scale: 1.05 }}
          >
            <Package className="w-4 h-4 text-[#FF9900]" />
            <span className="text-sm text-[#F5F0E6]/70">
              Listing Optimization Preview
            </span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            See Your Listing Through{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #FF9900 0%, #FBBF24 100%)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Amazon&apos;s Eyes
            </span>
          </h2>

          <p className="text-lg text-[#F5F0E6]/70">
            Get instant feedback on your product listings with keyword analysis,
            quality scoring, and optimization suggestions.
          </p>
        </div>

        {/* Main content */}
        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Listing Preview */}
          <div className="lg:col-span-2 listing-preview-card">
            <div className="relative rounded-2xl overflow-hidden">
              {/* Top bar */}
              <div className="flex items-center justify-between px-4 py-3 bg-[#232F3E] border-b border-[#3B4859]">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-[#0F6B3A]" />
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setViewMode("desktop")}
                    className={`p-2 rounded-lg transition-colors ${
                      viewMode === "desktop"
                        ? "bg-white/10 text-white"
                        : "text-[#F5F0E6]/60 hover:text-white"
                    }`}
                  >
                    <Monitor className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode("mobile")}
                    className={`p-2 rounded-lg transition-colors ${
                      viewMode === "mobile"
                        ? "bg-white/10 text-white"
                        : "text-[#F5F0E6]/60 hover:text-white"
                    }`}
                  >
                    <Smartphone className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Preview content */}
              <div
                className={`bg-white p-6 ${viewMode === "mobile" ? "max-w-sm mx-auto" : ""}`}
              >
                <div
                  className={`flex gap-6 ${viewMode === "mobile" ? "flex-col" : ""}`}
                >
                  {/* Product image */}
                  <div
                    className={`flex-shrink-0 ${viewMode === "mobile" ? "w-full" : "w-48"}`}
                  >
                    <div className="aspect-square rounded-lg bg-gradient-to-br from-slate-200 to-slate-300 flex items-center justify-center">
                      <Package className="w-16 h-16 text-slate-400" />
                    </div>
                    {/* Image gallery dots */}
                    <div className="flex justify-center gap-1 mt-2">
                      {[...Array(5)].map((_, i) => (
                        <div
                          key={i}
                          className={`w-2 h-2 rounded-full ${i === 0 ? "bg-[#FF9900]" : "bg-slate-300"}`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Product info */}
                  <div className="flex-1">
                    {/* Title with score */}
                    <div className="mb-3">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h3 className="text-sm font-medium text-slate-800 leading-tight">
                          {listingData.title}
                        </h3>
                        <motion.div
                          className={`flex-shrink-0 px-2 py-0.5 rounded text-xs font-semibold ${getScoreBg(listingData.titleScore)} ${getScoreColor(listingData.titleScore)}`}
                          initial={{ scale: 0 }}
                          animate={isInView ? { scale: 1 } : {}}
                          transition={{ delay: 0.5, type: "spring" }}
                        >
                          {listingData.titleScore}
                        </motion.div>
                      </div>
                      {/* Keyword highlights */}
                      <div className="flex flex-wrap gap-1 mt-1">
                        {listingData.optimizedKeywords.map((keyword) => (
                          <span
                            key={keyword}
                            className="text-xs px-1.5 py-0.5 rounded bg-[#0F6B3A]/10 text-[#0F6B3A]"
                          >
                            {keyword}
                          </span>
                        ))}
                        {listingData.missingKeywords.map((keyword) => (
                          <span
                            key={keyword}
                            className="text-xs px-1.5 py-0.5 rounded bg-red-100 text-red-700 line-through"
                          >
                            {keyword}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Rating */}
                    <div className="flex items-center gap-2 mb-3">
                      <StarRating rating={listingData.rating} size="sm" />
                      <span className="text-xs text-blue-600 hover:text-blue-800 hover:underline cursor-pointer">
                        {listingData.reviewCount.toLocaleString()} ratings
                      </span>
                    </div>

                    {/* Price */}
                    <div className="flex items-baseline gap-2 mb-3">
                      <span className="text-2xl font-bold text-slate-900">
                        ${listingData.price}
                      </span>
                      <span className="text-sm text-slate-500 line-through">
                        ${listingData.originalPrice}
                      </span>
                      {listingData.isPrime && <PrimeTag variant="badge" />}
                    </div>

                    {/* Bullet points */}
                    <ul className="space-y-2 text-sm text-slate-700">
                      {listingData.bullets.map((bullet, index) => (
                        <motion.li
                          key={index}
                          className="flex items-start gap-2"
                          initial={{ opacity: 0, x: -10 }}
                          animate={isInView ? { opacity: 1, x: 0 } : {}}
                          transition={{ delay: 0.8 + index * 0.1 }}
                        >
                          <span
                            className={`flex-shrink-0 w-4 h-4 rounded-full flex items-center justify-center text-xs font-bold mt-0.5 ${getScoreBg(bullet.score)} ${getScoreColor(bullet.score)}`}
                          >
                            {bullet.hasKeyword ? (
                              <CheckCircle2 className="w-3 h-3" />
                            ) : (
                              <AlertCircle className="w-3 h-3" />
                            )}
                          </span>
                          <span
                            className={
                              bullet.hasKeyword ? "" : "text-slate-500"
                            }
                          >
                            {bullet.text}
                          </span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="listing-sidebar space-y-6">
            {/* Overall Score */}
            <motion.div
              className="listing-sidebar-card bg-[#1a1612] border border-[#FF9900]/10 rounded-2xl p-6 hover:border-[#FF9900]/30 transition-colors"
              whileHover={{ y: -4 }}
            >
              <h3 className="text-lg font-semibold text-white mb-4">
                Listing Score
              </h3>
              <div className="flex justify-center">
                <ListingScore score={listingData.overallScore} size="lg" />
              </div>
              <p className="text-sm text-[#F5F0E6]/60 text-center mt-4">
                Your listing is performing above average
              </p>
            </motion.div>

            {/* Optimization Suggestions */}
            <motion.div
              className="listing-sidebar-card bg-[#1a1612] border border-[#FF9900]/10 rounded-2xl p-6 hover:border-[#FF9900]/30 transition-colors"
              whileHover={{ y: -4 }}
            >
              <button
                onClick={() => setShowSuggestions(!showSuggestions)}
                className="w-full flex items-center justify-between mb-4"
              >
                <div className="flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-[#FBBF24]" />
                  <h3 className="text-lg font-semibold text-white">
                    Suggestions
                  </h3>
                </div>
                <motion.div
                  animate={{ rotate: showSuggestions ? 90 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronRight className="w-5 h-5 text-[#F5F0E6]/60" />
                </motion.div>
              </button>

              <AnimatePresence>
                {showSuggestions && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <ul className="space-y-3">
                      {listingData.suggestions.map((suggestion, index) => (
                        <motion.li
                          key={index}
                          className="flex items-start gap-3 p-3 rounded-lg bg-[#0a0a0a]"
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                        >
                          <Sparkles className="w-4 h-4 text-[#FBBF24] flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-[#F5F0E6]/70">
                            {suggestion}
                          </span>
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>

              {!showSuggestions && (
                <p className="text-sm text-[#F5F0E6]/60">
                  {listingData.suggestions.length} optimization tips available
                </p>
              )}
            </motion.div>

            {/* CTA */}
            <a
              href="#waitlist"
              className="block w-full py-3 text-center rounded-xl text-[#0F1111] font-semibold hover:shadow-[0_10px_40px_rgba(255,153,0,0.4)] transition-shadow"
              style={{
                background: "linear-gradient(180deg, #FFD814 0%, #FF9900 100%)",
              }}
            >
              Optimize Your Listings
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
