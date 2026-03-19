import { Github, ExternalLink, ShieldCheck, Zap, Microscope } from 'lucide-react';

interface ProjectProps {
  title: string;
  description: string;
  tags: string[];
  type: 'AI' | 'Research' | 'Automation';
}

export default function ProjectCard({ title, description, tags, type }: ProjectProps) {
  const icons = {
    AI: <Zap size={20} />,
    Research: <ShieldCheck size={20} />,
    Automation: <Microscope size={20} />
  };

  return (
    <div className="group p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-emerald-500/40 hover:bg-white/[0.04] transition-all duration-500 relative overflow-hidden">
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
        {icons[type]}
      </div>
      
      <div className="flex justify-between mb-8">
        <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(16,185,129,0.1)]">
          {icons[type]}
        </div>
        <div className="flex gap-3">
          <Github size={18} className="text-slate-600 hover:text-white transition-colors cursor-pointer" />
          <ExternalLink size={18} className="text-slate-600 hover:text-white transition-colors cursor-pointer" />
        </div>
      </div>

      <span className="text-[9px] font-bold tracking-[0.2em] text-emerald-500 uppercase mb-2 block">{type} UNIT</span>
      <h3 className="text-2xl font-bold mb-3 group-hover:text-emerald-400 transition-colors italic leading-tight">{title}</h3>
      <p className="text-slate-400 text-sm leading-relaxed mb-8">{description}</p>
      
      <div className="flex flex-wrap gap-2">
        {tags.map(tag => (
          <span key={tag} className="text-[10px] font-bold text-slate-500 border border-white/10 px-3 py-1 rounded-md uppercase tracking-widest bg-black/40">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}