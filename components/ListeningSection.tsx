"use client";

import { motion } from "framer-motion";
import { Mic } from "lucide-react";
import ScrollSection from "./ScrollSection";

export default function ListeningSection() {
  const bars = Array.from({ length: 20 });
  
  return (
    <ScrollSection
      title="For Listening"
      description="Thank you for hearing me. For the times I needed to vent, for the times I was excited, and for the times silence said everything. Your presence makes every word feel lighter."
      icon={Mic}
      align="center"
    >
      <div className="h-[300px] w-full flex items-center justify-center gap-1 md:gap-3 px-4">
        {bars.map((_, i) => (
          <motion.div
            key={i}
            className="w-2 md:w-3 bg-gradient-to-t from-blue-400 to-purple-400 rounded-full"
            animate={{
              height: [20, Math.random() * 150 + 50, 20],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.1,
            }}
            style={{
              opacity: 0.7 + Math.random() * 0.3,
            }}
          />
        ))}
        
        {/* Central pulse */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <motion.div
            className="w-32 h-32 md:w-48 md:h-48 border border-blue-200/50 rounded-full"
            animate={{ scale: [0.8, 1.2, 0.8], opacity: [0.1, 0.4, 0.1] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute w-48 h-48 md:w-64 md:h-64 border border-blue-200/30 rounded-full"
            animate={{ scale: [1.1, 0.9, 1.1], opacity: [0.1, 0.3, 0.1] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          />
        </div>
      </div>
    </ScrollSection>
  );
}
