import React, { useState, useEffect, useRef } from "react";
import {
  ArrowLeft,
  Sparkles,
  BookOpen,
  Volume2,
  CheckCircle,
  HelpCircle,
  Brain,
  MessageSquareText,
  Clock,
  Mic,
  MicOff,
  AlertCircle,
  Award,
  BookMarked,
  RotateCw,
  Play,
  Check,
  CheckCircle2,
  Copy,
  ChevronRight,
  Bookmark,
  Grid,
  List,
  Search,
  BookOpenCheck
} from "lucide-react";
import { IELTSTopic, IELTSWord, IELTSIdiom } from "../data/ieltsTopics";
import TopicIcon from "./TopicIcon";
import { motion, AnimatePresence } from "motion/react";

interface TopicPracticeWorkspaceProps {
  topic: IELTSTopic;
  onBack: () => void;
  learnedVocabIds: string[]; // e.g. "topic_id_vocab_word"
  toggleLearnedVocab: (id: string) => void;
  onAddEvaluation: (bandScore: number) => void;
  initialQuestion?: string;
}

type TabType = "vocab" | "expressions" | "idioms" | "upgrades" | "practice";

interface EvaluationResult {
  estimatedBand: string;
  fluencyFeedback: string;
  lexicalFeedback: string;
  grammarFeedback: string;
  usedVocab: string[];
  band9Version: string;
  tips: string[];
}

interface SampleAnswerResult {
  sampleAnswer: string;
  explanation: string;
}

export default function TopicPracticeWorkspace({
  topic,
  onBack,
  learnedVocabIds,
  toggleLearnedVocab,
  onAddEvaluation,
  initialQuestion
}: TopicPracticeWorkspaceProps) {
  const [activeTab, setActiveTab] = useState<TabType>("vocab");
  const [sortBy, setSortBy] = useState<"original" | "az">("original");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [partFilter, setPartFilter] = useState<"all" | "part1" | "part2" | "part3">("all");

  const allQuestions = topic.questions || [];
  const [selectedQuestion, setSelectedQuestion] = useState<string>(() => {
    return initialQuestion || topic.questions?.[0] || "";
  });
  const [userAnswer, setUserAnswer] = useState<string>("");
  
  // AI States
  const [isEvaluating, setIsEvaluating] = useState<boolean>(false);
  const [evaluationResult, setEvaluationResult] = useState<EvaluationResult | null>(null);
  const [evalError, setEvalError] = useState<string | null>(null);
  
  const [isGeneratingSample, setIsGeneratingSample] = useState<boolean>(false);
  const [sampleAnswer, setSampleAnswer] = useState<SampleAnswerResult | null>(null);
  const [sampleError, setSampleError] = useState<string | null>(null);

  // Dictation/Speech recognition states
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [recognition, setRecognition] = useState<any>(null);
  const [speechSupported, setSpeechSupported] = useState<boolean>(false);

  // Clipboard copies
  const [copiedText, setCopiedText] = useState<string | null>(null);

  // Speech synthesis pronunciation
  const [playingText, setPlayingText] = useState<string | null>(null);

  // Auto scroll to evaluation
  const resultRef = useRef<HTMLDivElement>(null);

  // Countdown Timer states
  const [timerDuration, setTimerDuration] = useState<number>(120); // default 2 mins (120 seconds)
  const [timeLeft, setTimeLeft] = useState<number>(120);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const [showTimeUpBanner, setShowTimeUpBanner] = useState<boolean>(false);
  const timerRef = useRef<any>(null);

  // Play a beautiful exam alert beep sound using Web Audio API (cross-browser compatible inside iframes)
  const playAlertSound = () => {
    try {
      const AudioCtx = (window.AudioContext || (window as any).webkitAudioContext);
      if (!AudioCtx) return;
      const audioCtx = new AudioCtx();
      const now = audioCtx.currentTime;
      
      const playTone = (freq: number, start: number, duration: number) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.15, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + duration - 0.05);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(start);
        osc.stop(start + duration);
      };

      // Play double-beep "high-low" modern clean interval indicator
      playTone(880, now, 0.15);
      playTone(880, now + 0.2, 0.15);
      playTone(1200, now + 0.4, 0.3);
    } catch (e) {
      console.error("Audio Web Audio play beep failed: ", e);
    }
  };

  // Timer Tick hook
  useEffect(() => {
    if (isTimerRunning) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setIsTimerRunning(false);
            if (timerRef.current) clearInterval(timerRef.current);
            playAlertSound();
            setShowTimeUpBanner(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isTimerRunning]);

  // Adjust remaining time when duration is updated (only if not active)
  useEffect(() => {
    if (!isTimerRunning) {
      setTimeLeft(timerDuration);
    }
  }, [timerDuration]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const getTimerColor = () => {
    if (timeLeft > 30) return "#10b981"; // Green above 30s
    if (timeLeft > 10) return "#f59e0b"; // Yellow under 30s
    return "#ef4444"; // Red under 10s
  };

  const incrementTimer = () => {
    if (timerDuration < 300) {
      setTimerDuration((prev) => prev + 60);
    }
  };

  const decrementTimer = () => {
    if (timerDuration > 60) {
      setTimerDuration((prev) => prev - 60);
    }
  };

  // Initialize Speech Recognition
  useEffect(() => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = true;
      rec.interimResults = true;
      rec.lang = "en-US";

      rec.onresult = (event: any) => {
        let interimTranscript = "";
        let finalTranscript = "";

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          } else {
            interimTranscript += event.results[i][0].transcript;
          }
        }

        if (finalTranscript) {
          setUserAnswer((prev) => {
            const trimmed = prev.trim();
            return trimmed ? trimmed + " " + finalTranscript : finalTranscript;
          });
        }
      };

      rec.onerror = (e: any) => {
        console.error("Speech recognition error:", e);
        setIsRecording(false);
      };

      rec.onend = () => {
        setIsRecording(false);
      };

      setRecognition(rec);
      setSpeechSupported(true);
    }
  }, []);

  // Clean up speech synthesis on unmount
  useEffect(() => {
    return () => {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const speakText = (text: string) => {
    if (!("speechSynthesis" in window)) {
      alert("Pronunciation playback (Speech Synthesis) is not supported in this browser. Try Chrome or Safari!");
      return;
    }

    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
      if (playingText === text) {
        setPlayingText(null);
        return;
      }
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";

    const voices = window.speechSynthesis.getVoices();
    const targetVoice = voices.find((v) => v.lang.startsWith("en-US") && v.name.includes("Google")) ||
                        voices.find((v) => v.lang.startsWith("en-US")) ||
                        voices.find((v) => v.lang.startsWith("en"));
    if (targetVoice) {
      utterance.voice = targetVoice;
    }

    utterance.onend = () => {
      setPlayingText(null);
    };

    utterance.onerror = () => {
      setPlayingText(null);
    };

    setPlayingText(text);
    window.speechSynthesis.speak(utterance);
  };

  // Set default question or initial question when topic or initialQuestion changes
  useEffect(() => {
    if (initialQuestion) {
      setSelectedQuestion(initialQuestion);
    } else if (topic.questions && topic.questions.length > 0) {
      setSelectedQuestion(topic.questions[0]);
    }
    // Clear responses
    setUserAnswer("");
    setEvaluationResult(null);
    setSampleAnswer(null);
    setEvalError(null);
    setSampleError(null);
  }, [topic, initialQuestion]);

  const handleToggleRecord = () => {
    if (!speechSupported || !recognition) {
      alert("Speech recognition is not fully supported in this browser environment. Try typing your response directly!");
      return;
    }

    if (isRecording) {
      recognition.stop();
      setIsRecording(false);
    } else {
      try {
        recognition.start();
        setIsRecording(true);
      } catch (err) {
        console.error(err);
      }
    }
  };

  const getLearnedKey = (type: "vocab" | "idiom", item: string) => {
    return `${topic.id}_${type}_${item.toLowerCase().replace(/\s+/g, "_")}`;
  };

  // Trigger IELTS Speaking Evaluation from Express backend
  const evaluateAnswer = async () => {
    if (!userAnswer.trim()) {
      setEvalError("Please type or record an answer first.");
      return;
    }

    setIsEvaluating(true);
    setEvalError(null);
    setEvaluationResult(null);

    const vocabList = topic.vocabulary.map((v) => v.word);
    const idiomsList = topic.idioms.map((i) => i.phrase);

    try {
      const res = await fetch("/api/evaluate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: topic.title,
          question: selectedQuestion,
          answer: userAnswer,
          vocabularyList: vocabList,
          idiomsList: idiomsList
        })
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to evaluate response.");
      }

      setEvaluationResult(data);
      const bandNum = parseFloat(data.estimatedBand);
      if (!isNaN(bandNum)) {
        onAddEvaluation(bandNum);
      }

      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);

    } catch (err: any) {
      setEvalError(err.message || "Something went wrong during analysis. Please try again.");
    } finally {
      setIsEvaluating(false);
    }
  };

  // Trigger Gemini model answer generation
  const generateModelAnswer = async () => {
    setIsGeneratingSample(true);
    setSampleError(null);
    setSampleAnswer(null);

    const vocabList = topic.vocabulary.map((v) => v.word);
    const idiomsList = topic.idioms.map((i) => i.phrase);

    try {
      const res = await fetch("/api/generate-sample", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: topic.title,
          question: selectedQuestion,
          vocabularyList: vocabList,
          idiomsList: idiomsList
        })
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to generate sample answer.");
      }

      setSampleAnswer(data);
    } catch (err: any) {
      setSampleError(err.message || "Could not retrieve sample answer. Please try again.");
    } finally {
      setIsGeneratingSample(false);
    }
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const topicVocabKeys = topic.vocabulary.map(v => getLearnedKey("vocab", v.word));
  const masteredCount = topicVocabKeys.filter(key => learnedVocabIds.includes(key)).length;
  const totalCount = topic.vocabulary.length || 1;
  const progressPercent = Math.round((masteredCount / totalCount) * 100);

  const getTopicDecor = (title: string) => {
    const t = title.toLowerCase();
    if (t.includes("environment") || t.includes("nature")) return "🌱";
    if (t.includes("people") || t.includes("relationship")) return "👥";
    if (t.includes("education")) return "🎓";
    if (t.includes("work") || t.includes("career")) return "💼";
    if (t.includes("tech") || t.includes("media")) return "⚡";
    if (t.includes("health") || t.includes("life")) return "❤️";
    if (t.includes("home") || t.includes("daily")) return "🏠";
    if (t.includes("travel") || t.includes("transport")) return "✈️";
    if (t.includes("culture") || t.includes("entertainment")) return "🎭";
    if (t.includes("food") || t.includes("drink")) return "🍣";
    if (t.includes("hobbies") || t.includes("free")) return "🎨";
    if (t.includes("society")) return "🌍";
    if (t.includes("consumer") || t.includes("shopping")) return "🛍️";
    if (t.includes("personal") || t.includes("development")) return "📈";
    if (t.includes("science")) return "🔬";
    if (t.includes("animal")) return "🦁";
    if (t.includes("money") || t.includes("finance")) return "💰";
    if (t.includes("global") || t.includes("issue")) return "🚨";
    if (t.includes("event") || t.includes("celebration")) return "🎉";
    if (t.includes("communication")) return "🗣️";
    return "✦";
  };

  const getSortedVocabulary = () => {
    let list = [...topic.vocabulary];
    if (sortBy === "az") {
      list.sort((a, b) => a.word.localeCompare(b.word));
    }
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      list = list.filter(v => v.word.toLowerCase().includes(term) || v.definition.toLowerCase().includes(term));
    }
    return list;
  };

  return (
    <motion.div
      layoutId={`topic-card-container-${topic.id}`}
      className="bg-[#0b1329] rounded-3xl border border-[#ffd700]/15 shadow-2xl overflow-hidden transition-all duration-300 relative z-10 text-gray-100"
    >
      {/* Workspace Header - Dark Navy Solid with Frosted Accents */}
      <div className="p-6 sm:p-8 border-b border-white/10 relative overflow-hidden bg-gradient-to-br from-[#0b1329] via-[#0e1936] to-[#0b1329]">
        {/* Background glow effects */}
        <div className="absolute top-[-40%] right-[-10%] w-72 h-72 rounded-full bg-indigo-500/10 blur-[100px] pointer-events-none" />
        <div className="absolute bottom-[-30%] left-[-10%] w-72 h-72 rounded-full bg-[#ffd700]/5 blur-[90px] pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            {/* Back Button with Left Arrow */}
            <button
              id="back-button"
              onClick={onBack}
              className="flex items-center justify-center w-10 h-10 rounded-xl bg-white/5 border border-white/10 hover:border-[#ffd700]/30 hover:bg-white/10 hover:text-white text-gray-300 transition-all cursor-pointer active:scale-95"
              title="Back to Dashboard"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>

            {/* Topic Icon Container with Glowing borders */}
            <div className="p-3.5 bg-white/5 border border-[#ffd700]/25 rounded-2xl flex items-center justify-center shadow-[0_0_15px_rgba(255,215,0,0.1)] animate-fade-in">
              <TopicIcon name={topic.icon} className="w-8 h-8 text-[#ffd700]" />
            </div>

            {/* Title & Badge */}
            <div>
              <span className="inline-flex items-center gap-1 text-[10px] font-black tracking-widest text-[#ffd700] bg-[#ffd700]/10 border border-[#ffd700]/30 px-2.5 py-1 rounded-full uppercase">
                ✦ MASTER STUDY UNIT
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight mt-2 flex items-center gap-2">
                {topic.title} <span className="text-sm sm:text-base">{getTopicDecor(topic.title)}</span>
              </h2>
              
              {/* Question tags list underneath title */}
              <div className="flex flex-wrap gap-1.5 mt-3">
                {topic.questionTypes.slice(0, 4).map((type, idx) => (
                  <span key={idx} className="premium-chip-glass text-gray-300 text-[10.5px] px-2.5 py-0.5 rounded-full font-semibold">
                    {type}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Master Progress Indicator & Glass Orb Dome */}
          <div className="flex items-center gap-6 self-start lg:self-auto">
            {/* Frosted Glass Progress Card */}
            <div className="premium-glass rounded-2xl p-4 min-w-[180px] sm:min-w-[210px] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-16 h-16 rounded-full bg-[#ffd700]/5 blur-xl pointer-events-none" />
              
              <span className="text-[10px] font-black text-white/50 uppercase tracking-widest block">Vocabulary Mastered</span>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-3xl font-black text-[#ffd700] drop-shadow-[0_0_12px_rgba(255,215,0,0.35)]">
                  {masteredCount}
                </span>
                <span className="text-sm font-bold text-white/40">/</span>
                <span className="text-base font-bold text-white/60">
                  {totalCount}
                </span>
              </div>
              
              {/* Custom Progress Bar */}
              <div className="w-full bg-white/10 h-1.5 rounded-full mt-2 overflow-hidden">
                <div
                  className="bg-emerald-400 h-full rounded-full shadow-[0_0_8px_#10b981] transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* Glowing 3D Glass Dome/Orb Widget */}
            <div className="relative w-20 h-20 flex-shrink-0 hidden sm:flex items-center justify-center">
              {/* Shadow reflection platform */}
              <div className="absolute bottom-1 w-14 h-2 bg-indigo-500/30 rounded-full blur-sm animate-pulse" />
              <div className="absolute bottom-0 w-16 h-1 bg-black/40 rounded-full border border-white/5" />
              
              {/* Spherical Glass Dome */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-indigo-500/10 via-teal-400/10 to-white/20 border border-white/30 backdrop-blur-md shadow-[inset_0_4px_12px_rgba(255,255,255,0.4),0_6px_24px_rgba(0,0,0,0.4),0_0_15px_rgba(56,189,248,0.2)] overflow-hidden flex items-center justify-center animate-pulse">
                {/* Shiny highlight */}
                <div className="absolute top-1 left-2 w-6 h-3 rounded-full bg-white/30 rotate-12 blur-[1px]" />
                
                {/* Floating active sprout icon inside sphere */}
                <div className="animate-bounce animate-duration-3000" style={{ animationDuration: "3s" }}>
                  <TopicIcon name={topic.icon} className="w-7 h-7 text-emerald-400 drop-shadow-[0_0_10px_rgba(52,211,153,0.6)]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Switcher - Full width horizontal premium Glass Bar */}
      <div className="p-4 bg-[#0b1329]/40 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-wrap md:flex-row gap-1 bg-white/5 p-1 rounded-2xl border border-white/10 backdrop-blur-xl shadow-lg">
          {(["vocab", "expressions", "idioms", "upgrades", "practice"] as TabType[]).map((tab) => {
            const isActive = activeTab === tab;
            const labels: Record<TabType, string> = {
              vocab: "Vocabulary Booster",
              expressions: "Useful Expressions",
              idioms: "Universal Idioms",
              upgrades: "Band 9 Replacements",
              practice: "AI Practice Hub"
            };
            const icons: Record<TabType, React.ReactNode> = {
              vocab: <BookOpen className="w-4 h-4" />,
              expressions: <Sparkles className="w-4 h-4" />,
              idioms: <Volume2 className="w-4 h-4" />,
              upgrades: <BookMarked className="w-4 h-4" />,
              practice: <Brain className="w-4 h-4" />
            };

            return (
              <button
                key={tab}
                id={`tab-btn-${tab}`}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer border ${
                  isActive
                    ? "bg-[#ffd700]/15 border-[#ffd700]/30 text-[#ffd700] shadow-[0_0_15px_rgba(255,215,0,0.15)] font-black"
                    : "border-transparent text-gray-300 hover:text-white hover:bg-white/5"
                }`}
              >
                {icons[tab]}
                <span>{labels[tab]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Workspace Body - Solid navy container with custom frosted tabs views */}
      <div className="p-6 sm:p-8 bg-[#0b1329]/95">
        <AnimatePresence mode="wait">
          {/* TAB 1: VOCABULARY BOOSTER */}
          {activeTab === "vocab" && (
            <motion.div
              key="vocab-tab"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              {/* Section Subtitle Bar */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white/5 border border-white/10 p-4 rounded-2xl backdrop-blur-md">
                <div className="border-l-4 border-[#ffd700] pl-4">
                  <h3 className="text-base font-bold text-white tracking-wide">Essential Topic Vocabulary</h3>
                  <p className="text-xs text-white/50">Mark terms as learned to save them in your master stats.</p>
                </div>

                {/* Toolbar controls (Alphabetical Sort, Interactive Search & View Modes) */}
                <div className="flex items-center gap-3 self-stretch md:self-auto flex-wrap md:flex-nowrap">
                  {/* Search bar inside Vocab block */}
                  <div className="relative w-full md:w-56">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder="Search terms..."
                      className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-white/30 focus:border-[#ffd700]/50 focus:ring-1 focus:ring-[#ffd700]/30 outline-none transition-all"
                    />
                  </div>

                  {/* Alphabetical Sort Button */}
                  <button
                    onClick={() => setSortBy(prev => prev === "original" ? "az" : "original")}
                    className={`flex items-center gap-1.5 px-3.5 py-2 border rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                      sortBy === "az"
                        ? "bg-[#ffd700]/20 border-[#ffd700] text-[#ffd700]"
                        : "bg-white/5 border-white/10 hover:border-white/20 text-gray-300"
                    }`}
                    title="Toggle alphabetical sorting"
                  >
                    <span>A-Z Sort</span>
                    <ChevronRight className={`w-3.5 h-3.5 transform transition-transform ${sortBy === "az" ? "rotate-90 text-[#ffd700]" : "text-gray-400"}`} />
                  </button>

                  {/* Grid / List view switcher */}
                  <div className="flex items-center gap-1 bg-white/5 border border-white/10 p-1 rounded-xl">
                    <button
                      onClick={() => setViewMode("grid")}
                      className={`p-1.5 rounded-lg transition-all cursor-pointer ${viewMode === "grid" ? "bg-[#ffd700]/15 border border-[#ffd700]/30 text-[#ffd700]" : "text-gray-400 hover:text-white"}`}
                      title="Grid View"
                    >
                      <Grid className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setViewMode("list")}
                      className={`p-1.5 rounded-lg transition-all cursor-pointer ${viewMode === "list" ? "bg-[#ffd700]/15 border border-[#ffd700]/30 text-[#ffd700]" : "text-gray-400 hover:text-white"}`}
                      title="List View"
                    >
                      <List className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Grid or List of Vocabulary cards */}
              {getSortedVocabulary().length > 0 ? (
                <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 gap-6" : "flex flex-col gap-5"}>
                  {getSortedVocabulary().map((vocab, index) => {
                    const key = getLearnedKey("vocab", vocab.word);
                    const isLearned = learnedVocabIds.includes(key);

                    return (
                      <div
                        key={index}
                        id={`vocab-item-${index}`}
                        className={`relative group rounded-2xl p-5 transition-all duration-300 flex flex-col justify-between overflow-hidden premium-glass premium-glass-hover premium-glass-shimmer ${
                          isLearned
                            ? "border-emerald-500/30 bg-emerald-500/10 shadow-lg shadow-emerald-500/5"
                            : ""
                        }`}
                      >
                        {/* Interactive glowing lines inside cards on hover */}
                        <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-[#ffd700]/2 blur-2xl group-hover:bg-[#ffd700]/5 transition-all duration-500 pointer-events-none" />

                        <div>
                          {/* Word Heading */}
                          <div className="flex justify-between items-start gap-4 mb-3">
                            <div className="flex items-center gap-3 flex-wrap">
                              {/* Glowing squircle container of the topic icon for cards */}
                              <div className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-colors ${
                                isLearned
                                  ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.1)]"
                                  : "bg-white/5 border-white/10 text-[#ffd700] group-hover:border-[#ffd700]/30 group-hover:bg-white/10"
                              }`}>
                                <TopicIcon name={topic.icon} className="w-5 h-5" />
                              </div>

                              <div>
                                <h4 className="text-base sm:text-lg font-black text-white tracking-tight leading-tight flex items-center gap-2">
                                  {vocab.word}
                                  <button
                                    id={`btn-pronounce-vocab-${index}`}
                                    onClick={() => speakText(vocab.word)}
                                    className={`p-1 rounded-full text-[#ffd700] hover:bg-white/5 transition-colors cursor-pointer flex items-center justify-center ${
                                      playingText === vocab.word ? "animate-pulse ring-2 ring-[#ffd700]/30 bg-white/5" : ""
                                    }`}
                                    title="Listen to Pronunciation"
                                  >
                                    <Volume2 className="w-3.5 h-3.5" />
                                  </button>
                                </h4>
                                
                                {/* POS Tag */}
                                <span className="inline-block text-[9.5px] uppercase font-black text-white/50 bg-white/5 px-2 py-0.5 border border-white/10 rounded mt-1">
                                  {vocab.pos}
                                </span>
                              </div>
                            </div>

                            {/* Top Card Actions: Mark Learned Checkbox */}
                            <button
                              id={`btn-learn-vocab-${index}`}
                              onClick={() => toggleLearnedVocab(key)}
                              className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                                isLearned
                                  ? "bg-emerald-500/20 border-emerald-500 text-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.15)]"
                                  : "bg-white/5 border-white/10 text-gray-400 hover:bg-[#ffd700]/15 hover:text-[#ffd700] hover:border-[#ffd700]/30"
                              }`}
                              title={isLearned ? "Unmark learned" : "Mark as learned"}
                            >
                              {isLearned ? <Check className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                            </button>
                          </div>

                          {/* Definition Text */}
                          <p className="text-xs sm:text-sm text-gray-300 mb-4 leading-relaxed mt-2.5">
                            <span className="font-extrabold text-white">Definition:</span> {vocab.definition}
                          </p>
                        </div>

                        {/* IELTS Spoken Example box - custom stylized left border */}
                        <div className="bg-[#0b1329]/60 border border-white/5 rounded-xl p-3.5 border-l-2 border-l-[#ffd700]/50 shadow-inner">
                          <span className="text-[9px] font-black uppercase tracking-wider text-[#ffd700] block mb-1">
                            IELTS Spoken Example
                          </span>
                          <p className="text-xs text-white/85 italic leading-relaxed font-medium">
                            &ldquo;{vocab.example}&rdquo;
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="p-12 text-center bg-white/5 border border-white/10 rounded-2xl">
                  <BookOpenCheck className="w-12 h-12 mx-auto text-white/20 mb-3" />
                  <p className="text-sm font-bold text-white/60">No vocabulary matches your search terms.</p>
                  <button onClick={() => setSearchTerm("")} className="mt-2 text-xs text-[#ffd700] font-black underline cursor-pointer">Clear Search</button>
                </div>
              )}
            </motion.div>
          )}

          {/* TAB 2: UNIVERSAL IDIOMS */}
          {activeTab === "idioms" && (
            <motion.div
              key="idioms-tab"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-l-4 border-[#ffd700] pl-4">
                <h3 className="text-lg font-black text-white">Universal Idioms & Expressions</h3>
                <p className="text-xs text-white/50">Incredibly natural idioms that will instantly boost your speaking score.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {topic.idioms.map((idiom, index) => {
                  const key = getLearnedKey("idiom", idiom.phrase);
                  const isLearned = learnedVocabIds.includes(key);

                  return (
                    <div
                      key={index}
                      id={`idiom-item-${index}`}
                      className={`relative group rounded-2xl p-5 transition-all duration-300 flex flex-col justify-between overflow-hidden premium-glass premium-glass-hover premium-glass-shimmer ${
                        isLearned
                          ? "border-emerald-500/30 bg-emerald-500/10 shadow-lg shadow-emerald-500/5"
                          : ""
                      }`}
                    >
                      <div className="absolute top-0 right-0 w-24 h-24 bg-[#ffd700]/2 rounded-full blur-xl group-hover:bg-[#ffd700]/5 transition-all duration-500" />
                      
                      <div>
                        {/* Phrase Heading */}
                        <div className="flex justify-between items-start gap-4 mb-3">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h4 className="text-base sm:text-lg font-black text-[#ffd700] tracking-tight leading-tight flex items-center gap-1.5">
                              &ldquo;{idiom.phrase}&rdquo;
                              <button
                                id={`btn-pronounce-idiom-${index}`}
                                onClick={() => speakText(idiom.phrase)}
                                className={`p-1 rounded-full text-[#ffd700] hover:bg-white/5 transition-colors cursor-pointer flex items-center justify-center ${
                                  playingText === idiom.phrase ? "animate-pulse ring-2 ring-[#ffd700]/30 bg-white/5" : ""
                                }`}
                                title="Listen to Pronunciation"
                              >
                                <Volume2 className="w-3.5 h-3.5" />
                              </button>
                            </h4>
                          </div>

                          <button
                            id={`btn-learn-idiom-${index}`}
                            onClick={() => toggleLearnedVocab(key)}
                            className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                              isLearned
                                ? "bg-emerald-500/20 border-emerald-500 text-emerald-400"
                                : "bg-white/5 border-white/10 text-gray-400 hover:bg-[#ffd700]/15 hover:text-[#ffd700] hover:border-[#ffd700]/30"
                            }`}
                            title={isLearned ? "Unmark learned" : "Mark as learned"}
                          >
                            {isLearned ? <Check className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                          </button>
                        </div>

                        {/* Meaning text */}
                        <p className="text-xs sm:text-sm text-gray-300 mb-4 leading-relaxed">
                          <span className="font-extrabold text-white">Natural Meaning:</span> {idiom.meaning}
                        </p>
                      </div>

                      {/* Example display box */}
                      <div className="bg-[#0b1329]/60 border border-white/5 rounded-xl p-3.5 border-l-2 border-l-purple-500/50 shadow-inner">
                        <span className="text-[9px] font-black uppercase tracking-wider text-purple-400 block mb-1">
                          How to speak it
                        </span>
                        <p className="text-xs text-white/85 italic leading-relaxed font-medium">
                          &ldquo;{idiom.example}&rdquo;
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* TAB 3: BAND 9 REPLACEMENTS */}
          {activeTab === "upgrades" && (
            <motion.div
              key="upgrades-tab"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <div className="border-l-4 border-[#ffd700] pl-4">
                <h3 className="text-lg font-black text-white">Vocabulary Upgrades (Band 5 vs. Band 9)</h3>
                <p className="text-xs text-white/50 mt-0.5">Swap common words for high-scoring, precise phrases in context.</p>
              </div>

              <div className="space-y-4">
                {topic.upgrades.map((upgrade, index) => (
                  <div
                    key={index}
                    id={`upgrade-item-${index}`}
                    className="grid grid-cols-1 md:grid-cols-3 rounded-2xl overflow-hidden premium-glass premium-glass-hover premium-glass-shimmer"
                  >
                    {/* Context Cell */}
                    <div className="bg-[#0b1329]/60 p-4 border-b md:border-b-0 md:border-r border-white/10 flex items-center gap-3">
                      <HelpCircle className="w-5 h-5 text-[#ffd700] flex-shrink-0" />
                      <div>
                        <div className="text-[9px] uppercase font-black text-white/40">Speaking Context</div>
                        <p className="text-xs font-bold text-gray-200 leading-tight mt-0.5">{upgrade.context}</p>
                      </div>
                    </div>

                    {/* Band 5/6 Original Cell */}
                    <div className="p-4 flex flex-col justify-center border-b md:border-b-0 md:border-r border-white/10 bg-[#0b1329]/20">
                      <span className="text-[9.5px] font-black text-red-400 bg-red-400/10 border border-red-400/30 px-2.5 py-0.5 rounded-full w-fit mb-2">
                        Basic Phrasing (Band 5-6)
                      </span>
                      <p className="text-xs sm:text-sm font-medium text-white/50 italic leading-relaxed">
                        &ldquo;...and it was <span className="text-red-400/90 line-through font-semibold">{upgrade.original}</span>.&rdquo;
                      </p>
                    </div>

                    {/* Band 9 Upgraded Cell */}
                    <div className="p-4 flex flex-col justify-center bg-[#ffd700]/5">
                      <span className="text-[9.5px] font-black text-[#ffd700] bg-[#ffd700]/10 border border-[#ffd700]/30 px-2.5 py-0.5 rounded-full w-fit mb-2">
                        Elite Upgrade (Band 8-9)
                      </span>
                      <p className="text-xs sm:text-sm font-black text-white italic leading-relaxed">
                        &ldquo;...and it was <span className="text-[#ffd700] font-extrabold drop-shadow-[0_0_8px_rgba(255,215,0,0.2)]">{upgrade.replacement}</span>.&rdquo;
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* TAB: USEFUL EXPRESSIONS */}
          {activeTab === "expressions" && (
            <motion.div
              key="expressions-tab"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white/5 border border-white/10 p-5 rounded-2xl backdrop-blur-md">
                <div>
                  <h3 className="text-lg font-black text-white flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-[#ffd700]" />
                    High-Value Reusable Expressions
                  </h3>
                  <p className="text-xs text-white/60 mt-1">
                    Master these 8 versatile structures to articulate your ideas naturally across all IELTS Speaking parts.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {topic.usefulExpressions?.map((expr, idx) => (
                  <div key={idx} className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-[#ffd700]/30 transition-all flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[10px] font-black uppercase tracking-wider text-[#ffd700] bg-[#ffd700]/10 px-2.5 py-1 rounded-full border border-[#ffd700]/20">
                          Expression {idx + 1}
                        </span>
                        <button
                          onClick={() => speakText(expr.expression)}
                          className="text-gray-400 hover:text-[#ffd700] transition-colors p-1.5 rounded-lg hover:bg-white/5 cursor-pointer"
                          title="Listen to expression"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-sm sm:text-base font-black text-white mb-3 leading-snug">
                        &ldquo;{expr.expression}&rdquo;
                      </p>
                      <div className="p-3.5 rounded-xl bg-black/30 border border-white/5 text-xs text-slate-300">
                        <span className="text-[10px] font-extrabold uppercase text-[#b8860b] block mb-1">
                          In Context Example:
                        </span>
                        <p className="italic leading-relaxed">&ldquo;{expr.example}&rdquo;</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* TAB 4: ACTIVE AI PRACTICE HUB */}
          {activeTab === "practice" && (
            <motion.div
              key="practice-tab"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <div className="border-l-4 border-[#ffd700] pl-4">
                <h3 className="text-lg font-black text-white">Interactive AI Speaking Assistant</h3>
                <p className="text-xs text-white/50 mt-0.5">Select a real IELTS question, get Band 9 models, or record and evaluate your own voice!</p>
              </div>

              {/* Question Selection Grid */}
              <div className="p-5 rounded-2xl premium-glass">
                <div className="space-y-3">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-2">
                    <span className="text-[10px] font-black text-[#ffd700] uppercase tracking-widest block">Select Practice Question</span>
                    
                    {/* Part Filter Switcher */}
                    <div className="flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/10 text-[10px] font-bold">
                      <button
                        onClick={() => setPartFilter("all")}
                        className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                          partFilter === "all" ? "bg-[#ffd700] text-black font-black" : "text-gray-300 hover:text-white"
                        }`}
                      >
                        All ({topic.questions.length})
                      </button>
                      <button
                        onClick={() => setPartFilter("part1")}
                        className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                          partFilter === "part1" ? "bg-[#ffd700] text-black font-black" : "text-gray-300 hover:text-white"
                        }`}
                      >
                        Part 1 ({topic.part1Questions?.length || 0})
                      </button>
                      <button
                        onClick={() => setPartFilter("part2")}
                        className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                          partFilter === "part2" ? "bg-[#ffd700] text-black font-black" : "text-gray-300 hover:text-white"
                        }`}
                      >
                        Part 2 Cue Card
                      </button>
                      <button
                        onClick={() => setPartFilter("part3")}
                        className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                          partFilter === "part3" ? "bg-[#ffd700] text-black font-black" : "text-gray-300 hover:text-white"
                        }`}
                      >
                        Part 3 ({topic.part3Questions?.length || 0})
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {(
                      partFilter === "part1"
                        ? topic.part1Questions || []
                        : partFilter === "part2"
                        ? topic.part2CueCard ? [topic.part2CueCard.title] : []
                        : partFilter === "part3"
                        ? topic.part3Questions || []
                        : topic.questions
                    ).map((question, index) => {
                      const isSelected = selectedQuestion === question;
                      const isPart1 = topic.part1Questions?.includes(question);
                      const isPart2 = topic.part2CueCard?.title === question;
                      const isPart3 = topic.part3Questions?.includes(question);
                      
                      const partBadge = isPart2 ? "Part 2" : isPart3 ? "Part 3" : "Part 1";

                      return (
                        <button
                          key={index}
                          id={`question-select-btn-${index}`}
                          onClick={() => {
                            setSelectedQuestion(question);
                            setUserAnswer("");
                            setEvaluationResult(null);
                            setSampleAnswer(null);
                          }}
                          className={`w-full text-left p-3.5 rounded-xl border text-xs transition-all duration-200 flex justify-between items-center cursor-pointer ${
                            isSelected
                              ? "bg-[#ffd700]/10 border-[#ffd700]/40 shadow-sm font-black text-[#ffd700]"
                              : "bg-white/5 border-white/5 hover:border-white/25 text-gray-300 hover:text-white"
                          }`}
                        >
                          <span className="flex items-start gap-2 pr-4">
                            <span className="text-[9px] font-black uppercase text-[#ffd700] bg-[#ffd700]/10 border border-[#ffd700]/20 px-1.5 py-0.5 rounded flex-shrink-0 mt-0.5">
                              {partBadge}
                            </span>
                            <span>{question}</span>
                          </span>
                          <ChevronRight className={`w-4 h-4 flex-shrink-0 transition-transform ${isSelected ? "text-[#ffd700] translate-x-0.5" : "text-gray-400"}`} />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Main Workspace splits */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                {/* LEFT COLUMN: Input and Controls */}
                <div className="space-y-5">
                  {/* Dedicated Space for Active Selected Question */}
                  <div className="p-5 rounded-2xl relative overflow-hidden premium-glass">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/2 rounded-full blur-2xl pointer-events-none" />
                    
                    <div className="flex items-center justify-between gap-3 flex-wrap mb-3.5">
                      <div className="flex items-center gap-2">
                        <span className="flex h-2.5 w-2.5 rounded-full bg-[#ffd700] animate-pulse" />
                        <span className="text-[10px] font-black uppercase tracking-widest text-[#ffd700]">
                          Active Practice Question
                        </span>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        {/* Next Question Button (Header) */}
                        <button
                          id="next-question-btn"
                          onClick={() => {
                            if (topic.questions.length > 0) {
                              const currentIndex = topic.questions.indexOf(selectedQuestion);
                              const nextIndex = (currentIndex + 1) % topic.questions.length;
                              setSelectedQuestion(topic.questions[nextIndex]);
                              setUserAnswer("");
                              setEvaluationResult(null);
                              setSampleAnswer(null);
                            }
                          }}
                          disabled={topic.questions.length <= 1}
                          className="flex items-center gap-1 px-3 py-1.5 bg-[#ffd700]/10 hover:bg-[#ffd700]/20 text-[#ffd700] border border-[#ffd700]/30 rounded-xl text-[10.5px] font-black transition-all cursor-pointer disabled:opacity-40 disabled:pointer-events-none"
                          title="Cycle to the next question"
                        >
                          <span>Next Q ➡️</span>
                        </button>

                        {/* Random Question Button */}
                        <button
                          id="random-question-btn"
                          onClick={() => {
                            if (topic.questions.length > 0) {
                              const randomIndex = Math.floor(Math.random() * topic.questions.length);
                              const randomQ = topic.questions[randomIndex];
                              setSelectedQuestion(randomQ);
                              setUserAnswer("");
                              setEvaluationResult(null);
                              setSampleAnswer(null);
                            }
                          }}
                          disabled={topic.questions.length === 0}
                          className="flex items-center gap-1 px-3 py-1.5 bg-white/5 hover:bg-white/10 text-gray-300 border border-white/10 rounded-xl text-[10.5px] font-black transition-all cursor-pointer disabled:opacity-40 disabled:pointer-events-none"
                          title="Randomly select a question from this topic"
                        >
                          <span>🎲 Random</span>
                        </button>
                      </div>
                    </div>

                    {topic.questions.length > 0 ? (
                      <div className="space-y-3">
                        <div className="text-base font-black text-white leading-relaxed pl-1">
                          &ldquo;{selectedQuestion || topic.questions[0]}&rdquo;
                        </div>

                        {/* Part 2 Cue Card Bullets if Part 2 question is selected */}
                        {topic.part2CueCard && selectedQuestion === topic.part2CueCard.title && (
                          <div className="p-4 rounded-xl bg-[#ffd700]/10 border border-[#ffd700]/30 text-white mt-3 space-y-2">
                            <span className="text-[10px] font-black uppercase tracking-wider text-[#ffd700] block">
                              Cue Card Task – You should say:
                            </span>
                            <ul className="list-disc list-inside space-y-1 text-xs text-slate-200 font-medium pl-1">
                              {topic.part2CueCard.bulletPoints.map((bullet, idx) => (
                                <li key={idx}>{bullet}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                        
                        <div className="pt-2 flex items-center justify-between text-[11px] text-white/50 font-bold">
                          <span>Question {topic.questions.indexOf(selectedQuestion) + 1} of {topic.questions.length}</span>
                        </div>
                      </div>
                    ) : (
                      <div className="text-sm font-semibold text-red-400 pl-1 italic">
                        No questions available for this topic yet.
                      </div>
                    )}
                  </div>

                  {/* IELTS Countdown Practice Timer Card (Gold-navy accent) */}
                  <div className="border border-[#ffd700]/25 rounded-2xl p-5 text-center relative overflow-hidden premium-glass">
                    {/* Glowing Accent background line */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-1 bg-[#ffd700] shadow-[0_0_12px_2px_#ffd700]" />
                    
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-3">
                      <div className="flex items-center gap-2 text-[#ffd700]">
                        <Clock className="w-4 h-4 text-[#ffd700]" />
                        <span className="text-[10px] font-black uppercase tracking-widest">IELTS Countdown Timer</span>
                      </div>
                      
                      {/* +/- adjustment buttons */}
                      <div className="flex items-center gap-1 bg-[#0b1329]/60 px-2 py-1 rounded-xl border border-white/15">
                        <button
                          onClick={decrementTimer}
                          disabled={isTimerRunning || timerDuration <= 60}
                          className="w-6 h-6 rounded-lg border border-[#ffd700]/30 flex items-center justify-center font-black text-[#ffd700] hover:bg-[#ffd700]/20 disabled:opacity-20 disabled:pointer-events-none transition-all cursor-pointer text-xs"
                          title="Decrease duration"
                        >
                          -
                        </button>
                        <span className="text-[10.5px] font-bold text-gray-300 min-w-[55px]">
                          {timerDuration / 60} min
                        </span>
                        <button
                          onClick={incrementTimer}
                          disabled={isTimerRunning || timerDuration >= 300}
                          className="w-6 h-6 rounded-lg border border-[#ffd700]/30 flex items-center justify-center font-black text-[#ffd700] hover:bg-[#ffd700]/20 disabled:opacity-20 disabled:pointer-events-none transition-all cursor-pointer text-xs"
                          title="Increase duration"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6 py-1">
                      {/* Circular displays */}
                      <div className="relative flex items-center justify-center w-24 h-24">
                        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
                          {/* Track */}
                          <circle
                            cx="60"
                            cy="60"
                            r="52"
                            className="stroke-white/10"
                            strokeWidth="5"
                            fill="transparent"
                          />
                          {/* Glowing active progress bar */}
                          <circle
                            cx="60"
                            cy="60"
                            r="52"
                            style={{
                              stroke: getTimerColor(),
                              strokeDasharray: 2 * Math.PI * 52,
                              strokeDashoffset: 2 * Math.PI * 52 - (timeLeft / timerDuration) * (2 * Math.PI * 52),
                              transition: isTimerRunning ? "stroke-dashoffset 1s linear, stroke 0.3s" : "stroke-dashoffset 0.3s ease, stroke 0.3s"
                            }}
                            strokeWidth="6"
                            strokeLinecap="round"
                            fill="transparent"
                          />
                        </svg>
                        
                        <div className={`absolute inset-0 flex flex-col items-center justify-center select-none ${isTimerRunning ? "animate-pulse" : ""}`}>
                          <span 
                            className="text-xl font-mono font-black tracking-tight"
                            style={{ color: getTimerColor() }}
                          >
                            {formatTime(timeLeft)}
                          </span>
                          <span className="text-[7.5px] font-extrabold text-white/40 uppercase tracking-widest mt-0.5">
                            {isTimerRunning ? "Speaking" : "Paused"}
                          </span>
                        </div>
                      </div>

                      {/* Controls */}
                      <div className="flex flex-col gap-2 min-w-[130px]">
                        {!isTimerRunning ? (
                          <button
                            onClick={() => {
                              setIsTimerRunning(true);
                              setShowTimeUpBanner(false);
                            }}
                            disabled={timeLeft <= 0}
                            className="w-full px-4 py-2 rounded-xl bg-[#ffd700] hover:bg-[#ffd700]/95 text-[#0b1329] font-black text-[11px] flex items-center justify-center gap-1.5 transition-all cursor-pointer disabled:opacity-40 disabled:pointer-events-none shadow-md shadow-[#ffd700]/10"
                          >
                            <Play className="w-3.5 h-3.5 fill-current" /> Start Practice
                          </button>
                        ) : (
                          <button
                            onClick={() => setIsTimerRunning(false)}
                            className="w-full px-4 py-2 rounded-xl border border-[#ffd700]/50 text-[#ffd700] hover:bg-[#ffd700]/10 font-bold text-[11px] flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                          >
                            <span className="inline-block w-2 h-2 bg-[#ffd700] rounded-sm animate-ping" /> Pause Timer
                          </button>
                        )}
                        
                        <button
                          onClick={() => {
                            setIsTimerRunning(false);
                            setTimeLeft(timerDuration);
                            setShowTimeUpBanner(false);
                          }}
                          className="w-full px-4 py-1.5 rounded-xl border border-white/10 text-white/50 hover:text-white hover:border-white/30 font-bold text-[10.5px] transition-colors cursor-pointer"
                        >
                          Reset Timer
                        </button>
                      </div>
                    </div>

                    {/* Banner popup inside card */}
                    {showTimeUpBanner && (
                      <div className="mt-3 p-3 bg-red-500/15 border border-red-500/30 text-red-200 rounded-xl text-[11px] font-semibold flex items-center justify-between gap-3 animate-fade-in text-left">
                        <div className="flex items-center gap-2">
                          <span className="text-sm">⏳</span>
                          <span>Time's up! Great job finishing your speaking interval. Try analyzing your answer now!</span>
                        </div>
                        <button 
                          onClick={() => setShowTimeUpBanner(false)}
                          className="text-white hover:text-red-300 font-bold text-sm px-1"
                        >
                          ×
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Header text for Response Field */}
                  <div className="flex justify-between items-center px-1">
                    <span className="text-[11.5px] font-black text-white/50 uppercase tracking-widest flex items-center gap-1.5">
                      <MessageSquareText className="w-4 h-4 text-[#ffd700]" /> Your Spoken Response
                    </span>

                    <span className="text-xs font-bold text-white/40">
                      {userAnswer.trim() ? userAnswer.trim().split(/\s+/).length : 0} Words
                    </span>
                  </div>

                  {/* Textarea container in Glass Style */}
                  <div className="relative rounded-2xl overflow-hidden group premium-glass focus-within:border-[#ffd700]/50 focus-within:ring-2 focus-within:ring-[#ffd700]/10">
                    <textarea
                      id="user-answer-input"
                      rows={6}
                      value={userAnswer}
                      onChange={(e) => setUserAnswer(e.target.value)}
                      placeholder={
                        isRecording
                          ? "Listening to you speak... speak clearly into your microphone..."
                          : "Type your answer here, or click the mic button below to dictate your spoken answer directly! Try to weave in the topic vocabulary."
                      }
                      className="w-full border-0 p-4 pb-14 bg-transparent focus:ring-0 text-sm text-white placeholder-white/30 resize-none font-medium leading-relaxed outline-none"
                    />

                    {/* Recording pulse overlay */}
                    {isRecording && (
                      <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-red-500 text-white text-[9px] font-black px-2.5 py-1 rounded-full uppercase animate-pulse border border-red-400">
                        <span className="w-1.5 h-1.5 bg-white rounded-full animate-ping" />
                        Live Recording
                      </div>
                    )}

                    {/* Controls embedded inside Textarea footer */}
                    <div className="absolute bottom-0 inset-x-0 bg-white/5 border-t border-white/10 px-4 py-2.5 flex justify-between items-center backdrop-blur-md">
                      {/* Speech recognition mic trigger */}
                      <button
                        id="mic-record-button"
                        onClick={handleToggleRecord}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                          isRecording
                            ? "bg-red-500 hover:bg-red-600 text-white shadow-lg shadow-red-500/20"
                            : "bg-white/5 border border-white/10 hover:border-[#ffd700]/30 text-gray-300 hover:text-[#ffd700]"
                        }`}
                        title={speechSupported ? "Dictate your speech" : "Speech recognition not supported in this browser"}
                      >
                        {isRecording ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                        {isRecording ? "Stop Dictation" : "Dictate (Speech to Text)"}
                      </button>

                      <button
                        id="clear-input-button"
                        onClick={() => setUserAnswer("")}
                        className="text-[10.5px] font-black text-white/40 hover:text-red-400 transition-colors cursor-pointer"
                      >
                        Clear text
                      </button>
                    </div>
                  </div>

                  {/* AI Evaluation trigger buttons */}
                  <div className="flex flex-col sm:flex-row gap-3 pt-1">
                    <button
                      id="ai-evaluate-button"
                      onClick={evaluateAnswer}
                      disabled={isEvaluating || !userAnswer.trim()}
                      className="flex-1 flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 border border-purple-400/25 text-white font-black text-xs uppercase tracking-widest shadow-lg shadow-purple-500/10 active:scale-95 transition-all disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
                    >
                      {isEvaluating ? (
                        <>
                          <RotateCw className="w-3.5 h-3.5 animate-spin" />
                          Evaluating response...
                        </>
                      ) : (
                        <>
                          <Brain className="w-4 h-4 text-[#ffd700]" />
                          Analyze response with AI Coach
                        </>
                      )}
                    </button>

                    <button
                      id="generate-model-button"
                      onClick={generateModelAnswer}
                      disabled={isGeneratingSample}
                      className="flex-1 flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 hover:border-[#ffd700]/30 text-white font-black text-xs uppercase tracking-widest active:scale-95 transition-all disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
                    >
                      {isGeneratingSample ? (
                        <>
                          <RotateCw className="w-3.5 h-3.5 animate-spin" />
                          Generating Answer...
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4 text-[#ffd700]" />
                          Get Band 9 Model Answer
                        </>
                      )}
                    </button>
                  </div>

                  {/* Error alerts */}
                  {evalError && (
                    <div className="p-4 bg-red-500/10 border border-red-500/25 rounded-xl flex items-start gap-2 text-red-200 backdrop-blur-md">
                      <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0 text-red-400" />
                      <div className="text-xs font-semibold leading-relaxed">
                        <p className="font-black text-red-300">Analysis Failed</p>
                        <p>{evalError}</p>
                      </div>
                    </div>
                  )}

                  {sampleError && (
                    <div className="p-4 bg-red-500/10 border border-red-500/25 rounded-xl flex items-start gap-2 text-red-200 backdrop-blur-md">
                      <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0 text-red-400" />
                      <div className="text-xs font-semibold leading-relaxed">
                        <p className="font-black text-red-300">Model Answer Unavailable</p>
                        <p>{sampleError}</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* RIGHT COLUMN: Interactive suggested Vocabulary Booster panel */}
                <div className="p-5 rounded-2xl space-y-4 premium-glass">
                  <div className="flex justify-between items-center border-b border-white/10 pb-2">
                    <span className="text-[10.5px] font-black text-white/50 uppercase tracking-widest flex items-center gap-1.5">
                      <BookMarked className="w-4 h-4 text-[#ffd700]" /> Suggested Vocab & Idioms
                    </span>
                  </div>

                  <div className="space-y-3 max-h-[300px] overflow-y-auto scrollbar-thin">
                    {/* Words */}
                    <div>
                      <span className="text-[9.5px] font-black text-[#ffd700] uppercase tracking-widest block mb-2">High-scoring Words</span>
                      <div className="flex flex-wrap gap-2">
                        {topic.vocabulary.map((vocab, idx) => (
                          <div
                            key={idx}
                            onClick={() => {
                              setUserAnswer((prev) => (prev ? prev + " " + vocab.word : vocab.word));
                            }}
                            className="text-xs bg-white/5 hover:bg-white/15 border border-white/10 hover:border-[#ffd700]/30 cursor-pointer text-white/90 font-bold rounded-xl px-3 py-1.5 transition-all flex items-center gap-1.5 group/badge shadow-sm"
                          >
                            <span>{vocab.word}</span>
                            <span className="text-[8.5px] text-white/40 font-black uppercase bg-white/5 px-1 py-0.2 rounded border border-white/5">{vocab.pos}</span>
                            <button
                              id={`btn-pronounce-checklist-vocab-${idx}`}
                              onClick={(e) => {
                                e.stopPropagation();
                                speakText(vocab.word);
                              }}
                              className={`p-0.5 rounded hover:bg-white/10 text-[#ffd700] transition-colors cursor-pointer flex items-center justify-center ${
                                playingText === vocab.word ? "bg-white/10 ring-1 ring-[#ffd700]/30" : ""
                              }`}
                              title="Listen"
                            >
                              <Volume2 className="w-3 h-3" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Idioms */}
                    <div className="pt-2 border-t border-white/5">
                      <span className="text-[9.5px] font-black text-[#ffd700] uppercase tracking-widest block mb-2">Suggested Idioms</span>
                      <div className="flex flex-wrap gap-2">
                        {topic.idioms.map((idiom, idx) => (
                          <div
                            key={idx}
                            onClick={() => {
                              setUserAnswer((prev) => (prev ? prev + " " + idiom.phrase : idiom.phrase));
                            }}
                            className="text-xs bg-white/5 hover:bg-white/15 border border-white/10 hover:border-[#ffd700]/30 cursor-pointer text-[#ffd700] hover:text-white font-bold rounded-xl px-3 py-1.5 transition-all flex items-center gap-1.5 group/badge shadow-sm"
                          >
                            <span>&ldquo;{idiom.phrase}&rdquo;</span>
                            <button
                              id={`btn-pronounce-checklist-idiom-${idx}`}
                              onClick={(e) => {
                                e.stopPropagation();
                                speakText(idiom.phrase);
                              }}
                              className={`p-0.5 rounded hover:bg-white/10 text-[#ffd700] transition-colors cursor-pointer flex items-center justify-center ${
                                playingText === idiom.phrase ? "bg-white/10 ring-1 ring-[#ffd700]/30" : ""
                              }`}
                              title="Listen"
                            >
                              <Volume2 className="w-3 h-3" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-[9px] text-white/40 italic flex items-center gap-1 mt-2 font-medium">
                    <Sparkles className="w-3 h-3 text-[#ffd700]" />
                    Tip: Click on any word or idiom above to add it directly to your answer.
                  </p>
                </div>
              </div>

              {/* SECTION: Model Answer Displays (Frosted Glass Container) */}
              {sampleAnswer && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-6 rounded-2xl mt-4 space-y-4 relative overflow-hidden premium-glass"
                >
                  <div className="absolute top-0 right-0 w-36 h-36 bg-[#ffd700]/2 rounded-full blur-2xl pointer-events-none" />
                  
                  <div className="flex justify-between items-start flex-wrap gap-3">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-[#ffd700]/10 border border-[#ffd700]/25 rounded-xl text-[#ffd700]">
                        <Sparkles className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[9px] font-black uppercase tracking-widest text-[#ffd700] block">Expert Model Answer</span>
                        <h4 className="text-sm font-black text-white mt-0.5">Perfect Band 9 Response</h4>
                      </div>
                    </div>

                    <button
                      id="copy-model-answer"
                      onClick={() => copyToClipboard(sampleAnswer.sampleAnswer, "model")}
                      className="text-xs text-[#ffd700] hover:text-white flex items-center gap-1 font-bold bg-white/5 border border-[#ffd700]/30 hover:border-[#ffd700] px-3 py-1.5 rounded-xl cursor-pointer transition-all"
                    >
                      {copiedText === "model" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      {copiedText === "model" ? "Copied" : "Copy response"}
                    </button>
                  </div>

                  <div className="bg-[#0b1329]/60 border border-white/10 p-4 rounded-xl shadow-inner">
                    <p className="text-sm text-white/95 italic leading-relaxed font-semibold">&ldquo;{sampleAnswer.sampleAnswer}&rdquo;</p>
                  </div>

                  <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                    <h5 className="text-xs font-black text-[#ffd700] uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                      <Brain className="w-3.5 h-3.5" /> IELTS Coach Explanation
                    </h5>
                    <p className="text-xs text-white/80 leading-relaxed font-semibold">{sampleAnswer.explanation}</p>
                  </div>
                </motion.div>
              )}

              {/* SECTION: Evaluation Results Display */}
              {evaluationResult && (
                <div ref={resultRef} className="space-y-6 pt-6 border-t border-white/15">
                  <div className="p-6 rounded-3xl space-y-6 premium-glass border border-[#ffd700]/20">
                    {/* Header Score summary */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-5">
                      <div className="flex items-center gap-3">
                        <div className="p-3 bg-[#ffd700]/10 border border-[#ffd700]/30 rounded-2xl text-[#ffd700]">
                          <Award className="w-6 h-6" />
                        </div>
                        <div>
                          <span className="text-[9px] font-black uppercase tracking-widest text-[#ffd700] block">IELTS Assessment Report</span>
                          <h4 className="text-base sm:text-lg font-black text-white">Your Speaking Evaluation</h4>
                        </div>
                      </div>

                      {/* Band Score Gauge */}
                      <div className="flex items-center gap-3 bg-[#0b1329]/80 border border-white/10 p-2.5 rounded-2xl pr-4 shadow-md w-fit">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-600 text-white flex items-center justify-center text-xl font-black shadow">
                          {evaluationResult.estimatedBand}
                        </div>
                        <div>
                          <div className="text-[9px] font-black text-[#ffd700] uppercase leading-none">Estimated Grade</div>
                          <div className="text-xs font-bold text-white mt-1">
                            {parseFloat(evaluationResult.estimatedBand) >= 8.0
                              ? "Expert / Fluent Speaker"
                              : parseFloat(evaluationResult.estimatedBand) >= 7.0
                              ? "Very Good / Advanced"
                              : parseFloat(evaluationResult.estimatedBand) >= 6.0
                              ? "Competent User"
                              : "Developing Range"}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Vocabulary Checklist validation */}
                    {evaluationResult.usedVocab.length > 0 && (
                      <div className="p-3.5 bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 rounded-xl flex items-center flex-wrap gap-2 text-xs font-bold shadow-inner">
                        <CheckCircle className="w-4 h-4 text-emerald-400" />
                        Successfully used core terms:{" "}
                        {evaluationResult.usedVocab.map((v, i) => (
                          <span key={i} className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 px-2 py-0.5 rounded text-[10.5px]">
                            {v}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Criteria breakdowns */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {/* Fluency */}
                      <div className="p-4 rounded-xl premium-glass shadow-md">
                        <h5 className="text-[11px] font-black text-blue-400 uppercase tracking-widest mb-2 flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-blue-400" /> Fluency & Coherence
                        </h5>
                        <p className="text-xs text-white/80 leading-relaxed font-semibold">{evaluationResult.fluencyFeedback}</p>
                      </div>

                      {/* Lexical Resource */}
                      <div className="p-4 rounded-xl premium-glass shadow-md">
                        <h5 className="text-[11px] font-black text-[#ffd700] uppercase tracking-widest mb-2 flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-[#ffd700]" /> Lexical Resource (Vocab)
                        </h5>
                        <p className="text-xs text-white/80 leading-relaxed font-semibold">{evaluationResult.lexicalFeedback}</p>
                      </div>

                      {/* Grammar */}
                      <div className="p-4 rounded-xl premium-glass shadow-md">
                        <h5 className="text-[11px] font-black text-purple-400 uppercase tracking-widest mb-2 flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-purple-400" /> Grammar Range & Accuracy
                        </h5>
                        <p className="text-xs text-white/80 leading-relaxed font-semibold">{evaluationResult.grammarFeedback}</p>
                      </div>
                    </div>

                    {/* Compare original vs Band 9 rewritten response */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 rounded-2xl p-5 premium-glass">
                      <div>
                        <span className="text-[10px] font-black uppercase tracking-widest text-white/40 block mb-2">Your Original Answer</span>
                        <div className="bg-[#0b1329]/60 p-3.5 rounded-xl border border-white/5 text-xs text-white/70 font-semibold italic min-h-[100px] leading-relaxed">
                          &ldquo;{userAnswer}&rdquo;
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-[10px] font-black uppercase tracking-widest text-[#ffd700] block">Band 9 Version of Your Answer</span>
                          <button
                            onClick={() => copyToClipboard(evaluationResult.band9Version, "band9")}
                            className="text-[10px] text-[#ffd700] hover:text-white font-black flex items-center gap-1"
                          >
                            {copiedText === "band9" ? "Copied" : "Copy version"}
                          </button>
                        </div>
                        <div className="bg-[#ffd700]/5 p-3.5 rounded-xl border border-[#ffd700]/25 text-xs text-white font-black italic min-h-[100px] leading-relaxed">
                          &ldquo;{evaluationResult.band9Version}&rdquo;
                        </div>
                      </div>
                    </div>

                    {/* Top action tips */}
                    <div className="bg-[#ffd700]/5 border border-[#ffd700]/20 rounded-2xl p-4.5">
                      <h5 className="text-xs font-black text-[#ffd700] uppercase tracking-widest mb-3 flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-[#ffd700]" /> Coaching Tips for Improvement
                      </h5>
                      <ul className="space-y-2 text-xs text-white/85 font-semibold font-sans">
                        {evaluationResult.tips.map((tip, idx) => (
                          <li key={idx} className="flex items-start gap-2.5">
                            <span className="text-[#ffd700] font-bold">•</span>
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Global Tip Footer inside the Topic Detail page */}
        <div className="flex items-center justify-center gap-2 text-xs text-white/40 pt-8 border-t border-white/10 mt-8">
          <Sparkles className="w-4 h-4 text-[#ffd700] animate-pulse" />
          <span>Tip: Click on any word or idiom to add it directly to your answer box.</span>
        </div>
      </div>
    </motion.div>
  );
}
