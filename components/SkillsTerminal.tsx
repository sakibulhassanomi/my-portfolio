"use client";
import { motion } from 'framer-motion';

export default function SkillsTerminal() {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="bg-[#0a0a0a] border border-white/10 rounded-2xl overflow-hidden shadow-2xl font-mono text-sm hidden lg:block"
    >
      <div className="flex gap-2 p-4 bg-white/5 border-b border-white/5">
        <div className="w-3 h-3 rounded-full bg-red-500/40" />
        <div className="w-3 h-3 rounded-full bg-yellow-500/40" />
        <div className="w-3 h-3 rounded-full bg-emerald-500/40" />
        <span className="ml-2 text-slate-500 text-xs">About myself</span>
      </div>
      <div className="p-8 space-y-4">
        <p className="text-emerald-500">{">>>"} fetch -- info </p>
        <p className="text-slate-300">Name: <span className="text-blue-400">Md. Sakibul Hassan Omi</span> </p>
        <p className="text-slate-300">Institution: <span className="text-blue-400">Daffodil International University</span> </p>
        <p className="text-slate-300">Work/Present: <span className="text-blue-400">Business Development Executive, Betopia Group</span></p>
        <p className="text-slate-300">Previous: <span className="text-blue-400">Research Assistant, DIU Data Science Lab</span></p>
        
        <p className="text-emerald-500 mt-6">{">>>"} fetch -- skills</p>
        <div className="grid grid-cols-2 gap-4 text-slate-400">
          <div className="flex items-center gap-2"><span>[1]</span> Python / C++ / C </div>
          <div className="flex items-center gap-2"><span>[2]</span> Machine Learning </div>
          <div className="flex items-center gap-2"><span>[3]</span> Data Science </div>
          <div className="flex items-center gap-2"><span>[4]</span> SQL / JS </div>
        </div>
        
        <p className="animate-pulse text-emerald-500 mt-6">█</p>
      </div>
    </motion.div>
  );
}