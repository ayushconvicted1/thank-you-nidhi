"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Lock, Heart, Shield } from "lucide-react";
import { useRef } from "react";
import ScrollSection from "./ScrollSection";

export default function TrustSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const rotate = useTransform(scrollYProgress, [0.2, 0.5], [0, 360]);
  const scale = useTransform(scrollYProgress, [0.2, 0.5], [1, 0]);
  const opacity = useTransform(scrollYProgress, [0.4, 0.5], [1, 0]);
  
  const heartScale = useTransform(scrollYProgress, [0.4, 0.6], [0, 1.5]);
  const heartOpacity = useTransform(scrollYProgress, [0.4, 0.6], [0, 1]);

  return (
    <div ref={containerRef}>
      <ScrollSection
        title="For Trusting Me"
        description="Thank you for trusting me with your secrets, your fears, and your stories. I promise to always be a safe harbor for your heart, a vault for your trust, and a friend who stays."
        icon={Shield}
        align="right"
      >
        <div className="relative h-[400px] w-full flex items-center justify-center">
          {/* Glowing Background */}
          <motion.div 
            className="absolute w-64 h-64 bg-purple-200 rounded-full blur-[100px]"
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 4, repeat: Infinity }}
          />

          {/* Lock Animation */}
          <motion.div 
            className="relative z-10 text-slate-600"
            style={{ rotate, scale, opacity }}
          >
            <Lock size={120} strokeWidth={1} />
          </motion.div>

          {/* Heart Reveal */}
          <motion.div 
            className="absolute z-20 text-rose-500 drop-shadow-[0_0_15px_rgba(244,63,94,0.5)]"
            style={{ scale: heartScale, opacity: heartOpacity }}
          >
            <Heart size={100} fill="currentColor" />
          </motion.div>
          
          {/* Orbiting Particles */}
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-full h-full border border-purple-200/30 rounded-full"
              style={{ 
                width: 200 + i * 50, 
                height: 200 + i * 50,
                rotate: i * 30 
              }}
              animate={{ rotate: 360 }}
              transition={{ duration: 10 + i * 5, repeat: Infinity, ease: "linear" }}
            >
              <div 
                className="w-3 h-3 bg-purple-400 rounded-full absolute -top-1.5 left-1/2 -translate-x-1/2 shadow-[0_0_10px_currentColor]" 
              />
            </motion.div>
          ))}
        </div>
      </ScrollSection>
    </div>
  );
}
