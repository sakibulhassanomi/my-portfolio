"use client";
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="pt-40 pb-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="inline-block px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold mb-8 tracking-[0.2em] uppercase">
          Based in Dhaka, Bangladesh
        </div>
        <h1 className="text-6xl md:text-8xl font-black mb-8 leading-[0.9] tracking-tighter">
          Engineering <br />
          <span className="text-emerald-500 text-glow">Intelligence.</span>
        </h1>
        <p className="text-slate-400 text-lg md:text-xl max-w-lg mb-10 leading-relaxed font-medium">
          B.Sc. student at <span className="text-white">Daffodil International University</span> specializing in Predictive Models and AI-driven automation.
        </p>
        <button className="group bg-white text-black px-10 py-5 rounded-full font-black flex items-center gap-3 hover:bg-emerald-400 transition-all active:scale-95">
          EXPLORE PROJECTS <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </motion.div>
    </section>
  );
}