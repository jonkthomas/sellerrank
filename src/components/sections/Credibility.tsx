"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { Shield, Award, Zap, Lock } from "lucide-react";
import { CountUp } from "@/components/ui/CountUp";
import { stats } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

export function Credibility() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // Section entrance
      gsap.from(".credibility-content", {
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

      // Stats stagger
      gsap.from(".stat-card", {
        scrollTrigger: {
          trigger: ".stats-grid",
          start: "top 80%",
        },
        opacity: 0,
        y: 40,
        scale: 0.95,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
        immediateRender: false,
      });

      // Trust badges stagger
      gsap.from(".trust-badge", {
        scrollTrigger: {
          trigger: ".trust-badges",
          start: "top 85%",
        },
        opacity: 0,
        y: 30,
        duration: 0.5,
        stagger: 0.08,
        ease: "power2.out",
        immediateRender: false,
      });

      // Guarantee card
      gsap.from(".guarantee-card", {
        scrollTrigger: {
          trigger: ".guarantee-card",
          start: "top 85%",
        },
        opacity: 0,
        scale: 0.9,
        duration: 0.8,
        ease: "back.out(1.7)",
        immediateRender: false,
      });
    },
    { scope: sectionRef },
  );

  const trustBadges = [
    { icon: Shield, label: "SOC 2 Certified", color: "#FF9900" },
    { icon: Lock, label: "256-bit Encryption", color: "#FF9900" },
    { icon: Award, label: "Amazon Partner", color: "#FBBF24" },
    { icon: Zap, label: "99.7% Uptime SLA", color: "#0F6B3A" },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
      style={{ background: "#0a0a0a" }}
    >
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#FF9900]/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[#FF9900]/3 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 container mx-auto px-4">
        {/* Section header */}
        <div className="credibility-content text-center max-w-3xl mx-auto mb-16">
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1a1612] border border-[#FF9900]/20 mb-6"
            whileHover={{ scale: 1.05 }}
          >
            <span className="text-sm text-[#F5F0E6]/70">Proven Results</span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Trusted by{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #FF9900 0%, #FBBF24 100%)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Industry Leaders
            </span>
          </h2>

          <p className="text-lg text-[#F5F0E6]/70">
            Join thousands of Amazon sellers who have transformed their
            businesses with data-driven insights and intelligent automation.
          </p>
        </div>

        {/* Stats grid */}
        <div className="stats-grid grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-16">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="stat-card card-3d"
              whileHover={{ y: -5 }}
            >
              <div className="bg-[#1a1612] border border-[#FF9900]/10 rounded-2xl p-6 lg:p-8 text-center h-full hover:border-[#FF9900]/30 transition-colors">
                <div className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-2">
                  <span
                    style={{
                      background:
                        "linear-gradient(135deg, #FF9900 0%, #FBBF24 100%)",
                      backgroundClip: "text",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    <CountUp
                      end={stat.value}
                      prefix={stat.prefix || ""}
                      suffix={stat.suffix || ""}
                      decimals={stat.value % 1 !== 0 ? 1 : 0}
                    />
                  </span>
                </div>
                <p className="text-white font-semibold mb-1">{stat.label}</p>
                <p className="text-sm text-[#F5F0E6]/60">{stat.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust badges */}
        <div className="trust-badges flex flex-wrap justify-center gap-4 lg:gap-6 mb-16">
          {trustBadges.map((badge) => (
            <motion.div
              key={badge.label}
              className="trust-badge"
              whileHover={{ scale: 1.05, y: -2 }}
            >
              <div className="flex items-center gap-3 px-5 py-3 rounded-full bg-[#1a1612] border border-[#FF9900]/20">
                <badge.icon
                  className="w-5 h-5"
                  style={{ color: badge.color }}
                />
                <span className="text-sm font-medium text-[#F5F0E6]/80">
                  {badge.label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Guarantee card */}
        <motion.div
          className="guarantee-card max-w-2xl mx-auto"
          whileHover={{ scale: 1.02 }}
        >
          <div className="relative rounded-3xl overflow-hidden">
            {/* Animated border */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#FF9900] via-[#FBBF24] to-[#FF9900] animate-gradient" />

            <div className="relative m-[2px] rounded-[22px] bg-[#111111] p-8 lg:p-10">
              <div className="flex flex-col lg:flex-row items-center gap-6 text-center lg:text-left">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#FF9900] to-[#FBBF24] flex items-center justify-center flex-shrink-0">
                  <Shield className="w-10 h-10 text-white" />
                </div>

                <div className="flex-1">
                  <h3 className="text-xl lg:text-2xl font-bold text-white mb-2">
                    30-Day Money-Back Guarantee
                  </h3>
                  <p className="text-[#F5F0E6]/60">
                    Try SellerRank risk-free. If you don&apos;t see measurable
                    improvements in your Amazon business within 30 days,
                    we&apos;ll refund every penny. No questions asked.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
