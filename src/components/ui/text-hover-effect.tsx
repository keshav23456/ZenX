"use client";
import React, { useRef, useEffect, useState } from "react";
import { motion } from "motion/react";

export const TextHoverEffect = ({
  text,
  duration,
}: {
  text: string;
  duration?: number;
  automatic?: boolean;
}) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  const [maskPosition, setMaskPosition] = useState({ cx: "50%", cy: "50%" });
  const [isInView, setIsInView] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);

  // Fallback: trigger animation after a short delay if not triggered by scroll
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!hasAnimated) {
        console.log('Text hover effect triggered by fallback timer');
        setIsInView(true);
        setHasAnimated(true);
      }
    }, 2000); // Trigger after 2 seconds if not already triggered

    return () => clearTimeout(timer);
  }, [hasAnimated]);

  // Debug log to track state changes
  useEffect(() => {
    console.log('TextHoverEffect state:', { isInView, hasAnimated });
  }, [isInView, hasAnimated]);

  useEffect(() => {
    if (svgRef.current && cursor.x !== null && cursor.y !== null) {
      const svgRect = svgRef.current.getBoundingClientRect();
      const cxPercentage = ((cursor.x - svgRect.left) / svgRect.width) * 100;
      const cyPercentage = ((cursor.y - svgRect.top) / svgRect.height) * 100;
      setMaskPosition({
        cx: `${cxPercentage}%`,
        cy: `${cyPercentage}%`,
      });
    }
  }, [cursor]);

  // Intersection Observer for scroll-triggered animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            console.log('Text hover effect triggered on scroll!');
            setIsInView(true);
            setHasAnimated(true);
          }
        });
      },
      {
        threshold: 0.1, // Trigger when 10% of the component is visible
        rootMargin: "0px 0px -100px 0px" // Start animation when component is closer to view
      }
    );

    const currentRef = containerRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []); // Remove hasAnimated from dependencies

  return (
    <>
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@700;900&family=Inter:wght@400;500;700&display=swap');
        `}
      </style>
      <div ref={containerRef}>
        <svg
        ref={svgRef}
        width="100%"
        height="100%"
        viewBox="0 0 300 100"
        xmlns="http://www.w3.org/2000/svg"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onMouseMove={(e) => setCursor({ x: e.clientX, y: e.clientY })}
        className="select-none"
      >
      <defs>
        <linearGradient
          id="textGradient"
          gradientUnits="userSpaceOnUse"
          cx="50%"
          cy="50%"
          r="25%"
        >
          {hovered && (
            <>
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="25%" stopColor="#f87171" />
              <stop offset="50%" stopColor="#60a5fa" />
              <stop offset="75%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#a78bfa" />
            </>
          )}
        </linearGradient>

        <motion.radialGradient
          id="revealMask"
          gradientUnits="userSpaceOnUse"
          r="20%"
          initial={{ cx: "50%", cy: "50%" }}
          animate={maskPosition}
          transition={{ duration: duration ?? 0, ease: "easeOut" }}

          // example for a smoother animation below

          //   transition={{
          //     type: "spring",
          //     stiffness: 300,
          //     damping: 50,
          //   }}
        >
          <stop offset="0%" stopColor="white" />
          <stop offset="100%" stopColor="black" />
        </motion.radialGradient>
        <mask id="textMask">
          <rect
            x="0"
            y="0"
            width="100%"
            height="100%"
            fill="url(#revealMask)"
          />
        </mask>
      </defs>
      <text
        x="50%"
        y="50%"
        textAnchor="middle"
        dominantBaseline="middle"
        strokeWidth="0.3"
        className="fill-transparent stroke-neutral-200 text-6xl md:text-8xl font-extrabold tracking-tighter leading-none dark:stroke-neutral-800"
        style={{ 
          opacity: hovered ? 1 : 0,
          fontFamily: "'Bebas Neue', sans-serif",
          lineHeight: "0.9"
        }}
      >
        {text}
      </text>
      <motion.text
        x="50%"
        y="50%"
        textAnchor="middle"
        dominantBaseline="middle"
        strokeWidth="0.3"
        className="fill-transparent stroke-neutral-200 text-6xl md:text-8xl font-extrabold tracking-tighter leading-none dark:stroke-neutral-800"
        style={{
          fontFamily: "'Bebas Neue', sans-serif",
          lineHeight: "0.9"
        }}
        initial={{ strokeDashoffset: 1000, strokeDasharray: 1000 }}
        animate={isInView ? {
          strokeDashoffset: 0,
          strokeDasharray: 1000,
        } : {
          strokeDashoffset: 1000,
          strokeDasharray: 1000,
        }}
        transition={{
          duration: 3,
          ease: "easeInOut",
          delay: 0.2
        }}
      >
        {text}
      </motion.text>
      <text
        x="50%"
        y="50%"
        textAnchor="middle"
        dominantBaseline="middle"
        stroke="url(#textGradient)"
        strokeWidth="0.5"
        mask="url(#textMask)"
        className="fill-transparent text-6xl md:text-8xl font-extrabold tracking-tighter leading-none"
        style={{
          fontFamily: "'Bebas Neue', sans-serif",
          lineHeight: "0.9"
        }}
      >
        {text}
      </text>
    </svg>
      </div>
    </>
  );
};
