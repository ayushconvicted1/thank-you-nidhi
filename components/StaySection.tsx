"use client";

import { motion } from "framer-motion";
import { Anchor } from "lucide-react";

export default function StaySection() {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden bg-slate-950 py-20">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-950 via-slate-950 to-black opacity-90" />
      
      {/* Stars */}
      {[...Array(50)].map((_, i) => (
        <motion.div 
          key={i}
          className="absolute bg-white rounded-full shadow-[0_0_4px_white]"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            width: Math.random() * 2 + 1,
            height: Math.random() * 2 + 1,
          }}
          animate={{ opacity: [0.2, 1, 0.2], scale: [1, 1.5, 1] }}
          transition={{ duration: Math.random() * 3 + 2, repeat: Infinity }}
        />
      ))}

      <div className="relative z-10 flex flex-col items-center justify-center text-center p-6">
        
        {/* Anchor Container */}
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-12 relative"
        >
          <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full" />
          <Anchor size={90} className="text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.8)] relative z-10" strokeWidth={1.5} />
          
          {/* Orbiting particles */}
          <motion.div 
            className="absolute inset-0 -m-8 border border-white/20 rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          >
            <div className="w-2 h-2 bg-blue-300 rounded-full absolute top-0 left-1/2 -translate-x-1/2 blur-[1px]" />
          </motion.div>
        </motion.div>

        {/* Text Container */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h2 className="text-6xl md:text-8xl font-serif font-bold text-white mb-6 drop-shadow-2xl">
            For Not Leaving.
          </h2>
          <p className="text-xl md:text-3xl font-light text-slate-300 max-w-3xl leading-relaxed drop-shadow-md">
            In a world where people drift apart, thank you for being the anchor that stayed.
            <br className="hidden md:block" /> Your presence is the promise kept without words.
          </p>
        </motion.div>

      </div>
    </section>
  );
}
