"use client";

import { motion, Variants } from "framer-motion";

const textVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 1,
      ease: "easeInOut",
    },
  }),
};

export default function HeroSection() {
  const line1 = "Nidhi...".split("");
  const line2 = "Thank You.".split("");

  return (
    <section className="h-screen flex flex-col items-center justify-center text-center px-4 relative z-10">
      <div className="mb-4">
        {line1.map((char, i) => (
          <motion.span
            key={i}
            custom={i}
            variants={textVariants}
            initial="hidden"
            animate="visible"
            className="text-4xl md:text-6xl lg:text-7xl font-light text-slate-700 font-serif inline-block"
            style={{ marginRight: char === " " ? "0.5em" : "0.05em" }}
          >
            {char}
          </motion.span>
        ))}
      </div>
      
      <div>
        {line2.map((char, i) => (
          <motion.span
            key={i}
            custom={i + line1.length}
            variants={textVariants}
            initial="hidden"
            animate="visible"
            className="text-5xl md:text-7xl lg:text-8xl font-bold text-gradient inline-block"
            style={{ marginRight: char === " " ? "0.5em" : "0.05em" }}
          >
            {char}
          </motion.span>
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1.5 }}
        className="mt-8 text-lg md:text-xl text-slate-500 font-light"
      >
        For being the light I didn't know I needed.
      </motion.p>
      
      <motion.div
        className="absolute bottom-10"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 3, duration: 1, repeat: Infinity, repeatType: "reverse" }}
      >
        <div className="w-6 h-10 border border-slate-300 rounded-full flex justify-center p-2">
          <div className="w-1 h-3 bg-slate-400 rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}
