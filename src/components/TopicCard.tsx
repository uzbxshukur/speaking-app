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
  // Map color names to safe Tailwind classes
  const colorMap: Record<string, { bg: string; text: string; border: string; glow: string; pill: string }> = {
    emerald: {
      bg: "bg-emerald-50 dark:bg-emerald-500/10",
      text: "text-emerald-700 dark:text-emerald-400",
      border: "border-emerald-100 dark:border-emerald-500/20",
      glow: "shadow-emerald-100 dark:shadow-emerald-950",
      pill: "bg-emerald-100/60 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300"
    },
    blue: {
      bg: "bg-blue-50 dark:bg-blue-500/10",
      text: "text-blue-700 dark:text-blue-400",
      border: "border-blue-100 dark:border-blue-500/20",
      glow: "shadow-blue-100 dark:shadow-blue-950",
      pill: "bg-blue-100/60 dark:bg-blue-500/20 text-blue-800 dark:text-blue-300"
    },
    indigo: {
      bg: "bg-indigo-50 dark:bg-indigo-500/10",
      text: "text-indigo-700 dark:text-indigo-400",
      border: "border-indigo-100 dark:border-indigo-500/20",
      glow: "shadow-indigo-100 dark:shadow-indigo-950",
      pill: "bg-indigo-100/60 dark:bg-indigo-500/20 text-indigo-800 dark:text-indigo-300"
    },
    violet: {
      bg: "bg-violet-50 dark:bg-violet-500/10",
      text: "text-violet-700 dark:text-violet-400",
      border: "border-violet-100 dark:border-violet-500/20",
      glow: "shadow-violet-100 dark:shadow-violet-950",
      pill: "bg-violet-100/60 dark:bg-violet-500/20 text-violet-800 dark:text-violet-300"
    },
    purple: {
      bg: "bg-purple-50 dark:bg-purple-500/10",
      text: "text-purple-700 dark:text-purple-400",
      border: "border-purple-100 dark:border-purple-500/20",
      glow: "shadow-purple-100 dark:shadow-purple-950",
      pill: "bg-purple-100/60 dark:bg-purple-500/20 text-purple-800 dark:text-purple-300"
    },
    rose: {
      bg: "bg-rose-50 dark:bg-rose-500/10",
      text: "text-rose-700 dark:text-rose-400",
      border: "border-rose-100 dark:border-rose-500/20",
      glow: "shadow-rose-100 dark:shadow-rose-950",
      pill: "bg-rose-100/60 dark:bg-rose-500/20 text-rose-800 dark:text-rose-300"
    },
    amber: {
      bg: "bg-amber-50 dark:bg-amber-500/10",
      text: "text-amber-700 dark:text-amber-400",
      border: "border-amber-100 dark:border-amber-500/20",
      glow: "shadow-amber-100 dark:shadow-amber-950",
      pill: "bg-amber-100/60 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300"
    },
    sky: {
      bg: "bg-sky-50 dark:bg-sky-500/10",
      text: "text-sky-700 dark:text-sky-400",
      border: "border-sky-100 dark:border-sky-500/20",
      glow: "shadow-sky-100 dark:shadow-sky-950",
      pill: "bg-sky-100/60 dark:bg-sky-500/20 text-sky-800 dark:text-sky-300"
    },
    pink: {
      bg: "bg-pink-50 dark:bg-pink-500/10",
      text: "text-pink-700 dark:text-pink-400",
      border: "border-pink-100 dark:border-pink-500/20",
      glow: "shadow-pink-100 dark:shadow-pink-950",
      pill: "bg-pink-100/60 dark:bg-pink-500/20 text-pink-800 dark:text-pink-300"
    },
    cyan: {
      bg: "bg-cyan-50 dark:bg-cyan-500/10",
      text: "text-cyan-700 dark:text-cyan-400",
      border: "border-cyan-100 dark:border-cyan-500/20",
      glow: "shadow-cyan-100 dark:shadow-cyan-950",
      pill: "bg-cyan-100/60 dark:bg-cyan-500/20 text-cyan-800 dark:text-cyan-300"
    },
    teal: {
      bg: "bg-teal-50 dark:bg-teal-500/10",
      text: "text-teal-700 dark:text-teal-400",
      border: "border-teal-100 dark:border-teal-500/20",
      glow: "shadow-teal-100 dark:shadow-teal-950",
      pill: "bg-teal-100/60 dark:bg-teal-500/20 text-teal-800 dark:text-teal-300"
    },
    orange: {
      bg: "bg-orange-50 dark:bg-orange-500/10",
      text: "text-orange-700 dark:text-orange-400",
      border: "border-orange-100 dark:border-orange-500/20",
      glow: "shadow-orange-100 dark:shadow-orange-950",
      pill: "bg-orange-100/60 dark:bg-orange-500/20 text-orange-800 dark:text-orange-300"
    },
    red: {
      bg: "bg-red-50 dark:bg-red-500/10",
      text: "text-red-700 dark:text-red-400",
      border: "border-red-100 dark:border-red-500/20",
      glow: "shadow-red-100 dark:shadow-red-950",
      pill: "bg-red-100/60 dark:bg-red-500/20 text-red-800 dark:text-red-300"
    }
  };

  const scheme = colorMap[topic.color] || colorMap.blue;
  const totalVocab = topic.vocabulary.length + topic.idioms.length;

  return (
    <motion.div
      id={`topic-card-${topic.id}`}
      layoutId={`topic-card-container-${topic.id}`}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      animate={isHighlighted ? { scale: [1, 1.03, 1], rotate: [0, 0.5, -0.5, 0] } : {}}
      transition={isHighlighted ? { repeat: 1, duration: 0.5 } : {}}
      onClick={() => onSelect(topic)}
      className={`group relative cursor-pointer flex flex-col bg-white dark:bg-gray-900 border rounded-2xl p-5 hover:shadow-xl dark:hover:shadow-black/40 transition-all duration-300 overflow-hidden ${
        isHighlighted
          ? "border-amber-500 dark:border-amber-400 ring-4 ring-amber-500/30 scale-[1.03] shadow-lg shadow-amber-500/20 z-10"
          : "border-gray-150 dark:border-gray-800 hover:border-amber-400/80 dark:hover:border-amber-500/60"
      }`}
    >
      {/* Background Subtle Gradient Glow */}
      <div className={`absolute top-0 right-0 w-24 h-24 rounded-full filter blur-2xl opacity-15 ${scheme.bg} transition-all duration-300 group-hover:scale-150`} />

      {/* Card Header */}
      <div className="flex justify-between items-start mb-4">
        <div className={`p-2.5 rounded-xl border ${scheme.border} ${scheme.bg} ${scheme.text} transition-all duration-300 group-hover:scale-105`}>
          <TopicIcon name={topic.icon} className="w-5 h-5 font-bold" />
        </div>
        
        <div className="flex items-center gap-1.5">
          {isCompleted && (
            <span className="flex items-center text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 px-2 py-0.5 rounded-full text-[10px] font-medium border border-emerald-100 dark:border-emerald-500/20">
              <CheckCircle2 className="w-3 h-3 mr-1" /> Checked
            </span>
          )}
          <span className="text-[10px] font-semibold text-gray-400 dark:text-gray-500 bg-gray-50 dark:bg-gray-800/60 px-2.5 py-0.5 rounded-full border border-gray-100 dark:border-gray-800/80">
            {learnedCount}/{totalVocab} Vocab
          </span>
        </div>
      </div>

      {/* Title */}
      <h3 className="text-base font-bold text-gray-900 dark:text-gray-100 group-hover:text-amber-700 dark:group-hover:text-amber-400 tracking-tight transition-colors duration-200 mb-2">
        {topic.title}
      </h3>

      {/* Subtypes/Question types list */}
      <div className="flex flex-wrap gap-1.5 mb-5 flex-grow">
        {topic.questionTypes.slice(0, 3).map((type, idx) => (
          <span
            key={idx}
            className="text-[10.5px] font-medium text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-800/40 border border-gray-100 dark:border-gray-800/80 rounded-lg px-2 py-0.5"
          >
            {type}
          </span>
        ))}
        {topic.questionTypes.length > 3 && (
          <span className="text-[10.5px] font-semibold text-gray-400 dark:text-gray-500 bg-gray-50 dark:bg-gray-800/40 border border-gray-100 dark:border-gray-800/80 rounded-lg px-2 py-0.5">
            +{topic.questionTypes.length - 3} more
          </span>
        )}
      </div>

      {/* Card Footer Button */}
      <div className="flex items-center justify-between pt-3 border-t border-gray-50 dark:border-gray-800/80 group-hover:border-amber-100 dark:group-hover:border-amber-900/40 transition-colors">
        <span className="text-xs font-semibold text-gray-400 dark:text-gray-500 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
          Practice workbench
        </span>
        <div className="p-1 rounded-lg bg-gray-50 dark:bg-gray-800/60 group-hover:bg-amber-50 dark:group-hover:bg-amber-500/10 group-hover:text-amber-700 dark:group-hover:text-amber-400 text-gray-400 dark:text-gray-500 transition-all">
          <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
        </div>
      </div>
    </motion.div>
  );
}
