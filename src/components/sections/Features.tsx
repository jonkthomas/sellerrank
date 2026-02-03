"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import {
  TrendingUp,
  Package,
  BarChart3,
  Search,
  Globe,
  Eye,
} from "lucide-react";
import { features } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

const iconMap: Record<string, typeof TrendingUp> = {
  "trending-up": TrendingUp,
  package: Package,
  "bar-chart": BarChart3,
  search: Search,
  globe: Globe,
  eye: Eye,
};

export function Features() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // Header animation
      gsap.from(".features-header", {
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

      // Features cards stagger
      gsap.from(".feature-card", {
        scrollTrigger: {
          trigger: ".features-grid",
          start: "top 75%",
        },
        opacity: 0,
        y: 60,
        scale: 0.95,
        duration: 0.7,
        stagger: {
          amount: 0.8,
          grid: [2, 3],
          from: "start",
        },
        ease: "power2.out",
        immediateRender: false,
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="features"
      className="relative py-24 lg:py-32 overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #0a0a0a 0%, #111111 50%, #0a0a0a 100%)",
      }}
    >
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#FF9900]/5 rounded-full blur-[200px]" />
        {/* Scanner line pattern */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `
              repeating-linear-gradient(
                0deg,
                transparent,
                transparent 40px,
                rgba(255, 153, 0, 0.03) 40px,
                rgba(255, 153, 0, 0.03) 41px
              )
            `,
          }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-4">
        {/* Section header */}
        <div className="features-header text-center max-w-3xl mx-auto mb-16">
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1a1612] border border-[#FF9900]/20 mb-6"
            whileHover={{ scale: 1.05 }}
          >
            <span className="text-sm text-[#F5F0E6]/70">Powerful Features</span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Everything You Need to{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #FF9900 0%, #FBBF24 100%)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Dominate Amazon
            </span>
          </h2>

          <p className="text-lg text-[#F5F0E6]/70">
            From intelligent repricing to predictive analytics, SellerRank gives
            you the tools to outperform your competition and maximize every
            sale.
          </p>
        </div>

        {/* Features grid */}
        <div className="features-grid grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => {
            const Icon = iconMap[feature.icon] || TrendingUp;
            const colors = [
              {
                bg: "from-[#FF9900] to-[#FBBF24]",
                glow: "rgba(255, 153, 0, 0.3)",
              },
              {
                bg: "from-[#FF9900] to-[#D42027]",
                glow: "rgba(255, 153, 0, 0.3)",
              },
              {
                bg: "from-[#FBBF24] to-[#FF9900]",
                glow: "rgba(251, 191, 36, 0.3)",
              },
              {
                bg: "from-[#0F6B3A] to-[#10B981]",
                glow: "rgba(15, 107, 58, 0.3)",
              },
              {
                bg: "from-[#FF9900] to-[#FBBF24]",
                glow: "rgba(255, 153, 0, 0.3)",
              },
              {
                bg: "from-[#FBBF24] to-[#FF9900]",
                glow: "rgba(251, 191, 36, 0.3)",
              },
            ];
            const color = colors[index % colors.length];

            return (
              <motion.div
                key={feature.title}
                className="feature-card group"
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <div className="relative h-full rounded-2xl overflow-hidden">
                  {/* Background glow on hover */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ boxShadow: `inset 0 0 60px ${color.glow}` }}
                  />

                  <div className="relative h-full bg-[#1a1612] border border-[#FF9900]/10 rounded-2xl p-8 hover:border-[#FF9900]/30 transition-colors">
                    {/* Icon */}
                    <div
                      className={`w-14 h-14 rounded-xl bg-gradient-to-br ${color.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className="w-7 h-7 text-white" />
                    </div>

                    {/* Content */}
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#FF9900] transition-colors duration-300">
                      {feature.title}
                    </h3>

                    <p className="text-[#F5F0E6]/60 leading-relaxed">
                      {feature.description}
                    </p>

                    {/* Hover indicator */}
                    <div className="mt-6 flex items-center gap-2 text-sm text-[#FF9900] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span>Learn more</span>
                      <motion.span
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        &rarr;
                      </motion.span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
