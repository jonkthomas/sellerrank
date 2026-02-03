"use client";

import { useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import gsap from "gsap";

interface ListingScoreProps {
  score: number;
  maxScore?: number;
  label?: string;
  size?: "sm" | "md" | "lg";
  showGrade?: boolean;
  className?: string;
}

export function ListingScore({
  score,
  maxScore = 100,
  label = "Listing Score",
  size = "md",
  showGrade = true,
  className = "",
}: ListingScoreProps) {
  const circleRef = useRef<SVGCircleElement>(null);
  const scoreRef = useRef<HTMLSpanElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true });

  const percentage = (score / maxScore) * 100;

  const getGrade = (pct: number) => {
    if (pct >= 90) return { grade: "A+", color: "#22C55E" };
    if (pct >= 80) return { grade: "A", color: "#22C55E" };
    if (pct >= 70) return { grade: "B", color: "#FBBF24" };
    if (pct >= 60) return { grade: "C", color: "#F97316" };
    return { grade: "D", color: "#EF4444" };
  };

  const { grade, color } = getGrade(percentage);

  const sizes = {
    sm: { size: 80, stroke: 6, text: "text-lg" },
    md: { size: 120, stroke: 8, text: "text-2xl" },
    lg: { size: 160, stroke: 10, text: "text-4xl" },
  };

  const { size: circleSize, stroke, text } = sizes[size];
  const radius = (circleSize - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  useEffect(() => {
    if (isInView && circleRef.current && scoreRef.current) {
      // Animate circle
      gsap.fromTo(
        circleRef.current,
        { strokeDashoffset: circumference },
        {
          strokeDashoffset,
          duration: 2,
          ease: "power2.out",
        },
      );

      // Animate score number
      gsap.fromTo(
        scoreRef.current,
        { innerText: 0 },
        {
          innerText: score,
          duration: 2,
          ease: "power2.out",
          snap: { innerText: 1 },
        },
      );
    }
  }, [isInView, score, circumference, strokeDashoffset]);

  return (
    <motion.div
      ref={containerRef}
      className={`flex flex-col items-center ${className}`}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5 }}
    >
      <div
        className="relative"
        style={{ width: circleSize, height: circleSize }}
      >
        {/* Background circle */}
        <svg
          width={circleSize}
          height={circleSize}
          className="absolute inset-0"
        >
          <circle
            cx={circleSize / 2}
            cy={circleSize / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={stroke}
            className="text-slate-800"
          />
        </svg>

        {/* Progress circle */}
        <svg
          width={circleSize}
          height={circleSize}
          className="absolute inset-0 -rotate-90"
        >
          <circle
            ref={circleRef}
            cx={circleSize / 2}
            cy={circleSize / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference}
            style={{
              filter: `drop-shadow(0 0 8px ${color}50)`,
            }}
          />
        </svg>

        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span ref={scoreRef} className={`${text} font-bold text-white`}>
            0
          </span>
          {showGrade && (
            <span className="text-sm font-semibold" style={{ color }}>
              {grade}
            </span>
          )}
        </div>
      </div>

      {label && <span className="mt-2 text-sm text-slate-400">{label}</span>}
    </motion.div>
  );
}
