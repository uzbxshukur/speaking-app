import React from "react";
import { Award, BookOpen, Sparkles, TrendingUp, Sun, Moon, Info, Play } from "lucide-react";
import { motion } from "motion/react";

interface HeaderProps {
  stats: {
    topicsStudied: number;
    wordsLearned: number;
    averageBand: string;
    totalEvaluations: number;
  };
  isDark: boolean;
  onToggleTheme: () => void;
  showAbout: boolean;
  onToggleAbout: () => void;
  onGoToDashboard: () => void;
}

export default function Header({ 
  stats, 
  isDark, 
  onToggleTheme, 
  showAbout, 
  onToggleAbout, 
  onGoToDashboard 
}: HeaderProps) {
  return (
    <header 
      id="ielts-header" 
      className="border-b border-[#ffd700]/25 bg-[#0b1329]/80 backdrop-blur-xl sticky top-0 z-50 transition-all duration-300 shadow-lg shadow-black/30"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between py-4 gap-4">
          {/* Brand/Title */}
          <div 
            className="flex items-center gap-3 cursor-pointer select-none group" 
            onClick={onGoToDashboard}
            title="Go to main dashboard"
          >
            <div className="p-3 bg-gradient-to-tr from-[#ffd700] to-amber-500 rounded-xl text-[#0b1329] shadow-md shadow-[#ffd700]/20 group-hover:scale-105 transition-transform duration-300">
              <BookOpen className="w-6 h-6 font-bold" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black tracking-wider text-[#ffd700] uppercase bg-[#ffd700]/10 border border-[#ffd700]/30 px-2 py-0.5 rounded">
                  IELTS Speaking
                </span>
                <span className="text-[10px] font-bold text-gray-400">v1.2</span>
              </div>
              <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight font-sans group-hover:text-[#ffd700] transition-colors duration-200">
                IELTS Speaking Master
              </h1>
            </div>
          </div>

          {/* Quick Stats Grid & Controls */}
          <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
            <div className="flex flex-wrap items-center gap-3 bg-slate-950/40 p-1.5 rounded-2xl border border-white/10 backdrop-blur-sm">
              {/* Stat 1: Studied */}
              <div className="px-3 py-1.5 rounded-xl premium-chip-glass flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-emerald-400" />
                <div>
                  <div className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Studied</div>
                  <div className="text-xs font-extrabold text-white">{stats.topicsStudied} / 20 Topics</div>
                </div>
              </div>

              {/* Stat 2: Vocab Box */}
              <div className="px-3 py-1.5 rounded-xl premium-chip-glass flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-purple-400" />
                <div>
                  <div className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Vocab Box</div>
                  <div className="text-xs font-extrabold text-white">{stats.wordsLearned} Words</div>
                </div>
              </div>

              {/* Stat 3: Avg Band / Practice Now CTA */}
              <div 
                onClick={onGoToDashboard}
                className="px-3 py-1.5 rounded-xl premium-chip-glass hover:border-[#ffd700]/30 flex items-center gap-2 cursor-pointer transition-colors"
                title="Click to start practicing"
              >
                <Award className="w-4 h-4 text-[#ffd700]" />
                <div>
                  <div className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Avg Band</div>
                  <div className="text-xs font-extrabold text-[#ffd700] flex items-center gap-1">
                    {stats.averageBand !== "N/A" ? `Band ${stats.averageBand}` : "Practice Now"}
                    {stats.averageBand === "N/A" && <Play className="w-2.5 h-2.5 fill-current" />}
                  </div>
                </div>
              </div>
            </div>

            {/* About App Link/Button */}
            <motion.button
              id="about-toggle-btn"
              onClick={onToggleAbout}
              whileTap={{ scale: 0.95 }}
              whileHover={{ scale: 1.05 }}
              className={`px-3.5 py-2 rounded-xl border flex items-center gap-1.5 text-xs font-extrabold transition-all cursor-pointer shadow-sm ${
                showAbout
                  ? "bg-[#ffd700] text-[#0b1329] border-[#ffd700] font-black"
                  : "bg-white/5 border-white/10 text-gray-300 hover:bg-white/10 hover:border-[#ffd700]/35 hover:text-white"
              }`}
              title="About Developer, Privacy Policy & Terms"
            >
              <Info className="w-4 h-4" />
              <span>About App</span>
            </motion.button>

            {/* Premium Theme Toggle Button */}
            <motion.button
              id="theme-toggle-btn"
              onClick={onToggleTheme}
              whileTap={{ scale: 0.95 }}
              whileHover={{ scale: 1.05 }}
              className="p-2.5 rounded-xl border bg-white/5 border-white/10 hover:bg-[#ffd700]/10 hover:border-[#ffd700] hover:ring-2 hover:ring-[#ffd700]/25 text-[#ffd700] shadow-sm transition-all cursor-pointer flex items-center justify-center focus:outline-none"
              title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {isDark ? (
                <Moon className="w-4.5 h-4.5 text-[#ffd700]" />
              ) : (
                <Sun className="w-4.5 h-4.5 text-[#b8860b]" />
              )}
            </motion.button>
          </div>
        </div>
      </div>
    </header>
  );
}

