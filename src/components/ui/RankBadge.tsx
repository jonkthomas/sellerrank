"use client";

import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface RankBadgeProps {
  rank: number;
  previousRank?: number;
  category?: string;
  size?: "sm" | "md" | "lg";
  showTrend?: boolean;
  className?: string;
}

export function RankBadge({
  rank,
  previousRank,
  category,
  size = "md",
  showTrend = true,
  className = "",
}: RankBadgeProps) {
  const trend = previousRank ? previousRank - rank : 0;
  const trendDirection = trend > 0 ? "up" : trend < 0 ? "down" : "neutral";

  const sizes = {
    sm: {
      badge: "px-2 py-1 text-xs",
      icon: "w-3 h-3",
    },
    md: {
      badge: "px-3 py-1.5 text-sm",
      icon: "w-4 h-4",
    },
    lg: {
      badge: "px-4 py-2 text-base",
      icon: "w-5 h-5",
    },
  };

  const trendColors = {
    up: "text-green-400 bg-green-500/10",
    down: "text-red-400 bg-red-500/10",
    neutral: "text-slate-400 bg-slate-500/10",
  };

  const TrendIcon =
    trendDirection === "up"
      ? TrendingUp
      : trendDirection === "down"
        ? TrendingDown
        : Minus;

  return (
    <motion.div
      className={`inline-flex items-center gap-2 ${className}`}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      {/* Rank number */}
      <div
        className={`${sizes[size].badge} rounded-lg bg-gradient-to-r from-[#F97316]/20 to-[#FBBF24]/20 border border-[#F97316]/30`}
      >
        <span className="font-bold text-white">#{rank.toLocaleString()}</span>
        {category && (
          <span className="text-slate-400 ml-1.5">in {category}</span>
        )}
      </div>

      {/* Trend indicator */}
      {showTrend && previousRank && trend !== 0 && (
        <motion.div
          className={`flex items-center gap-1 ${sizes[size].badge} rounded-lg ${trendColors[trendDirection]}`}
          initial={{ x: -10, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <TrendIcon className={sizes[size].icon} />
          <span className="font-medium">
            {Math.abs(trend).toLocaleString()}
          </span>
        </motion.div>
      )}
    </motion.div>
  );
}
