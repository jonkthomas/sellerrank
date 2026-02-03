"use client";

import { useRef, useEffect, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingCart,
  CheckCircle2,
  TrendingUp,
  Package,
  Star,
  Barcode,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

// Sample ASIN codes for the ticker
const ASIN_CODES = [
  "B09V3KXJPB",
  "B08N5WRWNW",
  "B07ZPKBL9V",
  "B09JQL4GSL",
  "B08BHXG144",
  "B09G9FPHY6",
  "B07YTF8522",
  "B08PZHYWJS",
  "B09DFCB66S",
  "B07VJYZF9H",
];

const PRICES = [
  "$24.99",
  "$149.00",
  "$39.95",
  "$79.99",
  "$12.49",
  "$199.00",
  "$54.99",
  "$89.95",
  "$32.00",
  "$67.50",
];

const RATINGS = [
  "4.8",
  "4.5",
  "4.9",
  "4.2",
  "4.7",
  "4.6",
  "4.3",
  "4.8",
  "4.4",
  "4.9",
];

// Dashboard mock data
const DASHBOARD_PRODUCTS = [
  {
    asin: "B09V3KXJPB",
    title: "Premium Wireless Earbuds Pro",
    price: "$79.99",
    rating: 4.7,
    reviews: 2847,
    bsr: 1247,
    buyBox: true,
    units: 342,
    revenue: "$27,356",
  },
  {
    asin: "B08N5WRWNW",
    title: "Smart Home Hub Controller",
    price: "$149.00",
    rating: 4.5,
    reviews: 1523,
    bsr: 892,
    buyBox: true,
    units: 189,
    revenue: "$28,161",
  },
  {
    asin: "B07ZPKBL9V",
    title: "Organic Protein Powder 2lb",
    price: "$39.95",
    rating: 4.8,
    reviews: 4291,
    bsr: 456,
    buyBox: false,
    units: 567,
    revenue: "$22,652",
  },
];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const dashboardRef = useRef<HTMLDivElement>(null);
  const [sellerCount, setSellerCount] = useState(2547);
  const [showBuyBoxNotification, setShowBuyBoxNotification] = useState(false);
  const [ctaHovered, setCtaHovered] = useState(false);
  const [tickingValues, setTickingValues] = useState({
    revenue: 27356,
    units: 342,
    bsr: 1247,
  });

  // Animate ticking numbers
  useEffect(() => {
    const interval = setInterval(() => {
      setTickingValues((prev) => ({
        revenue: prev.revenue + Math.floor(Math.random() * 50),
        units: prev.units + Math.floor(Math.random() * 3),
        bsr: Math.max(1, prev.bsr - Math.floor(Math.random() * 5)),
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Seller count ticker
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        setSellerCount((prev) => Math.min(prev + 1, 3000));
      }
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Buy Box notification
  useEffect(() => {
    const showNotification = () => {
      setShowBuyBoxNotification(true);
      setTimeout(() => setShowBuyBoxNotification(false), 4000);
    };

    // Initial show after 3 seconds
    const initialTimeout = setTimeout(showNotification, 3000);

    // Then every 12 seconds
    const interval = setInterval(showNotification, 12000);

    return () => {
      clearTimeout(initialTimeout);
      clearInterval(interval);
    };
  }, []);

  // GSAP Animations
  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // Entrance animations
      tl.from(".hero-badge", {
        opacity: 0,
        y: 30,
        scale: 0.9,
        duration: 0.8,
      })
        .from(
          ".hero-headline-word",
          {
            opacity: 0,
            y: 40,
            rotateX: -20,
            duration: 0.8,
            stagger: 0.08,
          },
          "-=0.4",
        )
        .from(
          ".hero-subhead",
          {
            opacity: 0,
            y: 30,
            duration: 0.8,
          },
          "-=0.4",
        )
        .from(
          ".hero-cta",
          {
            opacity: 0,
            y: 20,
            duration: 0.6,
          },
          "-=0.4",
        )
        .from(
          ".inventory-meter",
          {
            opacity: 0,
            y: 20,
            duration: 0.6,
          },
          "-=0.3",
        )
        .from(
          ".dashboard-slice",
          {
            opacity: 0,
            x: 100,
            duration: 1.2,
            ease: "power2.out",
          },
          "-=0.8",
        );

      // Dashboard parallax on scroll
      gsap.to(".dashboard-slice", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
        y: -50,
        rotateY: -20,
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: "#0a0a0a" }}
    >
      {/* Digital Scanner Line Background Pattern */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Horizontal scanner lines */}
        <div
          className="absolute inset-0"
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

        {/* Vertical barcode-style lines */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              repeating-linear-gradient(
                90deg,
                transparent,
                transparent 8px,
                rgba(255, 153, 0, 0.02) 8px,
                rgba(255, 153, 0, 0.02) 10px,
                transparent 10px,
                transparent 20px,
                rgba(255, 153, 0, 0.015) 20px,
                rgba(255, 153, 0, 0.015) 21px,
                transparent 21px,
                transparent 35px,
                rgba(255, 153, 0, 0.025) 35px,
                rgba(255, 153, 0, 0.025) 38px
              )
            `,
          }}
        />

        {/* Animated scanner line */}
        <motion.div
          className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#FF9900]/30 to-transparent"
          animate={{
            top: ["0%", "100%"],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      </div>

      {/* Scrolling ASIN/Price Ticker Columns */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Column 1 - ASINs */}
        <motion.div
          className="absolute left-[5%] top-0 flex flex-col gap-8 text-[10px] font-mono text-white/[0.04]"
          animate={{ y: ["-50%", "0%"] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        >
          {[...ASIN_CODES, ...ASIN_CODES, ...ASIN_CODES].map((asin, i) => (
            <div key={i} className="whitespace-nowrap">
              {asin}
            </div>
          ))}
        </motion.div>

        {/* Column 2 - Prices */}
        <motion.div
          className="absolute left-[15%] top-0 flex flex-col gap-6 text-[11px] font-mono text-white/[0.03]"
          animate={{ y: ["0%", "-50%"] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        >
          {[...PRICES, ...PRICES, ...PRICES].map((price, i) => (
            <div key={i} className="whitespace-nowrap">
              {price}
            </div>
          ))}
        </motion.div>

        {/* Column 3 - Ratings */}
        <motion.div
          className="absolute left-[25%] top-0 flex flex-col gap-10 text-[9px] font-mono text-[#FBBF24]/[0.05]"
          animate={{ y: ["-30%", "20%"] }}
          transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
        >
          {[...RATINGS, ...RATINGS, ...RATINGS].map((rating, i) => (
            <div key={i} className="whitespace-nowrap flex items-center gap-1">
              <span>{"*".repeat(Math.round(parseFloat(rating)))}</span>
              <span>{rating}</span>
            </div>
          ))}
        </motion.div>

        {/* Column 4 - More ASINs */}
        <motion.div
          className="absolute right-[35%] top-0 flex flex-col gap-7 text-[10px] font-mono text-white/[0.03]"
          animate={{ y: ["20%", "-30%"] }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        >
          {[
            ...ASIN_CODES.slice(5),
            ...ASIN_CODES,
            ...ASIN_CODES.slice(0, 5),
          ].map((asin, i) => (
            <div key={i} className="whitespace-nowrap">
              {asin}
            </div>
          ))}
        </motion.div>
      </div>

      {/* Shelf Line at ~65vh */}
      <div
        className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#FF9900]/20 to-transparent"
        style={{ top: "65vh" }}
      >
        <div className="absolute inset-0 shadow-[0_4px_20px_rgba(255,153,0,0.15)]" />
      </div>

      {/* Main Content - Split Layout */}
      <div className="relative z-10 w-full">
        <div className="flex flex-col lg:flex-row items-center min-h-screen">
          {/* Left Side - 40% - Content */}
          <div className="w-full lg:w-[40%] px-6 lg:px-12 xl:px-16 py-20 lg:py-0">
            {/* Inventory Meter Badge */}
            <motion.div
              className="inventory-meter mb-8 max-w-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="bg-[#1a1612] border border-[#FF9900]/20 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Package className="w-4 h-4 text-[#FF9900]" />
                  <span className="text-xs font-semibold text-[#FF9900] tracking-wider uppercase">
                    Seller Capacity
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="relative h-3 bg-[#2a2520] rounded overflow-hidden mb-2">
                  <motion.div
                    className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#FF9900] to-[#D42027] rounded"
                    initial={{ width: "80%" }}
                    animate={{ width: `${(sellerCount / 3000) * 100}%` }}
                    transition={{ duration: 0.5 }}
                  />
                  {/* Animated shine on bar */}
                  <motion.div
                    className="absolute inset-y-0 w-20 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    animate={{ x: ["-100%", "400%"] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      repeatDelay: 3,
                    }}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-white font-mono text-sm">
                    <motion.span
                      key={sellerCount}
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-[#FBBF24] font-bold"
                    >
                      {sellerCount.toLocaleString()}
                    </motion.span>
                    <span className="text-slate-500"> / 3,000</span>
                  </span>
                  <span className="text-[10px] text-slate-400 italic">
                    Join before we cap enrollment
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-6 leading-[1.05] tracking-tight">
              <span className="hero-headline-word inline-block">Dominate</span>{" "}
              <span className="hero-headline-word inline-block">Your</span>
              <br />
              <span
                className="hero-headline-word inline-block"
                style={{
                  background:
                    "linear-gradient(135deg, #FF9900 0%, #FBBF24 50%, #D42027 100%)",
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Amazon
              </span>{" "}
              <span className="hero-headline-word inline-block">Empire</span>
            </h1>

            {/* Subheadline */}
            <p className="hero-subhead text-base sm:text-lg text-slate-400 max-w-md mb-8 leading-relaxed">
              AI-powered repricing, real-time Buy Box tracking, and profit
              analytics that turn data into dollars. Built by sellers, for
              sellers.
            </p>

            {/* Amazon-style Add to Cart CTA */}
            <motion.button
              className="hero-cta group relative overflow-hidden"
              onMouseEnter={() => setCtaHovered(true)}
              onMouseLeave={() => setCtaHovered(false)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              style={{
                background: "linear-gradient(180deg, #FFD814 0%, #FF9900 100%)",
                border: "1px solid #FFA500",
                borderRadius: "8px",
                padding: "14px 32px",
                boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
              }}
            >
              <motion.span
                className="relative z-10 flex items-center gap-3 font-semibold text-[#0F1111]"
                animate={{ x: ctaHovered ? 8 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <AnimatePresence mode="wait">
                  {ctaHovered ? (
                    <motion.span
                      key="cart"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="flex items-center gap-2"
                    >
                      <ShoppingCart className="w-5 h-5" />
                      Add to Your Stack
                    </motion.span>
                  ) : (
                    <motion.span
                      key="trial"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                    >
                      Start Free 14-Day Trial
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.span>

              {/* Hover shine effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                initial={{ x: "-100%" }}
                animate={{ x: ctaHovered ? "100%" : "-100%" }}
                transition={{ duration: 0.5 }}
              />
            </motion.button>

            {/* Secondary CTA */}
            <p className="hero-cta mt-4 text-sm text-slate-500">
              No credit card required.{" "}
              <a href="#demo" className="text-[#FF9900] hover:underline">
                Watch 2-min demo
              </a>
            </p>
          </div>

          {/* Right Side - 60% - Dashboard Slice */}
          <div className="w-full lg:w-[60%] relative h-[500px] lg:h-screen flex items-center">
            {/* Dashboard Container with 3D Transform */}
            <div
              ref={dashboardRef}
              className="dashboard-slice absolute left-0 lg:-left-8 right-0 lg:-right-32 xl:-right-48"
              style={{
                transform: "perspective(1500px) rotateY(-15deg) rotateX(5deg)",
                transformOrigin: "center center",
              }}
            >
              {/* Buy Box Won Notification */}
              <AnimatePresence>
                {showBuyBoxNotification && (
                  <motion.div
                    initial={{ x: 100, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: 100, opacity: 0 }}
                    className="absolute -top-4 right-8 lg:right-20 z-20"
                  >
                    <div className="bg-[#067D62] text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#FBBF24]" />
                      <div>
                        <p className="font-semibold text-sm">Buy Box Won!</p>
                        <p className="text-xs text-white/80">
                          B09V3KXJPB - Premium Wireless Earbuds
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Dashboard Card */}
              <div className="bg-[#1a1612] border border-[#FF9900]/10 rounded-l-2xl shadow-2xl overflow-hidden">
                {/* Dashboard Header */}
                <div className="bg-[#232F3E] px-6 py-4 border-b border-[#3B4859]">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <Barcode className="w-5 h-5 text-[#FF9900]" />
                        <span className="font-semibold text-white">
                          SellerRank Dashboard
                        </span>
                      </div>
                      <span className="text-xs text-slate-400 hidden sm:inline">
                        Last updated: Just now
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#067D62] animate-pulse" />
                      <span className="text-xs text-[#067D62]">Live</span>
                    </div>
                  </div>
                </div>

                {/* Dashboard Stats Row */}
                <div className="grid grid-cols-3 gap-4 p-4 border-b border-[#2a2520]">
                  <div className="bg-[#0a0a0a] rounded-lg p-3">
                    <p className="text-xs text-slate-400 mb-1">Today Revenue</p>
                    <motion.p
                      key={tickingValues.revenue}
                      className="text-xl font-bold text-[#FBBF24]"
                      initial={{ opacity: 0.5 }}
                      animate={{ opacity: 1 }}
                    >
                      ${tickingValues.revenue.toLocaleString()}
                    </motion.p>
                    <p className="text-xs text-[#067D62] flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" />
                      +12.4%
                    </p>
                  </div>
                  <div className="bg-[#0a0a0a] rounded-lg p-3">
                    <p className="text-xs text-slate-400 mb-1">Units Sold</p>
                    <motion.p
                      key={tickingValues.units}
                      className="text-xl font-bold text-white"
                      initial={{ opacity: 0.5 }}
                      animate={{ opacity: 1 }}
                    >
                      {tickingValues.units}
                    </motion.p>
                    <p className="text-xs text-[#067D62] flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" />
                      +8.2%
                    </p>
                  </div>
                  <div className="bg-[#0a0a0a] rounded-lg p-3">
                    <p className="text-xs text-slate-400 mb-1">Avg BSR</p>
                    <motion.p
                      key={tickingValues.bsr}
                      className="text-xl font-bold text-white"
                      initial={{ opacity: 0.5 }}
                      animate={{ opacity: 1 }}
                    >
                      #{tickingValues.bsr.toLocaleString()}
                    </motion.p>
                    <p className="text-xs text-[#067D62] flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" />
                      Improving
                    </p>
                  </div>
                </div>

                {/* Products Table */}
                <div className="p-4">
                  <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                    <Package className="w-4 h-4 text-[#FF9900]" />
                    Active Products
                  </h3>

                  <div className="space-y-3">
                    {DASHBOARD_PRODUCTS.map((product, index) => (
                      <motion.div
                        key={product.asin}
                        className="bg-[#0a0a0a] rounded-lg p-3 border border-[#2a2520] hover:border-[#FF9900]/30 transition-colors"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + index * 0.1 }}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-[10px] font-mono text-slate-500">
                                {product.asin}
                              </span>
                              {product.buyBox && (
                                <span className="text-[9px] bg-[#067D62] text-white px-1.5 py-0.5 rounded font-semibold">
                                  BUY BOX
                                </span>
                              )}
                            </div>
                            <p className="text-sm font-medium text-white truncate">
                              {product.title}
                            </p>
                            <div className="flex items-center gap-3 mt-1">
                              <span className="text-[#FF9900] font-semibold text-sm">
                                {product.price}
                              </span>
                              <div className="flex items-center gap-1">
                                {[...Array(5)].map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`w-3 h-3 ${
                                      i < Math.floor(product.rating)
                                        ? "fill-[#FBBF24] text-[#FBBF24]"
                                        : "text-slate-600"
                                    }`}
                                  />
                                ))}
                                <span className="text-xs text-slate-400 ml-1">
                                  ({product.reviews.toLocaleString()})
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-xs text-slate-400">BSR</p>
                            <p className="text-sm font-semibold text-white">
                              #{product.bsr}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Dashboard Footer */}
                <div className="bg-[#232F3E] px-6 py-3 border-t border-[#3B4859]">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>Showing 3 of 47 products</span>
                    <span className="text-[#FF9900]">View All →</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Gradient Overlays for Depth */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a0a0a] to-transparent pointer-events-none z-20" />
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[#0a0a0a] to-transparent pointer-events-none z-20" />

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-8 lg:left-16 z-30"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="flex items-center gap-3 text-slate-500 text-sm">
          <div className="w-6 h-10 rounded-full border-2 border-slate-700 flex items-start justify-center p-2">
            <motion.div
              className="w-1 h-2 rounded-full bg-[#FF9900]"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
          <span className="hidden lg:inline">Scroll to explore</span>
        </div>
      </motion.div>
    </section>
  );
}
