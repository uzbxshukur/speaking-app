import React, { useState } from "react";
import { 
  BookOpen, 
  Github, 
  Linkedin, 
  Globe, 
  Mail, 
  ShieldCheck, 
  Scale, 
  Info, 
  Cpu, 
  Sparkles, 
  Clock, 
  BookMarked, 
  Award, 
  ArrowLeft 
} from "lucide-react";
import { motion } from "motion/react";

interface AboutViewProps {
  onBack: () => void;
  key?: React.Key | string;
}

type SubTabType = "about" | "privacy" | "terms";

export default function AboutView({ onBack }: AboutViewProps) {
  const [activeSubTab, setActiveSubTab] = useState<SubTabType>("about");

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3 }}
      className="max-w-4xl mx-auto"
    >
      {/* Back to Dashboard Button */}
      <button
        onClick={onBack}
        className="mb-6 flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 border border-gray-150 dark:border-gray-800 rounded-xl text-sm font-semibold hover:border-amber-500 hover:text-amber-600 dark:hover:text-amber-400 transition-all cursor-pointer shadow-sm active:scale-98"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Dashboard
      </button>

      {/* Main card - Dark Navy background (#0b1329), gold accents (#ffd700), white text */}
      <div className="bg-[#0b1329] border border-[#ffd700]/30 rounded-3xl overflow-hidden shadow-2xl relative">
        {/* Top gold ambient line */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-transparent via-[#ffd700] to-transparent shadow-[0_0_15px_4px_rgba(255,215,0,0.3)]" />

        {/* Header Branding */}
        <div className="p-8 pb-6 border-b border-[#ffd700]/10 flex flex-col items-center text-center relative">
          <div className="w-16 h-16 bg-gradient-to-tr from-[#ffd700] to-amber-500 rounded-2xl flex items-center justify-center text-[#0b1329] shadow-lg shadow-[#ffd700]/10 mb-4 transform hover:rotate-6 transition-transform duration-300">
            <BookOpen className="w-9 h-9 font-bold" />
          </div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight mb-1">
            IELTS Speaking Master
          </h2>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[11px] font-black uppercase tracking-widest bg-[#ffd700]/10 border border-[#ffd700]/30 text-[#ffd700] px-2.5 py-0.5 rounded-full">
              Version v1.2
            </span>
          </div>
          <p className="text-sm text-gray-300 max-w-lg leading-relaxed">
            Unleash your full potential on the IELTS Speaking exam. Interactive master frameworks, native upgrades, and instant Gemini AI evaluations.
          </p>
        </div>

        {/* Sub-Navigation Tabs */}
        <div className="bg-slate-950/50 border-b border-[#ffd700]/10 px-6 py-2.5 flex flex-wrap justify-center gap-2">
          {[
            { id: "about", label: "Developer & App Info", icon: Info },
            { id: "privacy", label: "Privacy Policy", icon: ShieldCheck },
            { id: "terms", label: "Terms of Service", icon: Scale }
          ].map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeSubTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveSubTab(tab.id as SubTabType)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  isSelected
                    ? "bg-[#ffd700] text-[#0b1329] shadow-md shadow-[#ffd700]/10 font-black"
                    : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Content Panels */}
        <div className="p-8 text-white min-h-[350px]">
          {activeSubTab === "about" && (
            <div className="space-y-8 animate-fade-in">
              {/* Dev Profile Section */}
              <div className="flex flex-col md:flex-row items-center md:items-start gap-6 bg-slate-950/30 p-6 rounded-2xl border border-[#ffd700]/10">
                <div className="w-20 h-20 bg-slate-900 border-2 border-[#ffd700] rounded-full flex items-center justify-center text-3xl shadow-md text-[#ffd700]">
                  👨‍💻
                </div>
                <div className="space-y-3 text-center md:text-left flex-1">
                  <div>
                    <h3 className="text-lg font-bold text-white flex items-center justify-center md:justify-start gap-1.5">
                      Abdushukur <span className="text-[#ffd700]">✦</span>
                    </h3>
                    <p className="text-[#ffd700] text-xs font-bold tracking-wider uppercase">
                      Software Developer & AI Enthusiast
                    </p>
                  </div>
                  <p className="text-sm text-gray-300 italic leading-relaxed">
                    &ldquo;Building AI-powered learning tools for students worldwide&rdquo;
                  </p>
                  
                  {/* Social links (as icons) */}
                  <div className="flex items-center justify-center md:justify-start gap-3 pt-1">
                    <a
                      href="https://github.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-xl bg-slate-900 border border-gray-800 flex items-center justify-center hover:border-[#ffd700] hover:text-[#ffd700] transition-all"
                      title="GitHub Profile"
                    >
                      <Github className="w-4.5 h-4.5" />
                    </a>
                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-xl bg-slate-900 border border-gray-800 flex items-center justify-center hover:border-[#ffd700] hover:text-[#ffd700] transition-all"
                      title="LinkedIn Profile"
                    >
                      <Linkedin className="w-4.5 h-4.5" />
                    </a>
                    <a
                      href="https://abdushukur.dev"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-xl bg-slate-900 border border-gray-800 flex items-center justify-center hover:border-[#ffd700] hover:text-[#ffd700] transition-all text-[#ffd700]"
                      title="Portfolio Website"
                    >
                      <Globe className="w-4.5 h-4.5" />
                    </a>
                    <a
                      href="mailto:abdushukur@email.com"
                      className="w-9 h-9 rounded-xl bg-slate-900 border border-gray-800 flex items-center justify-center hover:border-[#ffd700] hover:text-[#ffd700] transition-all"
                      title="Email Contact"
                    >
                      <Mail className="w-4.5 h-4.5" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Grid: App Info & Tech Stack */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Features */}
                <div className="bg-slate-950/20 p-5 rounded-2xl border border-gray-800 space-y-3.5">
                  <h4 className="text-sm font-bold text-[#ffd700] uppercase tracking-wider flex items-center gap-2">
                    <Sparkles className="w-4 h-4" /> Core App Features
                  </h4>
                  <ul className="space-y-2.5 text-sm text-gray-300 font-medium">
                    <li className="flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 bg-[#ffd700] rounded-full" />
                      <span><strong>20 Speaking Topics</strong> — Hand-crafted lexical lists</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 bg-[#ffd700] rounded-full" />
                      <span><strong>Gemini AI Coach</strong> — Professional level speech evaluation</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 bg-[#ffd700] rounded-full" />
                      <span><strong>Practice Timer</strong> — Adjustable interval simulation limits</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 bg-[#ffd700] rounded-full" />
                      <span><strong>Vocabulary Box</strong> — Study status tracking tags</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 bg-[#ffd700] rounded-full" />
                      <span><strong>Average Band Score</strong> — Continuous grade statistics logs</span>
                    </li>
                  </ul>
                </div>

                {/* Tech Stack */}
                <div className="bg-slate-950/20 p-5 rounded-2xl border border-gray-800 space-y-3.5">
                  <h4 className="text-sm font-bold text-[#ffd700] uppercase tracking-wider flex items-center gap-2">
                    <Cpu className="w-4 h-4" /> Technical Blueprint
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { name: "React.js", desc: "UI Library" },
                      { name: "Gemini AI API", desc: "LLM Orchestration" },
                      { name: "Node.js", desc: "Runtime Environment" },
                      { name: "Express", desc: "Server Controller" },
                      { name: "Firebase", desc: "Secure Storage" },
                      { name: "Tailwind CSS", desc: "Responsive Style" }
                    ].map((tech, i) => (
                      <div key={i} className="bg-slate-950/40 p-3 rounded-xl border border-gray-800/60">
                        <div className="text-xs font-bold text-white">{tech.name}</div>
                        <div className="text-[10px] text-gray-400">{tech.desc}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeSubTab === "privacy" && (
            <div className="space-y-6 text-gray-300 max-w-3xl mx-auto leading-relaxed text-sm animate-fade-in">
              <div className="flex items-center justify-between border-b border-gray-800 pb-3 mb-2">
                <h3 className="text-lg font-bold text-white">Privacy Policy for IELTS Speaking Master</h3>
                <span className="text-xs font-bold text-gray-400 italic">Last Updated: July 2026</span>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="font-extrabold text-white mb-1.5 text-base">1. Data Collection</h4>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>No personal data is collected without your consent.</li>
                    <li>Your practice responses are sent to Gemini AI for feedback.</li>
                    <li>No data is stored permanently.</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-extrabold text-white mb-1.5 text-base">2. Gemini AI Usage</h4>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Your answers are processed securely by Google's Gemini AI.</li>
                    <li>Data is transmitted securely via SSL protocols.</li>
                    <li>Data is not stored or shared by our app.</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-extrabold text-white mb-1.5 text-base">3. Your Rights</h4>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>You can stop using the app anytime.</li>
                    <li>No data is saved on our servers, so nothing to delete.</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-extrabold text-white mb-1.5 text-base">4. Contact</h4>
                  <ul className="list-none pl-1 space-y-1">
                    <li>Email: <a href="mailto:abdushukur@email.com" className="text-[#ffd700] hover:underline font-bold">abdushukur@email.com</a></li>
                  </ul>
                </div>
              </div>

              <div className="pt-6 border-t border-gray-800 text-center text-xs font-bold text-gray-400">
                Created by <span className="text-[#ffd700]">Abdushukur</span>
              </div>
            </div>
          )}

          {activeSubTab === "terms" && (
            <div className="space-y-6 text-gray-300 max-w-3xl mx-auto leading-relaxed text-sm animate-fade-in">
              <div className="flex items-center justify-between border-b border-gray-800 pb-3 mb-2">
                <h3 className="text-lg font-bold text-white">Terms of Service for IELTS Speaking Master</h3>
                <span className="text-xs font-bold text-gray-400 italic">Effective: July 2026</span>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="font-extrabold text-white mb-1.5 text-base">1. Use of App</h4>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>For educational purposes only.</li>
                    <li>Not a substitute for official IELTS exam.</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-extrabold text-white mb-1.5 text-base">2. AI Feedback Disclaimer</h4>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Gemini AI provides estimates, not official scores.</li>
                    <li>Scores may not be 100% accurate.</li>
                    <li>Use as a practice tool only.</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-extrabold text-white mb-1.5 text-base">3. Your Responsibility</h4>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>You agree to use the app responsibly.</li>
                    <li>You won't misuse or reverse-engineer the app.</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-extrabold text-white mb-1.5 text-base">4. Changes</h4>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>We may update these terms at any time.</li>
                    <li>Continued use of the application equals acceptance of modified terms.</li>
                  </ul>
                </div>
              </div>

              <div className="pt-6 border-t border-gray-800 text-center text-xs font-bold text-gray-400">
                Created by <span className="text-[#ffd700]">Abdushukur</span>
              </div>
            </div>
          )}
        </div>

        {/* Card Footer */}
        <div className="bg-slate-950 px-8 py-5 border-t border-[#ffd700]/10 text-center text-xs text-gray-500 font-medium">
          &copy; 2026 Abdushukur. All Rights Reserved.
        </div>
      </div>
    </motion.div>
  );
}
