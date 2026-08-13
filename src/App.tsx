import React, { useState, useEffect } from "react";
import { ieltsTopics, IELTSTopic } from "./data/ieltsTopics";
import Header from "./components/Header";
import TopicCard from "./components/TopicCard";
import TopicPracticeWorkspace from "./components/TopicPracticeWorkspace";
import AboutView from "./components/AboutView";
import { useTheme } from "./context/ThemeContext";
import {
  Search,
  BookOpen,
  Award,
  Sparkles,
  HelpCircle,
  GraduationCap,
  Calendar,
  Layers,
  ChevronRight,
  Info,
  CheckCircle2
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

type FilterGroup = "all" | "nature_travel" | "people_life" | "career_edu" | "society_personal";

export default function App() {
  const { isDark, toggleTheme } = useTheme();

  // Navigation state
  const [selectedTopic, setSelectedTopic] = useState<IELTSTopic | null>(null);
  const [initialQuestion, setInitialQuestion] = useState<string>("");
  const [showAbout, setShowAbout] = useState<boolean>(false);
  
  // Progress & Stats states (loaded from localStorage)
  const [learnedVocabIds, setLearnedVocabIds] = useState<string[]>([]);
  const [evaluationScores, setEvaluationScores] = useState<number[]>([]);
  
  // Filters & Search
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeFilterGroup, setActiveFilterGroup] = useState<FilterGroup>("all");
  const [highlightedTopicId, setHighlightedTopicId] = useState<number | null>(null);

  const selectRandomTopic = () => {
    const randomIndex = Math.floor(Math.random() * ieltsTopics.length);
    const randomTopic = ieltsTopics[randomIndex];
    const randomQuestionIndex = Math.floor(Math.random() * randomTopic.questions.length);
    const randomQuestion = randomTopic.questions[randomQuestionIndex] || "";
    
    // Clear filters and search so the selected topic is guaranteed to be visible
    setSearchQuery("");
    setActiveFilterGroup("all");
    
    // Navigate instantly to random topic with random question
    setSelectedTopic(randomTopic);
    setInitialQuestion(randomQuestion);
  };



  // Load progress on mount
  useEffect(() => {
    try {
      const storedVocab = localStorage.getItem("ielts_master_learned_vocab");
      if (storedVocab) {
        setLearnedVocabIds(JSON.parse(storedVocab));
      }

      const storedScores = localStorage.getItem("ielts_master_eval_scores");
      if (storedScores) {
        setEvaluationScores(JSON.parse(storedScores));
      }
    } catch (err) {
      console.error("Failed to load local storage:", err);
    }
  }, []);

  // Persist learned vocabulary
  const toggleLearnedVocab = (id: string) => {
    setLearnedVocabIds((prev) => {
      const updated = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      try {
        localStorage.setItem("ielts_master_learned_vocab", JSON.stringify(updated));
      } catch (err) {
        console.error(err);
      }
      return updated;
    });
  };

  // Add evaluation score
  const handleAddEvaluation = (bandScore: number) => {
    setEvaluationScores((prev) => {
      const updated = [...prev, bandScore];
      try {
        localStorage.setItem("ielts_master_eval_scores", JSON.stringify(updated));
      } catch (err) {
        console.error(err);
      }
      return updated;
    });
  };

  // Calculate Average Band Score
  const getAverageBandScore = (): string => {
    if (evaluationScores.length === 0) return "N/A";
    const sum = evaluationScores.reduce((acc, curr) => acc + curr, 0);
    const avg = sum / evaluationScores.length;
    // IELTS rounds to the nearest 0.5
    const rounded = Math.round(avg * 2) / 2;
    return rounded.toFixed(1);
  };

  // Check how many items are marked learned under a topic
  const getTopicLearnedCount = (topic: IELTSTopic): number => {
    let count = 0;
    topic.vocabulary.forEach((vocab) => {
      const key = `${topic.id}_vocab_${vocab.word.toLowerCase().replace(/\s+/g, "_")}`;
      if (learnedVocabIds.includes(key)) count++;
    });
    topic.idioms.forEach((idiom) => {
      const key = `${topic.id}_idiom_${idiom.phrase.toLowerCase().replace(/\s+/g, "_")}`;
      if (learnedVocabIds.includes(key)) count++;
    });
    return count;
  };

  // Check if topic is completed (at least 3 items learned)
  const isTopicCompleted = (topic: IELTSTopic): boolean => {
    const total = topic.vocabulary.length + topic.idioms.length;
    const learned = getTopicLearnedCount(topic);
    return learned > 0 && learned === total;
  };

  // Calculate Header Stats
  const getStats = () => {
    const totalTopics = ieltsTopics.length;
    const studiedTopics = ieltsTopics.filter(t => getTopicLearnedCount(t) > 0).length;
    return {
      topicsStudied: studiedTopics,
      wordsLearned: learnedVocabIds.length,
      averageBand: getAverageBandScore(),
      totalEvaluations: evaluationScores.length
    };
  };

  // Filter topics based on search and category tabs
  const getFilteredTopics = (): IELTSTopic[] => {
    return ieltsTopics.filter((topic) => {
      // 1. Search Query filter (matches topic title, question types, or vocab words)
      const matchesSearch =
        topic.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        topic.questionTypes.some((type) => type.toLowerCase().includes(searchQuery.toLowerCase())) ||
        topic.vocabulary.some((v) => v.word.toLowerCase().includes(searchQuery.toLowerCase())) ||
        topic.idioms.some((i) => i.phrase.toLowerCase().includes(searchQuery.toLowerCase()));

      if (!matchesSearch) return false;

      // 2. Tab Domain group filter
      switch (activeFilterGroup) {
        case "nature_travel":
          return [1, 8, 16, 18].includes(topic.id); // Environment, Travel, Animals, Global Issues
        case "people_life":
          return [2, 7, 10, 11, 19, 20].includes(topic.id); // People, Daily Life, Food, Hobbies, Events, Communication
        case "career_edu":
          return [3, 4, 5, 15, 17].includes(topic.id); // Education, Work, Tech, Science, Money
        case "society_personal":
          return [12, 13, 14].includes(topic.id); // Society, Consumer Life, Personal Dev
        case "all":
        default:
          return true;
      }
    });
  };

  return (
    <div 
      id="ielts-app" 
      className="min-h-screen bg-[#0b1329] text-gray-100 flex flex-col font-sans relative overflow-hidden selection:bg-[#ffd700]/30 selection:text-[#ffd700] transition-colors duration-300"
    >
      {/* Decorative premium ambient glow spheres in background */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-violet-600/10 blur-[120px] pointer-events-none z-0" />
      <div className="absolute top-[30%] right-[-10%] w-[600px] h-[600px] rounded-full bg-indigo-500/10 blur-[130px] pointer-events-none z-0" />
      <div className="absolute bottom-[-10%] left-[20%] w-[500px] h-[500px] rounded-full bg-[#ffd700]/5 blur-[120px] pointer-events-none z-0" />

      {/* Persistent App Header */}
      <Header 
        stats={getStats()} 
        isDark={isDark} 
        onToggleTheme={toggleTheme} 
        showAbout={showAbout}
        onToggleAbout={() => {
          setShowAbout(!showAbout);
        }}
        onGoToDashboard={() => {
          setSelectedTopic(null);
          setShowAbout(false);
          setInitialQuestion("");
        }}
      />


      {/* Main Body */}
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full relative z-10">
        <AnimatePresence mode="wait">
          {showAbout ? (
            <AboutView key="about-view" onBack={() => setShowAbout(false)} />
          ) : !selectedTopic ? (
            <motion.div
              key="dashboard-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-8"
            >
              {/* Hero Banner Section with 3 Glass Cards as requested */}
              <div className="relative rounded-3xl premium-glass p-6 sm:p-8 overflow-hidden">
                <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-[#ffd700]/5 blur-3xl" />
                <div className="absolute -left-20 -bottom-20 w-80 h-80 rounded-full bg-indigo-500/10 blur-3xl" />

                <div className="mb-8 space-y-3 max-w-4xl">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-black tracking-widest text-[#ffd700] bg-[#ffd700]/10 border border-[#ffd700]/30 px-3 py-1 rounded-full uppercase">
                    ✦ Interactive Study Companion
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                    Master the <span className="gold-white-gradient-text drop-shadow-[0_0_15px_rgba(255,215,0,0.35)]">20</span> IELTS Speaking Topics
                  </h2>
                  <p className="text-sm text-gray-300 leading-relaxed max-w-3xl font-medium">
                    Designed around the official IELTS master framework. Study universal vocabulary words, natural idioms, and quick lexical upgrades. Practice writing or speaking, and get an instantaneous band assessment powered by our expert Gemini AI Coach.
                  </p>
                </div>

                {/* 3 Premium Glass Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {/* Glass Card 1: Official Criteria */}
                  <div className="group/hero premium-glass premium-glass-hover premium-glass-shimmer rounded-2xl p-5 transition-all duration-300 cursor-pointer">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2.5 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-xl group-hover/hero:scale-110 transition-transform">
                        <Award className="w-5 h-5" />
                      </div>
                      <h4 className="text-xs font-black text-white uppercase tracking-wider glass-text-shadow">Official Criteria</h4>
                    </div>
                    <p className="text-xs text-gray-400 leading-relaxed font-semibold">
                      Evaluated on <strong className="text-gray-200">Fluency & Coherence</strong>, <strong className="text-gray-200">Lexical Resource</strong>, and <strong className="text-gray-200">Grammar Accuracy</strong> guidelines to ensure a flawless presentation.
                    </p>
                  </div>

                  {/* Glass Card 2: Master Topics */}
                  <div className="group/hero premium-glass premium-glass-hover premium-glass-shimmer rounded-2xl p-5 transition-all duration-300 cursor-pointer">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl group-hover/hero:scale-110 transition-transform">
                        <BookOpen className="w-5 h-5" />
                      </div>
                      <h4 className="text-xs font-black text-white uppercase tracking-wider glass-text-shadow">Master Topics</h4>
                    </div>
                    <p className="text-xs text-gray-400 leading-relaxed font-semibold">
                      Designed around the official IELTS master framework. Study universal vocabulary words, natural idioms, and quick lexical upgrades.
                    </p>
                  </div>

                  {/* Glass Card 3: Instant Band Assessment */}
                  <div className="group/hero premium-glass premium-glass-hover premium-glass-shimmer rounded-2xl p-5 transition-all duration-300 cursor-pointer">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2.5 bg-[#ffd700]/10 border border-[#ffd700]/20 text-[#ffd700] rounded-xl group-hover/hero:scale-110 transition-transform">
                        <Sparkles className="w-5 h-5" />
                      </div>
                      <h4 className="text-xs font-black text-white uppercase tracking-wider glass-text-shadow">Instant Band Assessment</h4>
                    </div>
                    <p className="text-xs text-gray-400 leading-relaxed font-semibold">
                      Practice writing or speaking, and get an instantaneous band assessment powered by our expert Gemini AI Coach.
                    </p>
                  </div>
                </div>
              </div>

              {/* Toolbar: Search and Filter Tabs (Integrated matching screenshot) */}
              <div className="flex flex-col xl:flex-row gap-4 items-stretch xl:items-center justify-between p-4 rounded-2xl premium-glass transition-all duration-300">
                {/* Search Bar with Glass Style */}
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400" />
                  <input
                    id="search-topics-input"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search topics, questions, or vocabulary..."
                    className="w-full bg-[#0b1329]/70 border border-white/15 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:border-[#ffd700] focus:bg-[#0b1329]/90 focus:ring-2 focus:ring-[#ffd700]/20 outline-none transition-all placeholder:text-gray-400 text-white shadow-inner"
                  />
                </div>

                {/* Domain Group Filter Tabs (Scrollable) */}
                <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-1 xl:pb-0">
                  {/* Random Topic Tab Trigger Button */}
                  <button
                    id="random-topic-tab-btn"
                    onClick={selectRandomTopic}
                    className="flex items-center justify-center gap-1.5 px-4 py-2 bg-purple-600/30 hover:bg-purple-600/50 text-purple-200 hover:text-white text-xs font-black rounded-xl border border-purple-500/40 transition-all cursor-pointer whitespace-nowrap shadow-md shadow-purple-500/10 active:scale-95"
                    title="Select a random topic to practice instantly!"
                  >
                    <span>🎲 Random Topic</span>
                  </button>

                  {[
                    { id: "all", label: "All Topics" },
                    { id: "nature_travel", label: "Nature & Travel" },
                    { id: "people_life", label: "People & Daily Life" },
                    { id: "career_edu", label: "Career & Education" },
                    { id: "society_personal", label: "Society & Personal" }
                  ].map((group) => (
                    <button
                      key={group.id}
                      id={`filter-tab-${group.id}`}
                      onClick={() => setActiveFilterGroup(group.id as FilterGroup)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                        activeFilterGroup === group.id
                          ? "bg-[#ffd700]/25 border border-[#ffd700] text-[#ffd700] shadow-[0_0_20px_rgba(255,215,0,0.3)] font-black scale-[1.02]"
                          : "premium-chip-glass text-gray-300"
                      }`}
                    >
                      {group.label}
                    </button>
                  ))}
                </div>
              </div>


              {/* Grid of Topics - 4 columns per row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <AnimatePresence mode="popLayout">
                  {getFilteredTopics().map((topic) => (
                    <TopicCard
                      key={topic.id}
                      topic={topic}
                      onSelect={(t) => {
                        setSelectedTopic(t);
                        setInitialQuestion(t.questions[0] || "");
                      }}
                      learnedCount={getTopicLearnedCount(topic)}
                      isCompleted={isTopicCompleted(topic)}
                      isHighlighted={highlightedTopicId === topic.id}
                    />
                  ))}
                </AnimatePresence>
              </div>

              {/* Empty state when search yields nothing */}
              {getFilteredTopics().length === 0 && (
                <div className="text-center py-16 bg-[#0b1329]/40 border border-white/10 backdrop-blur-xl rounded-2xl space-y-3 transition-all">
                  <Layers className="w-10 h-10 text-gray-500 mx-auto" />
                  <h4 className="text-base font-bold text-white">No IELTS Topics Found</h4>
                  <p className="text-xs text-gray-400 max-w-xs mx-auto font-normal">
                    Try adjusting your search criteria or clearing your filters to see the topics list.
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery("");
                      setActiveFilterGroup("all");
                    }}
                    className="text-xs font-black text-[#ffd700] hover:text-[#ffd700]/80 bg-[#ffd700]/10 hover:bg-[#ffd700]/20 px-3.5 py-2 rounded-xl border border-[#ffd700]/20 transition-colors cursor-pointer"
                  >
                    Reset Search & Filters
                  </button>
                </div>
              )}

            </motion.div>
          ) : (
            <motion.div
              key="workspace-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <TopicPracticeWorkspace
                topic={selectedTopic}
                onBack={() => {
                  setSelectedTopic(null);
                  setInitialQuestion("");
                }}
                learnedVocabIds={learnedVocabIds}
                toggleLearnedVocab={toggleLearnedVocab}
                onAddEvaluation={handleAddEvaluation}
                initialQuestion={initialQuestion}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Educational Footer */}
      <footer id="ielts-footer" className="bg-[#0b1329]/90 border-t border-white/10 py-10 mt-16 transition-colors duration-300 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Column 1 */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="p-1.5 bg-[#ffd700] text-[#0b1329] rounded-lg text-xs font-black font-mono">IELTS</span>
                <span className="text-xs font-black text-white uppercase tracking-widest">Speaking Framework</span>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed font-normal">
                An active vocabulary builder and simulator covering all 20 essential domains requested under the general IELTS Speaking master parameters, fully prepared for study on any desktop or mobile screen.
              </p>
            </div>

            {/* Column 2 */}
            <div className="space-y-3">
              <h4 className="text-xs font-black text-white uppercase tracking-widest">Evaluation Benchmarks</h4>
              <ul className="text-xs text-gray-400 space-y-1 font-sans">
                <li>• <strong className="text-gray-200">Fluency & Coherence</strong>: Continuity, cohesion, logic.</li>
                <li>• <strong className="text-gray-200">Lexical Resource</strong>: Vocabulary range, precise synonyms, idioms.</li>
                <li>• <strong className="text-gray-200">Grammar Range & Accuracy</strong>: Multi-clause, compound structures.</li>
                <li>• <strong className="text-gray-200">Pronunciation</strong>: Word/phrase stress, natural chunking.</li>
              </ul>
            </div>

            {/* Column 3 */}
            <div className="space-y-3">
              <h4 className="text-xs font-black text-white uppercase tracking-widest">Practice Protocol</h4>
              <p className="text-xs text-gray-400 leading-relaxed font-normal">
                To maximize your scores, avoid beating around the bush. State your core argument directly in the first sentence, utilize 1-2 key collocations or universal idioms, and expand with clear, concrete personal examples.
              </p>
            </div>
          </div>

          <div className="border-t border-white/5 pt-6 mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
            <p>&copy; 2026 IELTS Speaking Master Framework. All rights reserved.</p>
            <div className="flex gap-4">
              <span className="hover:text-white cursor-pointer transition-colors">Official Guidelines</span>
              <span className="hover:text-white cursor-pointer transition-colors">Secrets Panel</span>
              <span className="hover:text-white cursor-pointer transition-colors">Developer Log</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Developer Credit Footer */}
      <footer id="developer-credit-footer" className="bg-[#0b1329] text-white py-6 border-t border-[#ffd700]/15 text-center relative z-10 transition-colors duration-300">
        <div className="max-w-4xl mx-auto px-4 flex flex-col items-center gap-2.5 text-xs text-gray-400 hover:text-gray-300 transition-all duration-300">
          <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[13px] sm:text-[14px]">
            <span className="text-[#ffd700] text-sm">✦</span>
            <span className="font-bold text-white/90">Created by Abdushukur</span>
            <span className="text-gray-600">|</span>
            <span className="text-base">👨‍💻</span>
            <span className="font-medium text-gray-300">Software Developer & AI Enthusiast</span>
            <span className="text-gray-600">|</span>
            <a 
              href="https://abdushukur.dev" 
              target="_blank" 
              rel="noopener noreferrer"
              className="font-bold text-[#ffd700] hover:text-[#ffd700]/80 underline underline-offset-4 decoration-[#ffd700]/30 transition-colors"
            >
              abdushukur.dev
            </a>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] font-medium tracking-wide">
            <span>Tech stack: <strong className="text-gray-300 font-bold">React • Gemini AI • Node.js</strong></span>
            <span className="text-gray-700">•</span>
            <span>Version: <strong className="text-[#ffd700] font-bold">v1.2</strong></span>
            <span className="text-gray-700">•</span>
            <span>Email: <a href="mailto:abdushukur@email.com" className="text-[#ffd700] hover:underline transition-colors">abdushukur@email.com</a></span>
          </div>
        </div>
      </footer>

      {/* Subtle Watermark in bottom-right corner of every screen */}
      <div 
        id="developer-watermark"
        className="fixed bottom-3 right-3 z-50 pointer-events-none select-none text-[10px] font-bold text-[#ffd700] opacity-25 tracking-widest uppercase rotate-[-8deg] drop-shadow-sm font-mono"
      >
        ✦ Abdushukur ✦
      </div>

    </div>
  );
}
