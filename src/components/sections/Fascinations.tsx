"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { CheckCircle2, Sparkles } from "lucide-react";
import { fascinations } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

export function Fascinations() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // Header
      gsap.from(".fascinations-header", {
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

      // Fascination items
      gsap.from(".fascination-item", {
        scrollTrigger: {
          trigger: ".fascinations-grid",
          start: "top 75%",
        },
        opacity: 0,
        x: -30,
        duration: 0.5,
        stagger: {
          amount: 1.2,
          from: "start",
        },
        ease: "power2.out",
        immediateRender: false,
      });

      // CTA section
      gsap.from(".fascinations-cta", {
        scrollTrigger: {
          trigger: ".fascinations-cta",
          start: "top 85%",
        },
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: "power2.out",
        immediateRender: false,
      });
    },
    { scope: sectionRef },
  );

  // Split fascinations into columns
  const midPoint = Math.ceil(fascinations.length / 2);
  const column1 = fascinations.slice(0, midPoint);
  const column2 = fascinations.slice(midPoint);

  return (
    <section
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #0a0a0a 0%, #111111 50%, #0a0a0a 100%)",
      }}
    >
      {/* Background */}
      <div className="absolute inset-0">
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-30"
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
        <div className="absolute top-1/4 left-0 w-[400px] h-[400px] bg-[#FF9900]/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px] bg-[#FF9900]/3 rounded-full blur-[150px]" />
      </div>

      <div className="relative z-10 container mx-auto px-4">
        {/* Header */}
        <div className="fascinations-header text-center max-w-3xl mx-auto mb-16">
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1a1612] border border-[#FF9900]/20 mb-6"
            whileHover={{ scale: 1.05 }}
          >
            <Sparkles className="w-4 h-4 text-[#FBBF24]" />
            <span className="text-sm text-[#F5F0E6]/70">
              What You&apos;ll Discover
            </span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Inside the{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #FF9900 0%, #FBBF24 100%)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              SellerRank Platform
            </span>
          </h2>

          <p className="text-lg text-[#F5F0E6]/70">
            Discover the strategies and insights that separate 7-figure Amazon
            sellers from everyone else.
          </p>
        </div>

        {/* Two-column fascinations grid */}
        <div className="fascinations-grid grid lg:grid-cols-2 gap-x-8 gap-y-0 max-w-5xl mx-auto mb-16">
          {/* Column 1 */}
          <div className="space-y-4">
            {column1.map((fascination, index) => (
              <motion.div
                key={index}
                className="fascination-item group"
                whileHover={{ x: 8 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-[#1a1612] border border-transparent hover:border-[#FF9900]/20 transition-all duration-300">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-br from-[#FF9900] to-[#FBBF24] flex items-center justify-center mt-0.5">
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  </div>
                  <p className="text-[#F5F0E6]/70 group-hover:text-[#F5F0E6] transition-colors duration-300">
                    {fascination}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Column 2 */}
          <div className="space-y-4">
            {column2.map((fascination, index) => (
              <motion.div
                key={index}
                className="fascination-item group"
                whileHover={{ x: 8 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-[#1a1612] border border-transparent hover:border-[#FF9900]/20 transition-all duration-300">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-br from-[#0F6B3A] to-[#10B981] flex items-center justify-center mt-0.5">
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  </div>
                  <p className="text-[#F5F0E6]/70 group-hover:text-[#F5F0E6] transition-colors duration-300">
                    {fascination}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          className="fascinations-cta text-center"
          whileHover={{ scale: 1.02 }}
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-6 rounded-2xl bg-[#1a1612] border border-[#FF9900]/20">
            <div className="text-left">
              <p className="text-white font-semibold mb-1">
                Ready to unlock these strategies?
              </p>
              <p className="text-sm text-[#F5F0E6]/60">
                Start your free trial and see results in 14 days or less.
              </p>
            </div>
            <a
              href="#waitlist"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-[#0F1111] font-semibold hover:shadow-[0_10px_40px_rgba(255,153,0,0.4)] transition-shadow duration-300"
              style={{
                background: "linear-gradient(180deg, #FFD814 0%, #FF9900 100%)",
              }}
            >
              Get Started Free
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
