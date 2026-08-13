import React from "react";
import { ChevronRight, CheckCircle2 } from "lucide-react";
import { IELTSTopic } from "../data/ieltsTopics";
import TopicIcon from "./TopicIcon";
import { motion } from "motion/react";

interface TopicCardProps {
  key?: React.Key;
  topic: IELTSTopic;
  onSelect: (topic: IELTSTopic) => void;
  learnedCount: number;
  isCompleted: boolean;
  isHighlighted?: boolean;
}

export default function TopicCard({ topic, onSelect, learnedCount, isCompleted, isHighlighted }: TopicCardProps) {
  // Ultra-premium glowing color schemes for glass cards matching the screenshot exactly
  const colorMap: Record<string, { bg: string; text: string; border: string; glow: string; pill: string; iconBg: string }> = {
    emerald: {
      bg: "from-emerald-500/10 to-transparent",
      text: "text-emerald-400",
      border: "border-emerald-500/20 hover:border-emerald-500/40",
      glow: "shadow-[0_0_20px_rgba(16,185,129,0.25)]",
      pill: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20",
      iconBg: "bg-emerald-950/50 text-emerald-400 border-emerald-500/30"
    },
    blue: {
      bg: "from-blue-500/10 to-transparent",
      text: "text-blue-400",
      border: "border-blue-500/20 hover:border-blue-500/40",
      glow: "shadow-[0_0_20px_rgba(59,130,246,0.25)]",
      pill: "bg-blue-500/10 text-blue-300 border-blue-500/20",
      iconBg: "bg-blue-950/50 text-blue-400 border-blue-500/30"
    },
    indigo: {
      bg: "from-indigo-500/10 to-transparent",
      text: "text-indigo-400",
      border: "border-indigo-500/20 hover:border-indigo-500/40",
      glow: "shadow-[0_0_20px_rgba(99,102,241,0.25)]",
      pill: "bg-indigo-500/10 text-indigo-300 border-indigo-500/20",
      iconBg: "bg-indigo-950/50 text-indigo-400 border-indigo-500/30"
    },
    violet: {
      bg: "from-violet-500/10 to-transparent",
      text: "text-violet-400",
      border: "border-violet-500/20 hover:border-violet-500/40",
      glow: "shadow-[0_0_20px_rgba(139,92,246,0.25)]",
      pill: "bg-violet-500/10 text-violet-300 border-violet-500/20",
      iconBg: "bg-violet-950/50 text-violet-400 border-violet-500/30"
    },
    purple: {
      bg: "from-purple-500/10 to-transparent",
      text: "text-purple-400",
      border: "border-purple-500/20 hover:border-purple-500/40",
      glow: "shadow-[0_0_20px_rgba(168,85,247,0.25)]",
      pill: "bg-purple-500/10 text-purple-300 border-purple-500/20",
      iconBg: "bg-purple-950/50 text-purple-400 border-purple-500/30"
    },
    rose: {
      bg: "from-rose-500/10 to-transparent",
      text: "text-rose-400",
      border: "border-rose-500/20 hover:border-rose-500/40",
      glow: "shadow-[0_0_20px_rgba(244,63,94,0.25)]",
      pill: "bg-rose-500/10 text-rose-300 border-rose-500/20",
      iconBg: "bg-rose-950/50 text-rose-400 border-rose-500/30"
    },
    amber: {
      bg: "from-amber-500/10 to-transparent",
      text: "text-amber-400",
      border: "border-amber-500/20 hover:border-amber-500/40",
      glow: "shadow-[0_0_20px_rgba(245,158,11,0.25)]",
      pill: "bg-amber-500/10 text-amber-300 border-amber-500/20",
      iconBg: "bg-amber-950/50 text-amber-400 border-amber-500/30"
    },
    sky: {
      bg: "from-sky-500/10 to-transparent",
      text: "text-sky-400",
      border: "border-sky-500/20 hover:border-sky-500/40",
      glow: "shadow-[0_0_20px_rgba(14,165,233,0.25)]",
      pill: "bg-sky-500/10 text-sky-300 border-sky-500/20",
      iconBg: "bg-sky-950/50 text-sky-400 border-sky-500/30"
    },
    pink: {
      bg: "from-pink-500/10 to-transparent",
      text: "text-pink-400",
      border: "border-pink-500/20 hover:border-pink-500/40",
      glow: "shadow-[0_0_20px_rgba(236,72,153,0.25)]",
      pill: "bg-pink-500/10 text-pink-300 border-pink-500/20",
      iconBg: "bg-pink-950/50 text-pink-400 border-pink-500/30"
    },
    cyan: {
      bg: "from-cyan-500/10 to-transparent",
      text: "text-cyan-400",
      border: "border-cyan-500/20 hover:border-cyan-500/40",
      glow: "shadow-[0_0_20px_rgba(6,182,212,0.25)]",
      pill: "bg-cyan-500/10 text-cyan-300 border-cyan-500/20",
      iconBg: "bg-cyan-950/50 text-cyan-400 border-cyan-500/30"
    },
    teal: {
      bg: "from-teal-500/10 to-transparent",
      text: "text-teal-400",
      border: "border-teal-500/20 hover:border-teal-500/40",
      glow: "shadow-[0_0_20px_rgba(20,184,166,0.25)]",
      pill: "bg-teal-500/10 text-teal-300 border-teal-500/20",
      iconBg: "bg-teal-950/50 text-teal-400 border-teal-500/30"
    },
    orange: {
      bg: "from-orange-500/10 to-transparent",
      text: "text-orange-400",
      border: "border-orange-500/20 hover:border-orange-500/40",
      glow: "shadow-[0_0_20px_rgba(249,115,22,0.25)]",
      pill: "bg-orange-500/10 text-orange-300 border-orange-500/20",
      iconBg: "bg-orange-950/50 text-orange-400 border-orange-500/30"
    },
    red: {
      bg: "from-red-500/10 to-transparent",
      text: "text-red-400",
      border: "border-red-500/20 hover:border-red-500/40",
      glow: "shadow-[0_0_20px_rgba(239,68,68,0.25)]",
      pill: "bg-red-500/10 text-red-300 border-red-500/20",
      iconBg: "bg-red-950/50 text-red-400 border-red-500/30"
    }
  };

  const scheme = colorMap[topic.color] || colorMap.blue;
  const totalVocab = topic.vocabulary.length + topic.idioms.length;

  return (
    <motion.div
      id={`topic-card-${topic.id}`}
      layoutId={`topic-card-container-${topic.id}`}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      animate={isHighlighted ? { scale: [1, 1.03, 1], rotate: [0, 0.5, -0.5, 0] } : {}}
      transition={isHighlighted ? { repeat: 1, duration: 0.5 } : {}}
      onClick={() => onSelect(topic)}
      className={`group relative cursor-pointer flex flex-col rounded-2xl p-5 transition-all duration-300 overflow-hidden premium-glass premium-glass-hover premium-glass-shimmer ${
        isHighlighted
          ? "border-[#ffd700] ring-4 ring-[#ffd700]/30 scale-[1.03] shadow-lg shadow-[#ffd700]/20 z-10"
          : ""
      }`}
    >
      {/* Dynamic Background subtle glowing gradient */}
      <div className={`absolute top-0 right-0 w-32 h-32 rounded-full filter blur-3xl opacity-10 bg-gradient-to-br ${scheme.bg} transition-all duration-300 group-hover:scale-150`} />

      {/* Card Header */}
      <div className="flex justify-between items-start mb-4">
        {/* Glow-highlighted Theme Icon */}
        <div className={`p-3 rounded-xl border ${scheme.iconBg} ${scheme.glow} transition-all duration-300 group-hover:scale-110`}>
          <TopicIcon name={topic.icon} className="w-5 h-5 font-bold" />
        </div>
        
        {/* Progress labels */}
        <div className="flex items-center gap-1.5">
          {isCompleted && (
            <span className="flex items-center text-emerald-400 bg-emerald-500/15 px-2 py-0.5 rounded-full text-[10px] font-extrabold border border-emerald-500/30 shadow-sm">
              <CheckCircle2 className="w-3 h-3 mr-1" /> Checked
            </span>
          )}
          <span className="text-[10px] font-black tracking-wider text-gray-200 bg-slate-900/60 px-2.5 py-1 rounded-lg border border-[#ffd700]/20 uppercase shadow-sm flex items-center gap-1">
            <span className="gold-white-gradient-text">{learnedCount}/{totalVocab}</span>
            <span className="text-[8px] text-gray-400 font-bold ml-0.5">Vocab</span>
          </span>
        </div>
      </div>

      {/* Card Title */}
      <h3 className="text-base font-extrabold text-white group-hover:text-[#ffd700] tracking-tight transition-colors duration-200 mb-2 glass-text-shadow">
        {topic.title}
      </h3>

      {/* Subtopic Chips - Glass style */}
      <div className="flex flex-wrap gap-1.5 mb-5 flex-grow">
        {topic.questionTypes.slice(0, 3).map((type, idx) => (
          <span
            key={idx}
            className="text-[10.5px] font-bold text-gray-200 px-2.5 py-1 rounded-lg premium-chip-glass"
          >
            {type}
          </span>
        ))}
        {topic.questionTypes.length > 3 && (
          <span className="text-[10.5px] font-extrabold text-[#ffd700]/90 bg-[#ffd700]/10 border border-[#ffd700]/30 rounded-lg px-2.5 py-1 premium-chip-glass">
            +{topic.questionTypes.length - 3} more
          </span>
        )}
      </div>

      {/* Practice Workbench footer button - matching prompt perfectly */}
      <div className="flex items-center justify-between pt-3.5 border-t border-white/5 group-hover:border-[#ffd700]/20 transition-colors">
        <span className="text-xs font-bold text-gray-400 group-hover:text-[#ffd700] transition-colors">
          Practice workbench
        </span>
        <div className="p-1.5 rounded-xl bg-white/5 border border-white/10 group-hover:bg-[#ffd700]/10 group-hover:border-[#ffd700]/30 group-hover:text-[#ffd700] text-gray-400 transition-all">
          <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
        </div>
      </div>
    </motion.div>
  );
}
