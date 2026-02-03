"use client";

import { useRef, useEffect } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useInView } from "framer-motion";
import { DollarSign, TrendingUp, ArrowUpRight, BarChart3 } from "lucide-react";
import { CountUp } from "@/components/ui/CountUp";
import { RevenueCalculator } from "@/components/ui/RevenueCalculator";

gsap.registerPlugin(ScrollTrigger);

// Sample data for the sales chart
const salesData = {
  months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"],
  revenue: [42000, 58000, 65000, 78000, 95000, 112000, 145000, 180000],
  profit: [8400, 11600, 14300, 17940, 23750, 28000, 37700, 46800],
};

export function RevenueCharts() {
  const sectionRef = useRef<HTMLElement>(null);
  const chartRef = useRef<SVGSVGElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  useGSAP(
    () => {
      // Header animation
      gsap.from(".revenue-header", {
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

      // Stats cards stagger
      gsap.from(".revenue-stat", {
        scrollTrigger: {
          trigger: ".revenue-stats",
          start: "top 80%",
        },
        opacity: 0,
        y: 30,
        scale: 0.95,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
        immediateRender: false,
      });
    },
    { scope: sectionRef },
  );

  // Chart animation
  useEffect(() => {
    if (isInView && chartRef.current) {
      const linePath = chartRef.current.querySelector(
        ".chart-line",
      ) as SVGPathElement;
      const areaPath = chartRef.current.querySelector(
        ".chart-area",
      ) as SVGPathElement;
      const dots = chartRef.current.querySelectorAll(".chart-dot");
      const bars = chartRef.current.querySelectorAll(".chart-bar");

      if (linePath) {
        const length = linePath.getTotalLength();
        gsap.fromTo(
          linePath,
          { strokeDasharray: length, strokeDashoffset: length },
          { strokeDashoffset: 0, duration: 2, ease: "power2.out", delay: 0.5 },
        );
      }

      if (areaPath) {
        gsap.fromTo(
          areaPath,
          { opacity: 0 },
          { opacity: 0.3, duration: 1, delay: 1.5, ease: "power2.out" },
        );
      }

      if (dots.length) {
        gsap.fromTo(
          dots,
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.4,
            stagger: 0.15,
            delay: 1,
            ease: "back.out(2)",
          },
        );
      }

      if (bars.length) {
        gsap.fromTo(
          bars,
          { scaleY: 0, transformOrigin: "bottom" },
          {
            scaleY: 1,
            duration: 0.6,
            stagger: 0.08,
            delay: 0.3,
            ease: "power2.out",
          },
        );
      }
    }
  }, [isInView]);

  // Calculate chart coordinates
  const chartWidth = 600;
  const chartHeight = 300;
  const padding = { top: 20, right: 20, bottom: 40, left: 60 };
  const innerWidth = chartWidth - padding.left - padding.right;
  const innerHeight = chartHeight - padding.top - padding.bottom;

  const maxRevenue = Math.max(...salesData.revenue) * 1.1;
  const xScale = (index: number) =>
    padding.left + (index / (salesData.months.length - 1)) * innerWidth;
  const yScale = (value: number) =>
    padding.top + innerHeight - (value / maxRevenue) * innerHeight;

  // Generate SVG path
  const linePath = salesData.revenue
    .map(
      (value, index) =>
        `${index === 0 ? "M" : "L"} ${xScale(index)} ${yScale(value)}`,
    )
    .join(" ");

  const areaPath = `${linePath} L ${xScale(salesData.revenue.length - 1)} ${chartHeight - padding.bottom} L ${padding.left} ${chartHeight - padding.bottom} Z`;

  // Stats calculations
  const totalRevenue = salesData.revenue[salesData.revenue.length - 1];
  const revenueGrowth = Math.round(
    ((salesData.revenue[salesData.revenue.length - 1] - salesData.revenue[0]) /
      salesData.revenue[0]) *
      100,
  );
  const avgMonthlyGrowth = Math.round(
    revenueGrowth / (salesData.months.length - 1),
  );

  return (
    <section
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
      style={{ background: "#0a0a0a" }}
    >
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] bg-[#FBBF24]/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/3 left-1/4 w-[500px] h-[500px] bg-[#FF9900]/5 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 container mx-auto px-4">
        {/* Section header */}
        <div className="revenue-header text-center max-w-3xl mx-auto mb-16">
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1a1612] border border-[#FF9900]/20 mb-6"
            whileHover={{ scale: 1.05 }}
          >
            <BarChart3 className="w-4 h-4 text-[#FBBF24]" />
            <span className="text-sm text-[#F5F0E6]/70">Sales Growth Charts</span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            From Data to{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #FF9900 0%, #FBBF24 100%)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Dollars
            </span>
          </h2>

          <p className="text-lg text-[#F5F0E6]/70">
            Visualize your revenue growth with real-time analytics. See exactly
            where your money is coming from and where it&apos;s going.
          </p>
        </div>

        {/* Stats row */}
        <div className="revenue-stats grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-12 max-w-5xl mx-auto">
          <motion.div className="revenue-stat" whileHover={{ y: -4 }}>
            <div className="bg-[#1a1612] border border-[#FF9900]/10 rounded-2xl p-5 lg:p-6 text-center hover:border-[#FF9900]/30 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-[#FF9900]/20 flex items-center justify-center mx-auto mb-3">
                <DollarSign className="w-5 h-5 text-[#FF9900]" />
              </div>
              <p className="text-2xl lg:text-3xl font-bold text-white mb-1">
                $<CountUp end={totalRevenue} suffix="" />
              </p>
              <p className="text-sm text-[#F5F0E6]/60">Monthly Revenue</p>
            </div>
          </motion.div>

          <motion.div className="revenue-stat" whileHover={{ y: -4 }}>
            <div className="bg-[#1a1612] border border-[#FF9900]/10 rounded-2xl p-5 lg:p-6 text-center hover:border-[#FF9900]/30 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-[#0F6B3A]/20 flex items-center justify-center mx-auto mb-3">
                <TrendingUp className="w-5 h-5 text-[#0F6B3A]" />
              </div>
              <p className="text-2xl lg:text-3xl font-bold text-[#0F6B3A] mb-1">
                +<CountUp end={revenueGrowth} suffix="%" />
              </p>
              <p className="text-sm text-[#F5F0E6]/60">Total Growth</p>
            </div>
          </motion.div>

          <motion.div className="revenue-stat" whileHover={{ y: -4 }}>
            <div className="bg-[#1a1612] border border-[#FF9900]/10 rounded-2xl p-5 lg:p-6 text-center hover:border-[#FF9900]/30 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-[#FF9900]/20 flex items-center justify-center mx-auto mb-3">
                <ArrowUpRight className="w-5 h-5 text-[#FF9900]" />
              </div>
              <p className="text-2xl lg:text-3xl font-bold text-[#FF9900] mb-1">
                +<CountUp end={avgMonthlyGrowth} suffix="%" />
              </p>
              <p className="text-sm text-[#F5F0E6]/60">Avg Monthly Growth</p>
            </div>
          </motion.div>

          <motion.div className="revenue-stat" whileHover={{ y: -4 }}>
            <div className="bg-[#1a1612] border border-[#FF9900]/10 rounded-2xl p-5 lg:p-6 text-center hover:border-[#FF9900]/30 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-[#FBBF24]/20 flex items-center justify-center mx-auto mb-3">
                <DollarSign className="w-5 h-5 text-[#FBBF24]" />
              </div>
              <p className="text-2xl lg:text-3xl font-bold text-[#FBBF24] mb-1">
                $<CountUp end={salesData.profit[salesData.profit.length - 1]} />
              </p>
              <p className="text-sm text-[#F5F0E6]/60">Monthly Profit</p>
            </div>
          </motion.div>
        </div>

        {/* Main content grid */}
        <div className="grid lg:grid-cols-5 gap-8 max-w-6xl mx-auto">
          {/* Chart */}
          <div className="lg:col-span-3">
            <motion.div
              className="bg-[#1a1612] border border-[#FF9900]/10 rounded-2xl p-6 lg:p-8"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    Revenue Growth
                  </h3>
                  <p className="text-sm text-[#F5F0E6]/60">8-month performance</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#FF9900]" />
                    <span className="text-xs text-[#F5F0E6]/60">Revenue</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#0F6B3A]" />
                    <span className="text-xs text-[#F5F0E6]/60">Profit</span>
                  </div>
                </div>
              </div>

              {/* SVG Chart */}
              <div className="overflow-x-auto">
                <svg
                  ref={chartRef}
                  viewBox={`0 0 ${chartWidth} ${chartHeight}`}
                  className="w-full min-w-[500px]"
                  preserveAspectRatio="xMidYMid meet"
                >
                  {/* Grid lines */}
                  {[0, 0.25, 0.5, 0.75, 1].map((pct, i) => (
                    <line
                      key={i}
                      x1={padding.left}
                      y1={padding.top + innerHeight * pct}
                      x2={chartWidth - padding.right}
                      y2={padding.top + innerHeight * pct}
                      stroke="rgba(255,153,0,0.1)"
                      strokeDasharray="4 4"
                    />
                  ))}

                  {/* Y-axis labels */}
                  {[0, 0.25, 0.5, 0.75, 1].map((pct, i) => (
                    <text
                      key={i}
                      x={padding.left - 10}
                      y={padding.top + innerHeight * (1 - pct)}
                      fill="#F5F0E6"
                      fillOpacity={0.5}
                      fontSize="12"
                      textAnchor="end"
                      dominantBaseline="middle"
                    >
                      ${Math.round((maxRevenue * pct) / 1000)}k
                    </text>
                  ))}

                  {/* X-axis labels */}
                  {salesData.months.map((month, i) => (
                    <text
                      key={month}
                      x={xScale(i)}
                      y={chartHeight - padding.bottom + 20}
                      fill="#F5F0E6"
                      fillOpacity={0.5}
                      fontSize="12"
                      textAnchor="middle"
                    >
                      {month}
                    </text>
                  ))}

                  {/* Profit bars */}
                  {salesData.profit.map((profit, i) => {
                    const barWidth = 24;
                    const barHeight = (profit / maxRevenue) * innerHeight;
                    return (
                      <rect
                        key={i}
                        className="chart-bar"
                        x={xScale(i) - barWidth / 2}
                        y={chartHeight - padding.bottom - barHeight}
                        width={barWidth}
                        height={barHeight}
                        fill="url(#profitGradient)"
                        rx="4"
                        opacity="0.6"
                      />
                    );
                  })}

                  {/* Gradients */}
                  <defs>
                    <linearGradient
                      id="revenueGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="0%" stopColor="#FF9900" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#FF9900" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient
                      id="profitGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="0%" stopColor="#0F6B3A" stopOpacity="0.8" />
                      <stop
                        offset="100%"
                        stopColor="#0F6B3A"
                        stopOpacity="0.3"
                      />
                    </linearGradient>
                  </defs>

                  {/* Area fill */}
                  <path
                    className="chart-area"
                    d={areaPath}
                    fill="url(#revenueGradient)"
                    opacity="0"
                  />

                  {/* Line */}
                  <path
                    className="chart-line"
                    d={linePath}
                    fill="none"
                    stroke="#FF9900"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{
                      filter: "drop-shadow(0 0 8px rgba(255, 153, 0, 0.5))",
                    }}
                  />

                  {/* Data points */}
                  {salesData.revenue.map((value, i) => (
                    <circle
                      key={i}
                      className="chart-dot"
                      cx={xScale(i)}
                      cy={yScale(value)}
                      r="6"
                      fill="#FF9900"
                      stroke="#0a0a0a"
                      strokeWidth="2"
                      style={{
                        filter: "drop-shadow(0 0 4px rgba(255, 153, 0, 0.5))",
                      }}
                    />
                  ))}
                </svg>
              </div>
            </motion.div>
          </div>

          {/* Revenue Calculator */}
          <div className="lg:col-span-2">
            <RevenueCalculator />
          </div>
        </div>
      </div>
    </section>
  );
}
