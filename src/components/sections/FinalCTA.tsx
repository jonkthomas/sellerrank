"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Shield, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { MagneticButton } from "@/components/ui/MagneticButton";

gsap.registerPlugin(ScrollTrigger);

export function FinalCTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");

  useGSAP(
    () => {
      gsap.from(".final-cta-content", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
        opacity: 0,
        y: 60,
        duration: 0.8,
        ease: "power3.out",
        immediateRender: false,
      });

      gsap.from(".final-cta-form", {
        scrollTrigger: {
          trigger: ".final-cta-form",
          start: "top 80%",
        },
        opacity: 0,
        y: 40,
        scale: 0.95,
        duration: 0.8,
        ease: "back.out(1.7)",
        immediateRender: false,
      });

      // Floating orbs
      gsap.to(".cta-orb-1", {
        y: -30,
        x: 20,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".cta-orb-2", {
        y: 20,
        x: -15,
        duration: 5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 1,
      });
    },
    { scope: sectionRef },
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !email.includes("@")) {
      setError("Please enter a valid email address");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (!response.ok) throw new Error("Failed to submit");

      setIsSubmitted(true);
      setEmail("");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const benefits = [
    "14-day free trial, no credit card required",
    "Full access to all features",
    "Dedicated onboarding support",
    "Cancel anytime, no questions asked",
  ];

  return (
    <section
      ref={sectionRef}
      id="waitlist"
      className="relative py-24 lg:py-32 overflow-hidden"
      style={{ background: "#0a0a0a" }}
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div className="cta-orb-1 absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-[#FF9900]/10 rounded-full blur-[120px]" />
        <div className="cta-orb-2 absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[#FF9900]/5 rounded-full blur-[150px]" />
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
        <div className="max-w-4xl mx-auto">
          {/* Content */}
          <div className="final-cta-content text-center mb-12">
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1a1612] border border-[#FF9900]/20 mb-6"
              whileHover={{ scale: 1.05 }}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0F6B3A] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0F6B3A]" />
              </span>
              <span className="text-sm text-[#F5F0E6]/70">
                Limited spots available
              </span>
            </motion.div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Ready to{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #FF9900 0%, #FBBF24 100%)",
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Dominate
              </span>{" "}
              Your Market?
            </h2>

            <p className="text-lg text-[#F5F0E6]/70 max-w-2xl mx-auto">
              Join 2,500+ Amazon sellers who have already transformed their
              businesses with SellerRank. Start your free trial today.
            </p>
          </div>

          {/* Form card */}
          <motion.div
            className="final-cta-form"
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.3 }}
          >
            <div className="relative rounded-3xl overflow-hidden">
              {/* Animated gradient border */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#FF9900] via-[#FBBF24] to-[#FF9900] animate-gradient" />

              <div className="relative m-[2px] rounded-[22px] bg-[#111111] p-8 lg:p-12">
                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8"
                  >
                    <div className="w-16 h-16 rounded-full bg-[#0F6B3A]/20 flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 className="w-8 h-8 text-[#0F6B3A]" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">
                      You&apos;re on the list!
                    </h3>
                    <p className="text-[#F5F0E6]/60">
                      Check your inbox for next steps. We can&apos;t wait to
                      help you grow.
                    </p>
                  </motion.div>
                ) : (
                  <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
                    {/* Left side - Benefits */}
                    <div>
                      <h3 className="text-xl font-bold text-white mb-6">
                        What you get with your free trial:
                      </h3>
                      <ul className="space-y-4">
                        {benefits.map((benefit) => (
                          <li key={benefit} className="flex items-start gap-3">
                            <div className="flex-shrink-0 w-5 h-5 rounded-full bg-[#FF9900]/20 flex items-center justify-center mt-0.5">
                              <CheckCircle2 className="w-3 h-3 text-[#FF9900]" />
                            </div>
                            <span className="text-[#F5F0E6]/80">{benefit}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Guarantee */}
                      <div className="mt-8 flex items-center gap-3 p-4 rounded-xl bg-[#1a1612] border border-[#FF9900]/20">
                        <Shield className="w-8 h-8 text-[#FBBF24]" />
                        <div>
                          <p className="text-sm font-semibold text-white">
                            30-Day Money-Back Guarantee
                          </p>
                          <p className="text-xs text-[#F5F0E6]/60">
                            Not satisfied? Get a full refund, no questions
                            asked.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Right side - Form */}
                    <div>
                      <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                          <label
                            htmlFor="email"
                            className="block text-sm font-medium text-[#F5F0E6]/80 mb-2"
                          >
                            Business Email
                          </label>
                          <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@company.com"
                            className="w-full px-4 py-3 rounded-xl bg-[#1a1612] border border-[#FF9900]/20 text-white placeholder-[#F5F0E6]/40 focus:outline-none focus:ring-2 focus:ring-[#FF9900] focus:border-transparent transition-all"
                            required
                          />
                          {error && (
                            <p className="mt-2 text-sm text-red-400">{error}</p>
                          )}
                        </div>

                        <MagneticButton strength={0.2} className="w-full">
                          <Button
                            type="submit"
                            size="lg"
                            className="w-full"
                            disabled={isSubmitting}
                          >
                            {isSubmitting ? (
                              <>
                                <Loader2 className="w-5 h-5 animate-spin" />
                                Joining...
                              </>
                            ) : (
                              <>
                                Start Your Free Trial
                                <ArrowRight className="w-5 h-5" />
                              </>
                            )}
                          </Button>
                        </MagneticButton>

                        <p className="text-center text-xs text-[#F5F0E6]/50">
                          By signing up, you agree to our{" "}
                          <a
                            href="/terms"
                            className="text-[#FF9900] hover:underline"
                          >
                            Terms of Service
                          </a>{" "}
                          and{" "}
                          <a
                            href="/privacy"
                            className="text-[#FF9900] hover:underline"
                          >
                            Privacy Policy
                          </a>
                        </p>
                      </form>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
