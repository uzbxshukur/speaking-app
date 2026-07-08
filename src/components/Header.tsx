import React from "react";
import { Award, BookOpen, Sparkles, TrendingUp, Sun, Moon, Info } from "lucide-react";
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
    <header id="ielts-header" className="border-b border-gray-100 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md sticky top-0 z-50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between py-4 gap-4">
          {/* Brand/Title */}
          <div 
            className="flex items-center gap-3 cursor-pointer select-none group" 
            onClick={onGoToDashboard}
            title="Go to main dashboard"
          >
            <div className="p-2.5 bg-gradient-to-tr from-amber-500 to-amber-600 rounded-xl text-white shadow-md shadow-amber-500/10 group-hover:scale-105 transition-transform">
              <BookOpen className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold tracking-wider text-amber-600 dark:text-amber-400 uppercase bg-amber-50 dark:bg-amber-500/10 border dark:border-amber-500/20 px-2 py-0.5 rounded">IELTS Speaking</span>
                <span className="text-xs font-medium text-gray-400 dark:text-gray-500">v1.2</span>
              </div>
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100 tracking-tight font-sans group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                IELTS Speaking Master
              </h1>
            </div>
          </div>

          {/* Quick Stats Grid & Controls */}
          <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 bg-gray-50/80 dark:bg-gray-800/40 p-1.5 rounded-2xl border border-gray-100 dark:border-gray-800/80 transition-colors">
              {/* Stat 1 */}
              <div className="px-3 py-1.5 rounded-xl bg-white dark:bg-gray-900 shadow-sm border border-gray-100 dark:border-gray-800 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-emerald-500" />
                <div>
                  <div className="text-[10px] font-medium text-gray-400 dark:text-gray-500 uppercase tracking-wider">Studied</div>
                  <div className="text-xs font-bold text-gray-800 dark:text-gray-200">{stats.topicsStudied} / 20 Topics</div>
                </div>
              </div>

              {/* Stat 2 */}
              <div className="px-3 py-1.5 rounded-xl bg-white dark:bg-gray-900 shadow-sm border border-gray-100 dark:border-gray-800 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-purple-500" />
                <div>
                  <div className="text-[10px] font-medium text-gray-400 dark:text-gray-500 uppercase tracking-wider">Vocab Box</div>
                  <div className="text-xs font-bold text-gray-800 dark:text-gray-200">{stats.wordsLearned} Words</div>
                </div>
              </div>

              {/* Stat 3 */}
              <div className="px-3 py-1.5 rounded-xl bg-white dark:bg-gray-900 shadow-sm border border-gray-100 dark:border-gray-800 flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-500" />
                <div>
                  <div className="text-[10px] font-medium text-gray-400 dark:text-gray-500 uppercase tracking-wider">Avg Band</div>
                  <div className="text-xs font-bold text-gray-800 dark:text-gray-200">{stats.averageBand !== "N/A" ? `Band ${stats.averageBand}` : "Practice Now"}</div>
                </div>
              </div>
            </div>

            {/* About App Button */}
            <motion.button
              id="about-toggle-btn"
              onClick={onToggleAbout}
              whileTap={{ scale: 0.95 }}
              whileHover={{ scale: 1.05 }}
              className={`px-3 py-2 rounded-xl border flex items-center gap-1.5 text-xs font-bold transition-all cursor-pointer shadow-sm ${
                showAbout
                  ? "bg-[#0b1329] text-[#ffd700] border-[#ffd700]"
                  : "bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
              }`}
              title="About Developer, Privacy Policy & Terms"
            >
              <Info className="w-4 h-4" />
              <span className="hidden sm:inline">About App</span>
            </motion.button>

            {/* Premium Theme Toggle Button */}
            <motion.button
              id="theme-toggle-btn"
              onClick={onToggleTheme}
              whileTap={{ scale: 0.95 }}
              whileHover={{ scale: 1.05 }}
              className="p-2.5 rounded-xl border bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-amber-400 border-gray-200 dark:border-gray-800 shadow-sm transition-all cursor-pointer flex items-center justify-center focus:outline-none"
              title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </motion.button>
          </div>
        </div>
      </div>
    </header>
  );
}

