"use client";
import { motion } from 'framer-motion';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-md border-b border-white/5 bg-black/20">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <motion.span 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          className="font-mono font-bold text-2xl tracking-tighter"
        >
          hELLOw<span className="text-emerald-500 text-glow">_</span>
        </motion.span>
        <div className="hidden md:flex gap-10 text-xs font-bold tracking-widest text-slate-400">
          <a href="#projects" className="hover:text-emerald-400 transition-colors">PROJECTS</a>
          <a href="https://www.linkedin.com/in/sakibul-hassan-omi-107497241/" className="text-emerald-400 border border-emerald-500/20 px-5 py-2 rounded-full hover:bg-emerald-500 hover:text-black transition-all">
            GET IN TOUCH
          </a>
        </div>
      </div>
    </nav>
  );
}