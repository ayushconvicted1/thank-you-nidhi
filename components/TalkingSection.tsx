"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { MessageCircle, Heart } from "lucide-react";
import { useRef } from "react";
import ScrollSection from "./ScrollSection";

export default function TalkingSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Create array of 15 floating elements
  const bubbles = Array.from({ length: 15 }).map((_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 2,
    scale: Math.random() * 0.5 + 0.5,
  }));

  return (
    <div ref={containerRef}>
      <ScrollSection
        title="For Every Word We've Shared"
        description="Thank you for talking to me. For sharing your thoughts, your day, and your time. Every conversation with you feels like a gift I want to open again and again."
        icon={MessageCircle}
        align="left"
      >
        <div className="relative h-[400px] w-full overflow-hidden rounded-3xl bg-indigo-50/30 backdrop-blur-sm border border-white/20">
          {bubbles.map((bubble) => {
            const y = useTransform(scrollYProgress, [0, 1], [0, -200 + bubble.y * 2]);
            const opacity = useTransform(scrollYProgress, [0.2, 0.5, 0.8], [0, 1, 0]);
            
            return (
              <motion.div
                key={bubble.id}
                className="absolute text-indigo-400"
                style={{
                  left: `${bubble.x}%`,
                  top: `${bubble.y}%`,
                  scale: bubble.scale,
                  y,
                  opacity
                }}
              >
                <div className="relative">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 3, repeat: Infinity, delay: bubble.delay }}
                  >
                    <MessageCircle size={24} fill="currentColor" className="opacity-40" />
                  </motion.div>
                  
                  {/* Transform to heart on scroll */}
                  <motion.div
                    className="absolute inset-0 text-pink-400"
                    style={{
                      opacity: useTransform(scrollYProgress, [0.4, 0.6], [0, 1])
                    }}
                  >
                    <Heart size={24} fill="currentColor" />
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
          
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div 
              className="text-center p-8 glass-card rounded-2xl max-w-sm"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-lg font-serif italic text-slate-700">
                "Your voice is my favorite sound, and your words are my favorite story."
              </p>
            </motion.div>
          </div>
        </div>
      </ScrollSection>
    </div>
  );
}
