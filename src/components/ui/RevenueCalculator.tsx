"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import gsap from "gsap";
import {
  Calculator,
  TrendingUp,
  DollarSign,
  Percent,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { Button } from "./Button";

interface RevenueCalculatorProps {
  className?: string;
}

export function RevenueCalculator({ className = "" }: RevenueCalculatorProps) {
  const [currentRevenue, setCurrentRevenue] = useState(50000);
  const [profitMargin, setProfitMargin] = useState(15);
  const [isCalculated, setIsCalculated] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const resultsRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  // Based on average 47% growth from SellerRank users
  const growthRate = 0.47;
  const projectedRevenue = Math.round(currentRevenue * (1 + growthRate));
  const projectedProfit = Math.round(projectedRevenue * (profitMargin / 100));
  const currentProfit = Math.round(currentRevenue * (profitMargin / 100));
  const profitIncrease = projectedProfit - currentProfit;
  const annualFBASavings = Math.round(currentRevenue * 0.08); // ~8% FBA fee optimization

  useEffect(() => {
    if (isCalculated && resultsRef.current) {
      const counters = resultsRef.current.querySelectorAll("[data-counter]");
      counters.forEach((counter) => {
        const target = parseInt(counter.getAttribute("data-target") || "0", 10);
        gsap.fromTo(
          counter,
          { innerText: 0 },
          {
            innerText: target,
            duration: 2,
            ease: "power2.out",
            snap: { innerText: 1 },
            onUpdate: function () {
              const current = Math.round(
                gsap.getProperty(counter, "innerText") as number,
              );
              counter.textContent = current.toLocaleString();
            },
          },
        );
      });

      // Show confetti for high projections
      if (projectedRevenue > 100000) {
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 3000);
      }
    }
  }, [isCalculated, projectedRevenue]);

  const handleCalculate = () => {
    setIsCalculated(true);
  };

  const formatCurrency = (value: number) => {
    if (value >= 1000000) {
      return `$${(value / 1000000).toFixed(1)}M`;
    }
    if (value >= 1000) {
      return `$${Math.round(value / 1000)}K`;
    }
    return `$${value}`;
  };

  return (
    <motion.div
      ref={containerRef}
      className={`relative ${className}`}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8 }}
    >
      <div className="relative rounded-2xl overflow-hidden">
        {/* Gradient border */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#FF9900] via-[#FBBF24] to-[#FF9900] opacity-50" />

        <div className="relative m-[1px] rounded-[15px] bg-[#111111] p-6 lg:p-8">
          {/* Header */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#FF9900] to-[#FBBF24] flex items-center justify-center">
              <Calculator className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">
                Revenue Calculator
              </h3>
              <p className="text-sm text-[#F5F0E6]/60">
                See your growth potential
              </p>
            </div>
          </div>

          {/* Inputs */}
          <div className="space-y-5 mb-6">
            {/* Current Revenue */}
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-[#F5F0E6]/80 mb-2">
                <DollarSign className="w-4 h-4 text-[#FF9900]" />
                Current Monthly Revenue
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#F5F0E6]/50">
                  $
                </span>
                <input
                  type="number"
                  value={currentRevenue}
                  onChange={(e) => {
                    setCurrentRevenue(Number(e.target.value));
                    setIsCalculated(false);
                  }}
                  className="w-full pl-8 pr-4 py-3 rounded-xl bg-[#1a1612] border border-[#FF9900]/20 text-white placeholder-[#F5F0E6]/40 focus:outline-none focus:ring-2 focus:ring-[#FF9900] focus:border-transparent transition-all"
                  placeholder="50000"
                />
              </div>
              {/* Quick select buttons */}
              <div className="flex gap-2 mt-2">
                {[25000, 50000, 100000, 250000].map((value) => (
                  <button
                    key={value}
                    onClick={() => {
                      setCurrentRevenue(value);
                      setIsCalculated(false);
                    }}
                    className={`px-3 py-1 text-xs rounded-full transition-colors ${
                      currentRevenue === value
                        ? "bg-[#FF9900] text-[#0F1111]"
                        : "bg-[#1a1612] text-[#F5F0E6]/60 hover:bg-[#FF9900]/20"
                    }`}
                  >
                    {formatCurrency(value)}
                  </button>
                ))}
              </div>
            </div>

            {/* Profit Margin */}
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-[#F5F0E6]/80 mb-2">
                <Percent className="w-4 h-4 text-[#0F6B3A]" />
                Current Profit Margin
              </label>
              <div className="flex items-center gap-4">
                <input
                  type="range"
                  min="5"
                  max="50"
                  value={profitMargin}
                  onChange={(e) => {
                    setProfitMargin(Number(e.target.value));
                    setIsCalculated(false);
                  }}
                  className="flex-1 h-2 bg-[#1a1612] rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#0F6B3A]"
                />
                <span className="w-12 text-center text-white font-semibold">
                  {profitMargin}%
                </span>
              </div>
            </div>
          </div>

          {/* Calculate Button */}
          <Button onClick={handleCalculate} className="w-full mb-6">
            Calculate My Potential
            <TrendingUp className="w-5 h-5" />
          </Button>

          {/* Results */}
          <AnimatePresence>
            {isCalculated && (
              <motion.div
                ref={resultsRef}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.5 }}
                className="overflow-hidden"
              >
                <div className="pt-6 border-t border-[#FF9900]/20">
                  <p className="text-sm text-[#F5F0E6]/60 mb-4">
                    Based on{" "}
                    <span className="text-[#FF9900] font-semibold">
                      47% average growth
                    </span>{" "}
                    from SellerRank users:
                  </p>

                  <div className="grid grid-cols-2 gap-4">
                    {/* Projected Revenue */}
                    <div className="p-4 rounded-xl bg-gradient-to-br from-[#FF9900]/10 to-transparent border border-[#FF9900]/20">
                      <p className="text-xs text-[#F5F0E6]/50 mb-1">
                        Projected Revenue
                      </p>
                      <p className="text-2xl font-bold text-[#FF9900]">
                        $
                        <span data-counter data-target={projectedRevenue}>
                          0
                        </span>
                      </p>
                      <p className="text-xs text-[#0F6B3A] mt-1">
                        +{formatCurrency(projectedRevenue - currentRevenue)}/mo
                      </p>
                    </div>

                    {/* Projected Profit */}
                    <div className="p-4 rounded-xl bg-gradient-to-br from-[#FBBF24]/10 to-transparent border border-[#FBBF24]/20">
                      <p className="text-xs text-[#F5F0E6]/50 mb-1">
                        Projected Profit
                      </p>
                      <p className="text-2xl font-bold text-[#FBBF24]">
                        $
                        <span data-counter data-target={projectedProfit}>
                          0
                        </span>
                      </p>
                      <p className="text-xs text-[#0F6B3A] mt-1">
                        +{formatCurrency(profitIncrease)}/mo
                      </p>
                    </div>

                    {/* Annual FBA Savings */}
                    <div className="col-span-2 p-4 rounded-xl bg-gradient-to-br from-[#0F6B3A]/10 to-transparent border border-[#0F6B3A]/20">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs text-[#F5F0E6]/50 mb-1">
                            Est. Annual FBA Fee Savings
                          </p>
                          <p className="text-2xl font-bold text-[#0F6B3A]">
                            $
                            <span data-counter data-target={annualFBASavings}>
                              0
                            </span>
                          </p>
                        </div>
                        <div className="w-12 h-12 rounded-full bg-[#0F6B3A]/20 flex items-center justify-center">
                          <DollarSign className="w-6 h-6 text-[#0F6B3A]" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* CTA */}
                  <a
                    href="#waitlist"
                    className="mt-6 flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[#1a1612] border border-[#FF9900]/20 text-white font-medium hover:bg-[#FF9900]/10 transition-colors"
                  >
                    See how with a free trial
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Confetti effect */}
      <AnimatePresence>
        {showConfetti && (
          <motion.div
            className="absolute inset-0 pointer-events-none flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute"
                initial={{
                  x: 0,
                  y: 0,
                  scale: 0,
                }}
                animate={{
                  x: (Math.random() - 0.5) * 300,
                  y: (Math.random() - 0.5) * 300,
                  scale: [0, 1, 0],
                  rotate: Math.random() * 360,
                }}
                transition={{
                  duration: 2,
                  delay: i * 0.05,
                  ease: "easeOut",
                }}
              >
                <Sparkles
                  className="w-4 h-4"
                  style={{
                    color: ["#FF9900", "#FBBF24", "#0F6B3A", "#FFD814"][i % 4],
                  }}
                />
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
