"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import {
  amazonSellerTestimonials,
  ecommerceBrandTestimonials,
} from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

export function SocialProof() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // Header
      gsap.from(".social-proof-header", {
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

      // Featured testimonials
      gsap.from(".featured-testimonial", {
        scrollTrigger: {
          trigger: ".featured-testimonials",
          start: "top 75%",
        },
        opacity: 0,
        y: 50,
        scale: 0.95,
        duration: 0.8,
        stagger: 0.15,
        ease: "power2.out",
        immediateRender: false,
      });

      // Grid testimonials
      gsap.from(".grid-testimonial", {
        scrollTrigger: {
          trigger: ".testimonials-grid",
          start: "top 80%",
        },
        opacity: 0,
        y: 40,
        duration: 0.6,
        stagger: {
          amount: 1,
          grid: [3, 4],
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
      id="testimonials"
      className="relative py-24 lg:py-32 overflow-hidden"
      style={{ background: "#0a0a0a" }}
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#FF9900]/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] bg-[#FF9900]/3 rounded-full blur-[150px]" />
      </div>

      <div className="relative z-10 container mx-auto px-4">
        {/* Header */}
        <div className="social-proof-header text-center max-w-3xl mx-auto mb-16">
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1a1612] border border-[#FF9900]/20 mb-6"
            whileHover={{ scale: 1.05 }}
          >
            <span className="text-sm text-[#F5F0E6]/70">
              Customer Success Stories
            </span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Loved by{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #FF9900 0%, #FBBF24 100%)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Amazon Sellers
            </span>{" "}
            Worldwide
          </h2>

          <p className="text-lg text-[#F5F0E6]/70">
            See how businesses of all sizes have transformed their Amazon
            operations with SellerRank&apos;s powerful suite of tools.
          </p>
        </div>

        {/* Featured testimonials (Amazon sellers with metrics) */}
        <div className="featured-testimonials grid lg:grid-cols-3 gap-6 lg:gap-8 mb-16">
          {amazonSellerTestimonials.map((testimonial) => (
            <motion.div
              key={testimonial.name}
              className="featured-testimonial card-3d"
              whileHover={{ y: -8 }}
            >
              <div className="relative h-full">
                {/* Gradient border */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#FF9900] via-[#FBBF24] to-[#FF9900] rounded-2xl opacity-50 blur-sm" />

                <div className="relative h-full bg-[#1a1612] border border-[#FF9900]/20 rounded-2xl p-8">
                  {/* Quote icon */}
                  <Quote className="w-10 h-10 text-[#FF9900]/30 mb-4" />

                  {/* Rating */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-[#FBBF24] text-[#FBBF24]"
                      />
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="text-[#F5F0E6]/80 mb-6 leading-relaxed">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>

                  {/* Metric badge */}
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FF9900]/10 border border-[#FF9900]/20 mb-6">
                    <span className="text-sm font-semibold text-[#FF9900]">
                      {testimonial.metric}
                    </span>
                  </div>

                  {/* Author */}
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#2a2520] to-[#1a1612] flex items-center justify-center text-white font-semibold border border-[#FF9900]/20">
                      {testimonial.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <div>
                      <p className="font-semibold text-white">
                        {testimonial.name}
                      </p>
                      <p className="text-sm text-[#F5F0E6]/60">
                        {testimonial.role}
                      </p>
                      <p className="text-xs text-[#FF9900]">
                        {testimonial.company}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Grid of smaller testimonials */}
        <div className="testimonials-grid grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {ecommerceBrandTestimonials.map((testimonial) => (
            <motion.div
              key={testimonial.name}
              className="grid-testimonial group"
              whileHover={{ y: -4, scale: 1.02 }}
            >
              <div className="h-full bg-[#1a1612] border border-[#FF9900]/10 rounded-xl p-5 hover:border-[#FF9900]/30 transition-colors duration-300">
                {/* Rating */}
                <div className="flex gap-0.5 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-3 h-3 fill-[#FBBF24] text-[#FBBF24]"
                    />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-sm text-[#F5F0E6]/60 mb-4 line-clamp-4">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#2a2520] to-[#1a1612] flex items-center justify-center text-xs text-white font-medium border border-[#FF9900]/20">
                    {testimonial.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">
                      {testimonial.name}
                    </p>
                    <p className="text-xs text-[#F5F0E6]/50">
                      {testimonial.company}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
