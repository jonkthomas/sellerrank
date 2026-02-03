"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { pricingPlans } from "@/lib/content";
import { Button } from "@/components/ui/Button";
import { MagneticButton } from "@/components/ui/MagneticButton";

gsap.registerPlugin(ScrollTrigger);

export function Pricing() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // Header
      gsap.from(".pricing-header", {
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

      // Pricing cards
      gsap.from(".pricing-card", {
        scrollTrigger: {
          trigger: ".pricing-cards",
          start: "top 75%",
        },
        opacity: 0,
        y: 60,
        scale: 0.95,
        duration: 0.8,
        stagger: 0.15,
        ease: "power2.out",
        immediateRender: false,
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="pricing"
      className="relative py-24 lg:py-32 overflow-hidden"
      style={{ background: "#0a0a0a" }}
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-[#FF9900]/5 rounded-full blur-[200px]" />
      </div>

      <div className="relative z-10 container mx-auto px-4">
        {/* Header */}
        <div className="pricing-header text-center max-w-3xl mx-auto mb-16">
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1a1612] border border-[#FF9900]/20 mb-6"
            whileHover={{ scale: 1.05 }}
          >
            <span className="text-sm text-[#F5F0E6]/70">Simple Pricing</span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Choose the Plan That{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #FF9900 0%, #FBBF24 100%)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Fits Your Business
            </span>
          </h2>

          <p className="text-lg text-[#F5F0E6]/70">
            Start free and scale as you grow. All plans include a 14-day free
            trial with no credit card required.
          </p>
        </div>

        {/* Pricing cards */}
        <div className="pricing-cards grid md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {pricingPlans.map((plan) => (
            <motion.div
              key={plan.name}
              className={`pricing-card relative ${plan.popular ? "lg:-mt-4 lg:mb-4" : ""}`}
              whileHover={{ y: -8 }}
            >
              {/* Popular badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                  <div
                    className="flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[#0F1111] text-sm font-semibold shadow-lg"
                    style={{
                      background: "linear-gradient(180deg, #FFD814 0%, #FF9900 100%)",
                    }}
                  >
                    <Sparkles className="w-4 h-4" />
                    Most Popular
                  </div>
                </div>
              )}

              <div
                className={`relative h-full rounded-2xl overflow-hidden ${plan.popular ? "ring-2 ring-[#FF9900]" : ""}`}
              >
                {/* Gradient border for popular */}
                {plan.popular && (
                  <div className="absolute inset-0 bg-gradient-to-br from-[#FF9900] via-[#FBBF24] to-[#FF9900] opacity-20" />
                )}

                <div className="relative h-full bg-[#1a1612] border border-[#FF9900]/10 rounded-2xl p-8 flex flex-col hover:border-[#FF9900]/30 transition-colors">
                  {/* Plan name */}
                  <h3 className="text-xl font-bold text-white mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-sm text-[#F5F0E6]/60 mb-6">
                    {plan.description}
                  </p>

                  {/* Price */}
                  <div className="mb-6">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl lg:text-5xl font-bold text-white">
                        ${plan.price}
                      </span>
                      <span className="text-[#F5F0E6]/60">/{plan.period}</span>
                    </div>
                  </div>

                  {/* Features */}
                  <ul className="space-y-4 mb-8 flex-1">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <div className="flex-shrink-0 w-5 h-5 rounded-full bg-[#FF9900]/20 flex items-center justify-center">
                          <Check className="w-3 h-3 text-[#FF9900]" />
                        </div>
                        <span className="text-[#F5F0E6]/80">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <MagneticButton
                    href="#waitlist"
                    strength={0.2}
                    className="w-full"
                  >
                    <Button
                      variant={plan.popular ? "primary" : "outline"}
                      size="lg"
                      className="w-full"
                    >
                      {plan.cta}
                    </Button>
                  </MagneticButton>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Enterprise note */}
        <p className="text-center text-sm text-[#F5F0E6]/50 mt-8">
          Need a custom solution?{" "}
          <a href="#waitlist" className="text-[#FF9900] hover:underline">
            Contact our sales team
          </a>{" "}
          for enterprise pricing.
        </p>
      </div>
    </section>
  );
}
