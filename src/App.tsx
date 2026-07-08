import React, { useState, useEffect } from "react";
import { ieltsTopics, IELTSTopic } from "./data/ieltsTopics";
import Header from "./components/Header";
import TopicCard from "./components/TopicCard";
import TopicPracticeWorkspace from "./components/TopicPracticeWorkspace";
import AboutView from "./components/AboutView";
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
  // Navigation state
  const [selectedTopic, setSelectedTopic] = useState<IELTSTopic | null>(null);
  const [initialQuestion, setInitialQuestion] = useState<string>("");
  const [showAbout, setShowAbout] = useState<boolean>(false);
  
  // Theme state (loaded from localStorage, defaults to light)
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const stored = localStorage.getItem("ielts_master_theme");
      return stored === "dark";
    } catch {
      return false;
    }
  });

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

  const toggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      try {
        localStorage.setItem("ielts_master_theme", next ? "dark" : "light");
      } catch (err) {
        console.error(err);
      }
      return next;
    });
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
    <div id="ielts-app" className={`min-h-screen ${isDark ? "dark bg-gray-950 text-gray-100" : "bg-gray-50/50 text-gray-800"} flex flex-col font-sans selection:bg-amber-100 selection:text-amber-900 transition-colors duration-300`}>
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
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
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
              {/* Hero Banner Section */}
              <div className="bg-gradient-to-br from-amber-500/10 via-amber-600/5 to-transparent dark:from-amber-500/5 dark:via-transparent border border-amber-500/10 dark:border-amber-500/15 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden transition-colors">
                <div className="space-y-3 max-w-2xl">
                  <span className="text-xs font-bold text-amber-700 dark:text-amber-400 bg-amber-100/80 dark:bg-amber-500/10 border border-amber-200/50 dark:border-amber-500/20 px-3 py-1 rounded-full uppercase tracking-wider w-fit block">
                    Interactive Study Companion
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                    Master the 20 IELTS Speaking Topics
                  </h2>
                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed font-normal">
                    Designed around the official IELTS master framework. Study universal vocabulary words, natural idioms, and quick lexical upgrades. Practice writing or speaking, and get an instantaneous band assessment powered by our expert Gemini AI Coach.
                  </p>
                </div>
                
                {/* Visual Widget info */}
                <div className="bg-white dark:bg-gray-900 p-5 border border-gray-150 dark:border-gray-800 rounded-2xl shadow-sm flex items-start gap-4 flex-shrink-0 md:max-w-xs transition-colors">
                  <div className="p-2.5 bg-gradient-to-tr from-amber-400 to-amber-600 rounded-xl text-white">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-gray-800 dark:text-gray-200 uppercase tracking-wider mb-1">Official Criteria</h4>
                    <p className="text-[11px] text-gray-500 dark:text-gray-400 leading-relaxed font-medium">
                      Evaluated on **Fluency & Coherence**, **Lexical Resource**, and **Grammar Accuracy** guidelines to ensure a flawless presentation.
                    </p>
                  </div>
                </div>
              </div>

              {/* Toolbar: Search and Filter Tabs */}
              <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between bg-white dark:bg-gray-900 p-4 rounded-2xl border border-gray-150 dark:border-gray-800 shadow-sm transition-colors">
                <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center flex-1 max-w-xl">
                  {/* Search Bar */}
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-gray-500" />
                    <input
                      id="search-topics-input"
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search topics, questions, or vocabulary..."
                      className="w-full bg-gray-50/50 dark:bg-gray-950/40 border border-gray-200 dark:border-gray-800 rounded-xl pl-9 pr-4 py-2.5 text-sm focus:border-amber-400 dark:focus:border-amber-500 focus:bg-white dark:focus:bg-gray-900 focus:ring-2 focus:ring-amber-400/10 dark:focus:ring-amber-500/10 outline-none transition-all placeholder:text-gray-400 dark:placeholder:text-gray-500 text-gray-800 dark:text-gray-200"
                    />
                  </div>

                  {/* Random Topic Button */}
                  <button
                    id="random-topic-btn"
                    onClick={selectRandomTopic}
                    className="flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white text-xs font-bold rounded-xl shadow-md shadow-amber-500/10 transition-all cursor-pointer whitespace-nowrap active:scale-95"
                    title="Select a random topic to practice"
                  >
                    <span>🎲 Random Topic</span>
                  </button>
                </div>

                {/* Domain Group Filter Tabs */}
                <div className="flex flex-wrap gap-1.5 overflow-x-auto scrollbar-none">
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
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                        activeFilterGroup === group.id
                          ? "bg-amber-500 dark:bg-amber-600 text-white shadow-sm shadow-amber-500/10"
                          : "bg-gray-50 dark:bg-gray-850 hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-150 dark:border-gray-800 hover:border-gray-200 dark:hover:border-gray-700"
                      }`}
                    >
                      {group.label}
                    </button>
                  ))}
                </div>
              </div>


              {/* Grid of Topics */}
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
                <div className="text-center py-16 bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 rounded-2xl space-y-3 transition-colors">
                  <Layers className="w-10 h-10 text-gray-300 dark:text-gray-600 mx-auto" />
                  <h4 className="text-base font-bold text-gray-800 dark:text-gray-200">No IELTS Topics Found</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 max-w-xs mx-auto font-normal">
                    Try adjusting your search criteria or clearing your filters to see the topics list.
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery("");
                      setActiveFilterGroup("all");
                    }}
                    className="text-xs font-bold text-amber-600 dark:text-amber-400 hover:text-amber-700 dark:hover:text-amber-300 bg-amber-50 dark:bg-amber-500/10 hover:bg-amber-100 dark:hover:bg-amber-500/20 px-3 py-1.5 rounded-lg border border-amber-200 dark:border-amber-500/20 transition-colors cursor-pointer"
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
      <footer id="ielts-footer" className="bg-white dark:bg-gray-900 border-t border-gray-150 dark:border-gray-800 py-10 mt-16 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Column 1 */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="p-1 bg-amber-500 text-white rounded-lg text-xs font-bold font-mono">IELTS</span>
                <span className="text-xs font-bold text-gray-800 dark:text-gray-200 uppercase tracking-wider">Speaking Framework</span>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed font-normal">
                An active vocabulary builder and simulator covering all 20 essential domains requested under the general IELTS Speaking master parameters, fully prepared for study on any desktop or mobile screen.
              </p>
            </div>

            {/* Column 2 */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-gray-800 dark:text-gray-200 uppercase tracking-wider">Evaluation Benchmarks</h4>
              <ul className="text-xs text-gray-500 dark:text-gray-400 space-y-1 font-sans">
                <li>• **Fluency & Coherence**: Continuity, cohesion, logic.</li>
                <li>• **Lexical Resource**: Vocabulary range, precise synonyms, idioms.</li>
                <li>• **Grammar Range & Accuracy**: Multi-clause, compound structures.</li>
                <li>• **Pronunciation**: Word/phrase stress, natural chunking.</li>
              </ul>
            </div>

            {/* Column 3 */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-gray-800 dark:text-gray-200 uppercase tracking-wider">Practice Protocol</h4>
              <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed font-normal">
                To maximize your scores, avoid beating around the bush. State your core argument directly in the first sentence, utilize 1-2 key collocations or universal idioms, and expand with clear, concrete personal examples.
              </p>
            </div>
          </div>

          <div className="border-t border-gray-100 dark:border-gray-800 pt-6 mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400 dark:text-gray-500">
            <p>&copy; 2026 IELTS Speaking Master Framework. All rights reserved.</p>
            <div className="flex gap-4">
              <span className="hover:text-gray-600 dark:hover:text-gray-300 cursor-pointer">Official Guidelines</span>
              <span className="hover:text-gray-600 dark:hover:text-gray-300 cursor-pointer">Secrets Panel</span>
              <span className="hover:text-gray-600 dark:hover:text-gray-300 cursor-pointer">Developer Log</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Developer Credit Footer */}
      <footer id="developer-credit-footer" className="bg-slate-950 text-white py-6 border-t border-amber-500/20 text-center relative z-10 transition-colors duration-300">
        <div className="max-w-4xl mx-auto px-4 flex flex-col items-center gap-2.5 text-xs text-gray-300/60 hover:text-gray-300/90 transition-all duration-300">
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
