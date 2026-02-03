"use client";

import { useRef, useEffect } from "react";
import { useInView } from "framer-motion";
import gsap from "gsap";

interface TrendSparklineProps {
  data: number[];
  width?: number;
  height?: number;
  color?: string;
  showArea?: boolean;
  strokeWidth?: number;
  className?: string;
}

export function TrendSparkline({
  data,
  width = 120,
  height = 40,
  color = "#22C55E",
  showArea = true,
  strokeWidth = 2,
  className = "",
}: TrendSparklineProps) {
  const pathRef = useRef<SVGPathElement>(null);
  const areaRef = useRef<SVGPathElement>(null);
  const containerRef = useRef<SVGSVGElement>(null);
  const isInView = useInView(containerRef, { once: true });

  const padding = 4;
  const chartWidth = width - padding * 2;
  const chartHeight = height - padding * 2;

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;

  // Generate SVG path
  const points = data.map((value, index) => {
    const x = padding + (index / (data.length - 1)) * chartWidth;
    const y = padding + chartHeight - ((value - min) / range) * chartHeight;
    return { x, y };
  });

  const linePath = points
    .map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`)
    .join(" ");

  const areaPath = `${linePath} L ${points[points.length - 1].x} ${height - padding} L ${padding} ${height - padding} Z`;

  // Determine trend direction
  const trend =
    data[data.length - 1] > data[0]
      ? "up"
      : data[data.length - 1] < data[0]
        ? "down"
        : "flat";
  const trendColor =
    trend === "up" ? "#22C55E" : trend === "down" ? "#EF4444" : "#64748B";
  const finalColor = color === "auto" ? trendColor : color;

  useEffect(() => {
    if (isInView && pathRef.current) {
      const pathLength = pathRef.current.getTotalLength();

      gsap.fromTo(
        pathRef.current,
        {
          strokeDasharray: pathLength,
          strokeDashoffset: pathLength,
        },
        {
          strokeDashoffset: 0,
          duration: 1.5,
          ease: "power2.out",
        },
      );

      if (areaRef.current && showArea) {
        gsap.fromTo(
          areaRef.current,
          { opacity: 0 },
          {
            opacity: 0.2,
            duration: 1.5,
            delay: 0.5,
            ease: "power2.out",
          },
        );
      }
    }
  }, [isInView, showArea]);

  return (
    <svg
      ref={containerRef}
      width={width}
      height={height}
      className={className}
      viewBox={`0 0 ${width} ${height}`}
    >
      {/* Gradient definition */}
      <defs>
        <linearGradient
          id={`gradient-${finalColor.replace("#", "")}`}
          x1="0"
          y1="0"
          x2="0"
          y2="1"
        >
          <stop offset="0%" stopColor={finalColor} stopOpacity="0.4" />
          <stop offset="100%" stopColor={finalColor} stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Area fill */}
      {showArea && (
        <path
          ref={areaRef}
          d={areaPath}
          fill={`url(#gradient-${finalColor.replace("#", "")})`}
          opacity={0}
        />
      )}

      {/* Line */}
      <path
        ref={pathRef}
        d={linePath}
        fill="none"
        stroke={finalColor}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          filter: `drop-shadow(0 0 4px ${finalColor}50)`,
        }}
      />

      {/* End point dot */}
      <circle
        cx={points[points.length - 1].x}
        cy={points[points.length - 1].y}
        r={3}
        fill={finalColor}
        style={{
          filter: `drop-shadow(0 0 4px ${finalColor})`,
        }}
      />
    </svg>
  );
}
