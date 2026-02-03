"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useInView } from "framer-motion";
import {
  Search,
  TrendingUp,
  TrendingDown,
  Minus,
  ChevronRight,
  ArrowUpRight,
  Target,
  BarChart2,
} from "lucide-react";
import { TrendSparkline } from "@/components/ui/TrendSparkline";

gsap.registerPlugin(ScrollTrigger);

// Sample keyword data
const keywordData = [
  {
    keyword: "kitchen knife set",
    rank: 3,
    previousRank: 8,
    searchVolume: 74500,
    trend: [45, 52, 58, 55, 62, 68, 72, 78],
    difficulty: 72,
    opportunity: "high",
  },
  {
    keyword: "professional chef knives",
    rank: 7,
    previousRank: 12,
    searchVolume: 22100,
    trend: [30, 28, 35, 42, 48, 52, 56, 58],
    difficulty: 58,
    opportunity: "high",
  },
  {
    keyword: "stainless steel knives",
    rank: 15,
    previousRank: 15,
    searchVolume: 18300,
    trend: [40, 42, 40, 41, 40, 42, 41, 40],
    difficulty: 65,
    opportunity: "medium",
  },
  {
    keyword: "knife block set",
    rank: 12,
    previousRank: 9,
    searchVolume: 14800,
    trend: [55, 52, 48, 45, 42, 40, 38, 36],
    difficulty: 45,
    opportunity: "medium",
  },
  {
    keyword: "german kitchen knives",
    rank: 28,
    previousRank: 45,
    searchVolume: 8900,
    trend: [20, 25, 32, 38, 45, 52, 58, 65],
    difficulty: 38,
    opportunity: "high",
  },
];

const suggestedKeywords = [
  { keyword: "dishwasher safe knife set", volume: 12500, difficulty: 32 },
  { keyword: "knife set with block", volume: 9800, difficulty: 48 },
  { keyword: "8 piece knife set", volume: 6200, difficulty: 28 },
];

export function KeywordTools() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [searchQuery, setSearchQuery] = useState("kitchen knife");
  const [selectedKeyword, setSelectedKeyword] = useState(keywordData[0]);

  useGSAP(
    () => {
      // Header animation
      gsap.from(".keyword-header", {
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

      // Search interface animation
      gsap.from(".keyword-search", {
        scrollTrigger: {
          trigger: ".keyword-search",
          start: "top 80%",
        },
        opacity: 0,
        y: 30,
        duration: 0.6,
        ease: "power2.out",
        immediateRender: false,
      });

      // Table rows stagger
      gsap.from(".keyword-row", {
        scrollTrigger: {
          trigger: ".keyword-table",
          start: "top 75%",
        },
        opacity: 0,
        x: -20,
        duration: 0.5,
        stagger: 0.1,
        ease: "power2.out",
        immediateRender: false,
      });
    },
    { scope: sectionRef },
  );

  const getRankTrend = (current: number, previous: number) => {
    if (current < previous)
      return {
        icon: TrendingUp,
        color: "text-[#0F6B3A]",
        label: `+${previous - current}`,
      };
    if (current > previous)
      return {
        icon: TrendingDown,
        color: "text-red-400",
        label: `-${current - previous}`,
      };
    return { icon: Minus, color: "text-[#F5F0E6]/60", label: "0" };
  };

  const getOpportunityColor = (opp: string) => {
    if (opp === "high") return "bg-[#0F6B3A]/20 text-[#0F6B3A]";
    if (opp === "medium") return "bg-[#FBBF24]/20 text-[#FBBF24]";
    return "bg-[#F5F0E6]/10 text-[#F5F0E6]/60";
  };

  const getDifficultyColor = (diff: number) => {
    if (diff >= 70) return "text-red-400";
    if (diff >= 40) return "text-[#FBBF24]";
    return "text-[#0F6B3A]";
  };

  return (
    <section
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
      style={{ background: "#0a0a0a" }}
    >
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-[#FF9900]/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] bg-[#FF9900]/3 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 container mx-auto px-4">
        {/* Section header */}
        <div className="keyword-header text-center max-w-3xl mx-auto mb-16">
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1a1612] border border-[#FF9900]/20 mb-6"
            whileHover={{ scale: 1.05 }}
          >
            <Search className="w-4 h-4 text-[#FF9900]" />
            <span className="text-sm text-[#F5F0E6]/70">
              Keyword Research Tools
            </span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Unlock Hidden{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #FF9900 0%, #FBBF24 100%)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Search Demand
            </span>
          </h2>

          <p className="text-lg text-[#F5F0E6]/70">
            Discover high-opportunity keywords, track your rankings, and
            outperform competitors with data-driven insights.
          </p>
        </div>

        {/* Search Interface */}
        <div className="keyword-search max-w-4xl mx-auto mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#F5F0E6]/50" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Enter keyword or ASIN..."
              className="w-full pl-12 pr-4 py-4 rounded-xl bg-[#1a1612] border border-[#FF9900]/20 text-white placeholder-[#F5F0E6]/40 focus:outline-none focus:ring-2 focus:ring-[#FF9900] focus:border-transparent transition-all text-lg"
            />
            <button
              className="absolute right-2 top-1/2 -translate-y-1/2 px-6 py-2 rounded-lg text-[#0F1111] font-semibold hover:shadow-[0_10px_40px_rgba(255,153,0,0.4)] transition-shadow"
              style={{
                background: "linear-gradient(180deg, #FFD814 0%, #FF9900 100%)",
              }}
            >
              Search
            </button>
          </div>
        </div>

        {/* Main content */}
        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Keyword Table */}
          <div className="lg:col-span-2">
            <div className="bg-[#1a1612] border border-[#FF9900]/10 rounded-2xl overflow-hidden">
              {/* Table header */}
              <div className="grid grid-cols-12 gap-4 px-6 py-4 bg-[#232F3E] border-b border-[#3B4859] text-sm font-medium text-[#F5F0E6]/60">
                <div className="col-span-4">Keyword</div>
                <div className="col-span-2 text-center">Rank</div>
                <div className="col-span-2 text-center">Volume</div>
                <div className="col-span-2 text-center">Trend</div>
                <div className="col-span-2 text-center">Opportunity</div>
              </div>

              {/* Table body */}
              <div className="keyword-table divide-y divide-[#FF9900]/10">
                {keywordData.map((kw, index) => {
                  const trend = getRankTrend(kw.rank, kw.previousRank);
                  const TrendIcon = trend.icon;

                  return (
                    <motion.div
                      key={kw.keyword}
                      className={`keyword-row grid grid-cols-12 gap-4 px-6 py-4 cursor-pointer transition-colors ${
                        selectedKeyword.keyword === kw.keyword
                          ? "bg-[#FF9900]/10"
                          : "hover:bg-[#FF9900]/5"
                      }`}
                      onClick={() => setSelectedKeyword(kw)}
                      initial={{ opacity: 0 }}
                      animate={isInView ? { opacity: 1 } : {}}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="col-span-4 flex items-center gap-2">
                        <span className="text-white font-medium">
                          {kw.keyword}
                        </span>
                      </div>
                      <div className="col-span-2 flex items-center justify-center gap-1">
                        <span className="text-white font-bold">#{kw.rank}</span>
                        <span
                          className={`flex items-center text-xs ${trend.color}`}
                        >
                          <TrendIcon className="w-3 h-3" />
                        </span>
                      </div>
                      <div className="col-span-2 text-center text-[#F5F0E6]/70">
                        {kw.searchVolume.toLocaleString()}
                      </div>
                      <div className="col-span-2 flex justify-center">
                        <TrendSparkline
                          data={kw.trend}
                          width={80}
                          height={24}
                          color="auto"
                          showArea={false}
                          strokeWidth={1.5}
                        />
                      </div>
                      <div className="col-span-2 flex justify-center">
                        <span
                          className={`px-2 py-0.5 rounded text-xs font-medium ${getOpportunityColor(kw.opportunity)}`}
                        >
                          {kw.opportunity}
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Selected Keyword Details */}
            <motion.div
              className="bg-[#1a1612] border border-[#FF9900]/10 rounded-2xl p-6 hover:border-[#FF9900]/30 transition-colors"
              initial={{ opacity: 0, x: 20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3 }}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-white">Keyword Details</h3>
                <Target className="w-5 h-5 text-[#FF9900]" />
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-sm text-[#F5F0E6]/60 mb-1">Keyword</p>
                  <p className="text-lg font-semibold text-white">
                    {selectedKeyword.keyword}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 rounded-lg bg-[#0a0a0a]">
                    <p className="text-xs text-[#F5F0E6]/50 mb-1">Current Rank</p>
                    <p className="text-xl font-bold text-white">
                      #{selectedKeyword.rank}
                    </p>
                  </div>
                  <div className="p-3 rounded-lg bg-[#0a0a0a]">
                    <p className="text-xs text-[#F5F0E6]/50 mb-1">Search Volume</p>
                    <p className="text-xl font-bold text-[#FF9900]">
                      {selectedKeyword.searchVolume.toLocaleString()}
                    </p>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-[#F5F0E6]/60">Difficulty</p>
                    <p
                      className={`font-semibold ${getDifficultyColor(selectedKeyword.difficulty)}`}
                    >
                      {selectedKeyword.difficulty}/100
                    </p>
                  </div>
                  <div className="h-2 rounded-full bg-[#0a0a0a] overflow-hidden">
                    <motion.div
                      className={`h-full rounded-full ${
                        selectedKeyword.difficulty >= 70
                          ? "bg-red-500"
                          : selectedKeyword.difficulty >= 40
                            ? "bg-[#FBBF24]"
                            : "bg-[#0F6B3A]"
                      }`}
                      initial={{ width: 0 }}
                      animate={{ width: `${selectedKeyword.difficulty}%` }}
                      transition={{ duration: 0.8 }}
                    />
                  </div>
                </div>

                {/* Historical chart */}
                <div>
                  <p className="text-sm text-[#F5F0E6]/60 mb-2">30-Day Trend</p>
                  <TrendSparkline
                    data={selectedKeyword.trend}
                    width={200}
                    height={60}
                    color="auto"
                  />
                </div>
              </div>
            </motion.div>

            {/* Suggested Keywords */}
            <motion.div
              className="bg-[#1a1612] border border-[#FF9900]/10 rounded-2xl p-6 hover:border-[#FF9900]/30 transition-colors"
              initial={{ opacity: 0, x: 20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.5 }}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-white">Related Keywords</h3>
                <BarChart2 className="w-5 h-5 text-[#FBBF24]" />
              </div>

              <div className="space-y-3">
                {suggestedKeywords.map((kw, index) => (
                  <motion.div
                    key={kw.keyword}
                    className="flex items-center justify-between p-3 rounded-lg bg-[#0a0a0a] hover:bg-[#FF9900]/5 transition-colors cursor-pointer"
                    whileHover={{ x: 4 }}
                  >
                    <div>
                      <p className="text-sm font-medium text-white">
                        {kw.keyword}
                      </p>
                      <p className="text-xs text-[#F5F0E6]/50">
                        {kw.volume.toLocaleString()} monthly
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-xs font-medium ${getDifficultyColor(kw.difficulty)}`}
                      >
                        {kw.difficulty}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[#F5F0E6]/50" />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* CTA */}
            <a
              href="#waitlist"
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-[#0F1111] font-semibold hover:shadow-[0_10px_40px_rgba(255,153,0,0.4)] transition-shadow"
              style={{
                background: "linear-gradient(180deg, #FFD814 0%, #FF9900 100%)",
              }}
            >
              Unlock Full Research
              <ChevronRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
