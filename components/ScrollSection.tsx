"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { LucideIcon } from "lucide-react";

interface ScrollSectionProps {
  title: string;
  description: string;
  icon?: LucideIcon;
  children?: React.ReactNode;
  align?: "left" | "right" | "center";
}

export default function ScrollSection({ 
  title, 
  description, 
  icon: Icon, 
  children,
  align = "center" 
}: ScrollSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0.1, 0.3, 0.7, 0.9], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0.1, 0.3], [0.8, 1]);
  const y = useTransform(scrollYProgress, [0.1, 0.5], [50, 0]);

  const alignmentClass = {
    left: "items-start text-left",
    right: "items-end text-right",
    center: "items-center text-center"
  }[align];

  return (
    <section ref={ref} className="min-h-screen py-20 flex flex-col justify-center px-6 md:px-20 relative z-10">
      <motion.div 
        className={`max-w-4xl w-full mx-auto flex flex-col ${alignmentClass} gap-6`}
        style={{ opacity, scale, y }}
      >
        {Icon && (
          <motion.div 
            className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-white/80 backdrop-blur-sm shadow-lg flex items-center justify-center mb-4 text-purple-500"
            whileHover={{ scale: 1.1, rotate: 5 }}
          >
            <Icon size={32} strokeWidth={1.5} />
          </motion.div>
        )}
        
        <h2 className="text-4xl md:text-6xl font-serif text-slate-800 leading-tight">
          {title}
        </h2>
        
        <p className="text-lg md:text-2xl text-slate-600 font-light max-w-2xl leading-relaxed">
          {description}
        </p>

        <div className="mt-8 w-full">
          {children}
        </div>
      </motion.div>
    </section>
  );
}
