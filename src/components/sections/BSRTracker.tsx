"use client";

import { useRef, useEffect, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useInView } from "framer-motion";
import {
  TrendingUp,
  TrendingDown,
  Bell,
  Package,
  ArrowUp,
  ChevronRight,
} from "lucide-react";
import { TrendSparkline } from "@/components/ui/TrendSparkline";

gsap.registerPlugin(ScrollTrigger);

// Sample data for demo
const bsrData = {
  productTitle:
    "Premium Stainless Steel Kitchen Knife Set - 8 Piece Professional Chef Knives with Block",
  currentBSR: 847,
  previousBSR: 4521,
  category: "Kitchen & Dining",
  subcategories: [
    { name: "Kitchen Knives", rank: 23 },
    { name: "Knife Sets", rank: 8 },
  ],
  trendData: [4521, 3892, 3156, 2489, 1847, 1456, 1123, 847],
  competitorBSR: 1234,
  alerts: [
    {
      type: "improvement",
      message: "Rank improved by 500+ positions",
      time: "2h ago",
    },
    {
      type: "competitor",
      message: "Competitor X dropped 200 ranks",
      time: "4h ago",
    },
  ],
};

export function BSRTracker() {
  const sectionRef = useRef<HTMLElement>(null);
  const rankRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [displayRank, setDisplayRank] = useState(4521);

  useGSAP(
    () => {
      // Header animation
      gsap.from(".bsr-header", {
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

      // Dashboard cards stagger
      gsap.from(".bsr-card", {
        scrollTrigger: {
          trigger: ".bsr-dashboard",
          start: "top 75%",
        },
        opacity: 0,
        y: 40,
        scale: 0.95,
        duration: 0.6,
        stagger: 0.15,
        ease: "power2.out",
        immediateRender: false,
      });
    },
    { scope: sectionRef },
  );

  // Animated rank counter
  useEffect(() => {
    if (isInView && rankRef.current) {
      const steps = [4521, 3892, 3156, 2489, 1847, 1456, 1123, 847];
      let currentStep = 0;

      const animateRank = () => {
        if (currentStep < steps.length) {
          // Animate to next step
          gsap.to(
            { value: displayRank },
            {
              value: steps[currentStep],
              duration: 0.3,
              ease: "power2.out",
              onUpdate: function () {
                setDisplayRank(Math.round(this.targets()[0].value));
              },
            },
          );
          currentStep++;
          setTimeout(animateRank, 400);
        }
      };

      const timeout = setTimeout(animateRank, 500);
      return () => clearTimeout(timeout);
    }
  }, [isInView]);

  const rankImprovement = bsrData.previousBSR - bsrData.currentBSR;
  const improvementPercent = Math.round(
    (rankImprovement / bsrData.previousBSR) * 100,
  );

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
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#FF9900]/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-[#FF9900]/3 rounded-full blur-[120px]" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              repeating-linear-gradient(
                0deg,
                transparent,
                transparent 40px,
                rgba(255, 153, 0, 0.02) 40px,
                rgba(255, 153, 0, 0.02) 41px
              ),
              repeating-linear-gradient(
                90deg,
                transparent,
                transparent 40px,
                rgba(255, 153, 0, 0.02) 40px,
                rgba(255, 153, 0, 0.02) 41px
              )
            `,
          }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-4">
        {/* Section header */}
        <div className="bsr-header text-center max-w-3xl mx-auto mb-16">
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1a1612] border border-[#FF9900]/20 mb-6"
            whileHover={{ scale: 1.05 }}
          >
            <TrendingUp className="w-4 h-4 text-[#0F6B3A]" />
            <span className="text-sm text-[#F5F0E6]/70">
              Product Ranking Visualization
            </span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Watch Your Products{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #FF9900 0%, #FBBF24 100%)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Climb the Rankings
            </span>
          </h2>

          <p className="text-lg text-[#F5F0E6]/70">
            Real-time BSR tracking with instant alerts, competitor monitoring,
            and historical trend analysis.
          </p>
        </div>

        {/* BSR Dashboard Preview */}
        <div className="bsr-dashboard max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Main Rank Card */}
            <div className="bsr-card lg:col-span-2">
              <div className="relative rounded-2xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#FF9900]/20 to-transparent" />
                <div className="relative bg-[#1a1612] border border-[#FF9900]/20 rounded-2xl p-6 lg:p-8">
                  {/* Product Header */}
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-16 h-16 rounded-xl bg-[#0a0a0a] border border-[#FF9900]/20 flex items-center justify-center flex-shrink-0">
                      <Package className="w-8 h-8 text-[#F5F0E6]/60" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-semibold text-white line-clamp-2 mb-1">
                        {bsrData.productTitle}
                      </h3>
                      <p className="text-sm text-[#F5F0E6]/60">
                        {bsrData.category}
                      </p>
                    </div>
                  </div>

                  {/* Main BSR Display */}
                  <div className="flex items-end justify-between mb-8">
                    <div>
                      <p className="text-sm text-[#F5F0E6]/60 mb-2">
                        Best Sellers Rank
                      </p>
                      <div className="flex items-baseline gap-3">
                        <span
                          ref={rankRef}
                          className="text-5xl lg:text-6xl font-bold text-white"
                        >
                          #{displayRank.toLocaleString()}
                        </span>
                        <motion.div
                          className="flex items-center gap-1 px-3 py-1 rounded-full bg-[#0F6B3A]/20 text-[#0F6B3A]"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={isInView ? { opacity: 1, scale: 1 } : {}}
                          transition={{ delay: 2.5 }}
                        >
                          <ArrowUp className="w-4 h-4" />
                          <span className="font-semibold">
                            {rankImprovement.toLocaleString()}
                          </span>
                        </motion.div>
                      </div>
                      <p className="text-sm text-[#0F6B3A] mt-2">
                        {improvementPercent}% improvement in 30 days
                      </p>
                    </div>

                    {/* Mini Sparkline */}
                    <div className="hidden sm:block">
                      <TrendSparkline
                        data={bsrData.trendData.map((v) => 5000 - v)}
                        width={160}
                        height={60}
                        color="#0F6B3A"
                      />
                      <p className="text-xs text-[#F5F0E6]/50 text-right mt-1">
                        30-day trend
                      </p>
                    </div>
                  </div>

                  {/* Subcategory Rankings */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    {bsrData.subcategories.map((sub, index) => (
                      <motion.div
                        key={sub.name}
                        className="flex items-center justify-between p-4 rounded-xl bg-[#0a0a0a] border border-[#FF9900]/10"
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 2.8 + index * 0.2 }}
                      >
                        <span className="text-sm text-[#F5F0E6]/70">
                          {sub.name}
                        </span>
                        <span className="text-lg font-bold text-[#FF9900]">
                          #{sub.rank}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Side Panel */}
            <div className="space-y-6">
              {/* Competitor Comparison */}
              <motion.div className="bsr-card" whileHover={{ y: -4 }}>
                <div className="bg-[#1a1612] border border-[#FF9900]/20 rounded-2xl p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-8 h-8 rounded-lg bg-[#FF9900]/20 flex items-center justify-center">
                      <TrendingDown className="w-4 h-4 text-[#FF9900]" />
                    </div>
                    <span className="text-sm font-medium text-[#F5F0E6]/70">
                      vs. Top Competitor
                    </span>
                  </div>
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-2xl font-bold text-white">
                      #{bsrData.competitorBSR.toLocaleString()}
                    </span>
                    <span className="text-sm text-[#0F6B3A]">
                      You&apos;re ahead!
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-[#0a0a0a] overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-[#FF9900] to-[#0F6B3A] rounded-full"
                      initial={{ width: 0 }}
                      animate={isInView ? { width: "68%" } : {}}
                      transition={{ delay: 1.5, duration: 1 }}
                    />
                  </div>
                  <p className="text-xs text-[#F5F0E6]/50 mt-2">
                    387 positions ahead
                  </p>
                </div>
              </motion.div>

              {/* Alert Feed */}
              <motion.div className="bsr-card" whileHover={{ y: -4 }}>
                <div className="bg-[#1a1612] border border-[#FF9900]/20 rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-[#FBBF24]/20 flex items-center justify-center">
                        <Bell className="w-4 h-4 text-[#FBBF24]" />
                      </div>
                      <span className="text-sm font-medium text-[#F5F0E6]/70">
                        Recent Alerts
                      </span>
                    </div>
                    <span className="text-xs text-[#FF9900]">View all</span>
                  </div>
                  <div className="space-y-3">
                    {bsrData.alerts.map((alert, index) => (
                      <motion.div
                        key={index}
                        className="flex items-start gap-3 p-3 rounded-lg bg-[#0a0a0a]"
                        initial={{ opacity: 0, y: 10 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 2 + index * 0.2 }}
                      >
                        <div
                          className={`w-2 h-2 rounded-full mt-1.5 ${
                            alert.type === "improvement"
                              ? "bg-[#0F6B3A]"
                              : "bg-[#FF9900]"
                          }`}
                        />
                        <div className="flex-1">
                          <p className="text-sm text-[#F5F0E6]/80">
                            {alert.message}
                          </p>
                          <p className="text-xs text-[#F5F0E6]/50">{alert.time}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* CTA */}
          <motion.div
            className="mt-8 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 3 }}
          >
            <a
              href="#waitlist"
              className="inline-flex items-center gap-2 text-[#FF9900] hover:text-[#FBBF24] transition-colors font-medium"
            >
              Track your products in real-time
              <ChevronRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
