"use client";
import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, ExternalLink, Terminal, Cpu, ShieldCheck, Microscope } from 'lucide-react';
import Navbar from '@/components/Navbar';
import SkillsTerminal from '@/components/SkillsTerminal';
import ProjectCard from '@/components/ProjectCard';

export default function Home() {
  // Projects derived from CV [cite: 25-44]
  const myProjects = [
    {
      title: "Vision Transformer Retinal Classification",
      description: "Developed a deep learning model using ViT to classify retinal diseases from OCT images, using Keras and XAI for diagnostic precision.",
      tags: ["Python", "ViT", "Keras", "XAI"],
      type: "AI" as const
    },
    {
      title: "Brain Tumor Classification (CNN)",
      description: "Classified MRI scans using CNN and Transfer Learning, implementing Grad-CAM for explainable clinically relevant predictions.",
      tags: ["CNN", "Transfer Learning", "Grad-CAM", "XAI"],
      type: "AI" as const
    },
    {
      title: "Smart Attendance System",
      description: "Face recognition system using FaceNet and OpenCV for real-time database logging and automated attendance.",
      tags: ["OpenCV", "FaceNet", "Flask", "MySQL"],
      type: "Automation" as const
    },
    {
      title: "Smart IoT Greenhouse",
      description: "Automated climate and irrigation system using ESP32 with remote monitoring via Blynk Cloud.",
      tags: ["IoT", "ESP32", "Sensors", "Automation"],
      type: "Automation" as const
    },
    {
      title: "Healthcare Web Portal",
      description: "Fullstack dynamic web application with real-time cloud integration via Firebase and MongoDB.",
      tags: ["PHP", "MongoDB", "Firebase", "JavaScript"],
      type: "Automation" as const
    }
  ];

  return (
    <main className="px-6 relative min-h-screen">
      {/* Tech Grid Background Overlay */}
      <div className="fixed inset-0 -z-10 opacity-[0.05] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      
      <Navbar />
      
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center pt-32 lg:pt-48 pb-20">
        <motion.section 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <div className="inline-block px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold tracking-[0.2em] uppercase">
            B.Sc. in CSE | Problem solver | AI/ML Enthusiast
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black leading-[0.9] tracking-tighter">
            Hey! I&apos;m <br />
            <span className="text-emerald-500 text-glow">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Omi_</span>
          </h1>
          
          <p className="text-slate-400 text-lg md:text-xl max-w-xl leading-relaxed font-medium">
            Expertise in Data Analysis, Competitive Programming, Software Development. 
            Qualified research experience in Machine Learning and Deep Learning.
          </p>
          
          <div className="flex gap-4 pt-4">
            <a href="#projects" className="bg-emerald-500 text-black px-10 py-4 rounded-full font-black text-sm hover:scale-105 transition-transform shadow-[0_0_20px_rgba(16,185,129,0.3)]">
              VIEW RESEARCH
            </a>
            <a href="https://github.com/sakibulhassanomi" target="_blank" className="border border-white/20 text-white px-10 py-4 rounded-full font-black text-sm hover:bg-white/5 transition-colors">
              GITHUB
            </a>
          </div>
        </motion.section>

        {/* Profile Image with Gradient View */}
        <motion.section 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative flex items-center justify-center w-full px-4 lg:px-0"
        >
          <div className="relative group w-full max-w-[320px] md:max-w-[450px]">
            {/* Animated Gradient Glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500 to-blue-600 blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500" />
            
            {/* Image Container */}
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[30px] md:rounded-[40px] border border-white/10 bg-zinc-900 shadow-2xl">
              <Image 
                src="/profile.png" 
                alt="Md. Sakibul Hassan Omi"
                fill
                sizes="(max-width: 768px) 100vw, 450px"
                className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                priority
              />
              {/* Bottom Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            </div>
          </div>
        </motion.section>
      </div>

      {/* Profile Manifest (Terminal) */}
      <section id="terminal" className="max-w-4xl mx-auto py-32">
        <div className="mb-16 text-center">
          <h2 className="text-xs font-bold tracking-[0.4em] text-emerald-500 uppercase mb-4">Core Competencies</h2>
          <h3 className="text-4xl font-black tracking-tight uppercase italic">/System_Logs</h3>
        </div>
        <SkillsTerminal />
      </section>

      {/* Works Gallery */}
      <section id="projects" className="max-w-7xl mx-auto py-32">
        <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="h-[2px] w-12 bg-emerald-500" />
              <h2 className="text-sm font-bold tracking-[0.3em] text-emerald-500 uppercase">Project Portfolio</h2>
            </div>
            <h3 className="text-6xl font-black italic tracking-tighter uppercase">/Works</h3>
          </div>
          <p className="text-slate-500 font-mono text-sm max-w-xs uppercase tracking-tighter">
            Focusing on Software Development and Data Science
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {myProjects.map((p, i) => (
            <ProjectCard key={i} {...p} />
          ))}
        </div>
      </section>

      {/* Footer / Contact */}
      <footer className="py-24 border-t border-white/5 text-center space-y-10 bg-gradient-to-b from-transparent to-emerald-500/5">
        <div className="space-y-2">
          <h3 className="text-3xl font-black italic tracking-tight">LET&apos;S BUILD THE FUTURE.</h3>
          <p className="text-slate-400 max-w-md mx-auto text-sm">
            Committed to leveraging research and development to solve complex, real-world problems[cite: 9].
          </p>
        </div>
        
        <div className="flex justify-center gap-10">
          <a href="mailto:sakibomi021@gmail.com" className="text-slate-400 hover:text-emerald-400 transition-colors"><Mail size={24} /></a>
          <a href="https://linkedin.com/in/sakibul-hassan-omi-107497241/" className="text-slate-400 hover:text-emerald-400 transition-colors"><Linkedin size={24} /></a>
          <a href="https://github.com/sakibulhassanomi" className="text-slate-400 hover:text-emerald-400 transition-colors"><Github size={24} /></a>
        </div>
        
        <div className="pt-10 space-y-2">
          <p className="text-slate-700 font-mono text-[10px] tracking-[0.3em] uppercase">
            Md. Sakibul Hassan Omi | Contact : sakibomi021@gmail.com
          </p>
          <p className="text-slate-800 font-mono text-[9px] tracking-[0.2em] uppercase">
            Built with Next.js & Tailwind CSS v4
          </p>
        </div>
      </footer>
    </main>
  );
}
