"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-20 text-center relative z-10 bg-gradient-to-b from-black to-slate-900 text-slate-400">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="flex flex-col items-center gap-4"
      >
        <p className="font-serif italic text-lg">
          With endless gratitude,
        </p>
        
        <div className="flex items-center gap-2 text-rose-500">
          <Heart size={16} fill="currentColor" />
        </div>

        <h3 className="text-2xl md:text-3xl font-serif text-slate-300">
          Ayush
        </h3>
      </motion.div>
    </footer>
  );
}
