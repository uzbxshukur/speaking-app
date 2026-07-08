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
  Bookmark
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

type TabType = "vocab" | "idioms" | "upgrades" | "practice";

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
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, start);
        
        gain.gain.setValueAtTime(0, start);
        gain.gain.linearRampToValueAtTime(0.25, start + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.01, start + duration);
        
        osc.start(start);
        osc.stop(start + duration);
      };
      
      playTone(587.33, now, 0.4); // D5
      playTone(880, now + 0.15, 0.5); // A5
    } catch (e) {
      console.warn("AudioContext playback ignored/blocked:", e);
    }
  };

  // Timer tick effect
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
    if (timeLeft > 30) return "#10b981"; // Green
    if (timeLeft > 10) return "#f59e0b"; // Yellow
    return "#ef4444"; // Red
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

    // Attempt to pick a high-quality natural voice if available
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
      // Save stats
      const bandNum = parseFloat(data.estimatedBand);
      if (!isNaN(bandNum)) {
        onAddEvaluation(bandNum);
      }

      // Scroll to result after delay to allow rendering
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
      setSampleError(err.message || "Unable to fetch sample answer. Check your connection or API key.");
    } finally {
      setIsGeneratingSample(false);
    }
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 2000);
  };

  // Helper colors
  const colorMap: Record<string, string> = {
    emerald: "from-emerald-500 to-teal-600 bg-emerald-50 text-emerald-700 hover:bg-emerald-100/50 border-emerald-100",
    blue: "from-blue-500 to-indigo-600 bg-blue-50 text-blue-700 hover:bg-blue-100/50 border-blue-100",
    indigo: "from-indigo-500 to-violet-600 bg-indigo-50 text-indigo-700 hover:bg-indigo-100/50 border-indigo-100",
    violet: "from-violet-500 to-purple-600 bg-violet-50 text-violet-700 hover:bg-violet-100/50 border-violet-100",
    purple: "from-purple-500 to-pink-600 bg-purple-50 text-purple-700 hover:bg-purple-100/50 border-purple-100",
    rose: "from-rose-500 to-red-600 bg-rose-50 text-rose-700 hover:bg-rose-100/50 border-rose-100",
    amber: "from-amber-500 to-orange-600 bg-amber-50 text-amber-700 hover:bg-amber-100/50 border-amber-100",
    sky: "from-sky-500 to-blue-600 bg-sky-50 text-sky-700 hover:bg-sky-100/50 border-sky-100",
    pink: "from-pink-500 to-rose-600 bg-pink-50 text-pink-700 hover:bg-pink-100/50 border-pink-100",
    cyan: "from-cyan-500 to-teal-600 bg-cyan-50 text-cyan-700 hover:bg-cyan-100/50 border-cyan-100",
    teal: "from-teal-500 to-emerald-600 bg-teal-50 text-teal-700 hover:bg-teal-100/50 border-teal-100",
    orange: "from-orange-500 to-amber-600 bg-orange-50 text-orange-700 hover:bg-orange-100/50 border-orange-100",
    red: "from-red-500 to-rose-600 bg-red-50 text-red-700 hover:bg-red-100/50 border-red-100"
  };

  const schemeColor = colorMap[topic.color] || colorMap.blue;
  const gradientColor = schemeColor.split(" ")[0] + " " + schemeColor.split(" ")[1];

  return (
    <motion.div
      layoutId={`topic-card-container-${topic.id}`}
      className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-150 dark:border-gray-800 shadow-xl overflow-hidden transition-all duration-300"
    >
      {/* Workspace Header */}
      <div className={`p-6 sm:p-8 border-b border-gray-100 dark:border-gray-800 bg-gradient-to-r ${gradientColor} text-white`}>
        <button
          id="back-button"
          onClick={onBack}
          className="flex items-center gap-2 text-white/80 hover:text-white mb-6 text-sm font-semibold bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-xl transition-colors cursor-pointer w-fit"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Dashboard
        </button>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/15 rounded-2xl border border-white/20">
              <TopicIcon name={topic.icon} className="w-8 h-8 text-white" />
            </div>
            <div>
              <span className="text-xs uppercase tracking-widest font-bold text-white/70">Master Study Unit</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-0.5">{topic.title}</h2>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {topic.questionTypes.slice(0, 4).map((type, idx) => (
              <span key={idx} className="bg-white/15 border border-white/10 text-white text-xs px-3 py-1 rounded-full font-medium">
                {type}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs Switcher */}
      <div className="flex border-b border-gray-150 dark:border-gray-800 px-4 sm:px-8 bg-gray-50/50 dark:bg-gray-850/50 scrollbar-none overflow-x-auto gap-2 transition-colors">
        {(["vocab", "idioms", "upgrades", "practice"] as TabType[]).map((tab) => {
          const isActive = activeTab === tab;
          const labels: Record<TabType, string> = {
            vocab: "Vocabulary Booster",
            idioms: "Universal Idioms",
            upgrades: "Band 9 Replacements",
            practice: "AI Practice Hub"
          };
          const icons: Record<TabType, React.ReactNode> = {
            vocab: <BookOpen className="w-4 h-4" />,
            idioms: <Volume2 className="w-4 h-4" />,
            upgrades: <Sparkles className="w-4 h-4" />,
            practice: <Brain className="w-4 h-4" />
          };

          return (
            <button
              key={tab}
              id={`tab-btn-${tab}`}
              onClick={() => setActiveTab(tab)}
              className={`flex items-center gap-2 py-4 px-4 border-b-2 font-bold text-sm transition-all whitespace-nowrap cursor-pointer ${
                isActive
                  ? "border-amber-500 text-amber-700"
                  : "border-transparent text-gray-500 hover:text-gray-800 hover:border-gray-200"
              }`}
            >
              {icons[tab]}
              {labels[tab]}
            </button>
          );
        })}
      </div>

      {/* Workspace Body */}
      <div className="p-6 sm:p-8">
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
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-l-4 border-amber-500 pl-4">
                <h3 className="text-lg font-bold text-gray-900">Essential Topic Vocabulary</h3>
                <p className="text-xs text-gray-400">Mark terms as learned to save them in your master stats.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {topic.vocabulary.map((vocab, index) => {
                  const key = getLearnedKey("vocab", vocab.word);
                  const isLearned = learnedVocabIds.includes(key);

                  return (
                    <div
                      key={index}
                      id={`vocab-item-${index}`}
                      className={`relative group border rounded-2xl p-5 transition-all duration-300 flex flex-col justify-between ${
                        isLearned
                          ? "border-emerald-150 bg-emerald-50/20 shadow-sm"
                          : "border-gray-150 hover:border-amber-200 hover:shadow-md bg-white"
                      }`}
                    >
                      <div>
                        {/* Word Heading */}
                        <div className="flex justify-between items-start gap-4 mb-3">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h4 className="text-lg font-bold text-gray-800 tracking-tight">{vocab.word}</h4>
                            <span className="text-[10px] uppercase font-bold text-gray-400 bg-gray-50 px-2 py-0.5 border border-gray-100 rounded">
                              {vocab.pos}
                            </span>
                            <button
                              id={`btn-pronounce-vocab-${index}`}
                              onClick={() => speakText(vocab.word)}
                              className={`p-1.5 rounded-full hover:bg-amber-50 text-amber-600 hover:text-amber-700 transition-colors cursor-pointer flex items-center justify-center ${
                                playingText === vocab.word ? "animate-pulse ring-2 ring-amber-300 bg-amber-50" : ""
                              }`}
                              title="Listen to Pronunciation"
                            >
                              <Volume2 className={`w-3.5 h-3.5 ${playingText === vocab.word ? "text-amber-700" : ""}`} />
                            </button>
                          </div>

                          <button
                            id={`btn-learn-vocab-${index}`}
                            onClick={() => toggleLearnedVocab(key)}
                            className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                              isLearned
                                ? "bg-emerald-100/80 border-emerald-200 text-emerald-700"
                                : "bg-gray-50 border-gray-100 text-gray-400 hover:bg-amber-50 hover:text-amber-700 hover:border-amber-200"
                            }`}
                            title={isLearned ? "Unmark learned" : "Mark as learned"}
                          >
                            {isLearned ? <Check className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                          </button>
                        </div>

                        {/* Definition */}
                        <p className="text-sm text-gray-600 mb-4 font-normal leading-relaxed">
                          <span className="font-semibold text-gray-700">Definition:</span> {vocab.definition}
                        </p>
                      </div>

                      {/* Speaking Example Box */}
                      <div className="bg-gray-50/80 border border-gray-100 rounded-xl p-3.5">
                        <div className="flex items-center gap-2 mb-1.5">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-100">
                            IELTS Spoken Example
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 italic font-medium leading-relaxed font-sans">
                          &ldquo;{vocab.example}&rdquo;
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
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
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-l-4 border-amber-500 pl-4">
                <h3 className="text-lg font-bold text-gray-900">Universal Idioms & Expressions</h3>
                <p className="text-xs text-gray-400">Incredibly natural idioms that will instantly boost your speaking score.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {topic.idioms.map((idiom, index) => {
                  const key = getLearnedKey("idiom", idiom.phrase);
                  const isLearned = learnedVocabIds.includes(key);

                  return (
                    <div
                      key={index}
                      id={`idiom-item-${index}`}
                      className={`relative group border rounded-2xl p-5 transition-all duration-300 flex flex-col justify-between ${
                        isLearned
                          ? "border-emerald-150 bg-emerald-50/20 shadow-sm"
                          : "border-gray-150 hover:border-amber-200 hover:shadow-md bg-white"
                      }`}
                    >
                      <div>
                        {/* Phrase Heading */}
                        <div className="flex justify-between items-start gap-4 mb-3">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h4 className="text-lg font-bold text-amber-700 tracking-tight">
                              &ldquo;{idiom.phrase}&rdquo;
                            </h4>
                            <button
                              id={`btn-pronounce-idiom-${index}`}
                              onClick={() => speakText(idiom.phrase)}
                              className={`p-1.5 rounded-full hover:bg-amber-50 text-amber-600 hover:text-amber-700 transition-colors cursor-pointer flex items-center justify-center ${
                                playingText === idiom.phrase ? "animate-pulse ring-2 ring-amber-300 bg-amber-50" : ""
                              }`}
                              title="Listen to Pronunciation"
                            >
                              <Volume2 className={`w-3.5 h-3.5 ${playingText === idiom.phrase ? "text-amber-700" : ""}`} />
                            </button>
                          </div>

                          <button
                            id={`btn-learn-idiom-${index}`}
                            onClick={() => toggleLearnedVocab(key)}
                            className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                              isLearned
                                ? "bg-emerald-100/80 border-emerald-200 text-emerald-700"
                                : "bg-gray-50 border-gray-100 text-gray-400 hover:bg-amber-50 hover:text-amber-700 hover:border-amber-200"
                            }`}
                            title={isLearned ? "Unmark learned" : "Mark as learned"}
                          >
                            {isLearned ? <Check className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                          </button>
                        </div>

                        {/* Meaning */}
                        <p className="text-sm text-gray-600 mb-4 leading-relaxed font-normal">
                          <span className="font-semibold text-gray-700">Natural Meaning:</span> {idiom.meaning}
                        </p>
                      </div>

                      {/* Example Box */}
                      <div className="bg-gray-50/80 border border-gray-100 rounded-xl p-3.5">
                        <div className="flex items-center gap-2 mb-1.5">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-100">
                            How to speak it
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 italic font-medium leading-relaxed">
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
              <div className="border-l-4 border-amber-500 pl-4">
                <h3 className="text-lg font-bold text-gray-900">Vocabulary Upgrades (Band 5 vs. Band 9)</h3>
                <p className="text-sm text-gray-400 mt-0.5">Swap common words for high-scoring, precise phrases in context.</p>
              </div>

              <div className="space-y-4">
                {topic.upgrades.map((upgrade, index) => (
                  <div
                    key={index}
                    id={`upgrade-item-${index}`}
                    className="grid grid-cols-1 md:grid-cols-3 border border-gray-150 rounded-2xl overflow-hidden shadow-sm"
                  >
                    {/* Context Cell */}
                    <div className="bg-gray-50 p-4 border-b md:border-b-0 md:border-r border-gray-150 flex items-center gap-2">
                      <HelpCircle className="w-4 h-4 text-amber-500 flex-shrink-0" />
                      <div>
                        <div className="text-[10px] uppercase font-bold text-gray-400">Speaking Context</div>
                        <p className="text-xs font-semibold text-gray-700 leading-tight">{upgrade.context}</p>
                      </div>
                    </div>

                    {/* Band 5/6 Original Cell */}
                    <div className="p-4 flex flex-col justify-center border-b md:border-b-0 md:border-r border-gray-150 bg-white">
                      <span className="text-[10px] font-bold text-red-500 bg-red-50 border border-red-100 px-2 py-0.5 rounded-full w-fit mb-1.5">
                        Basic Phrasing (Band 5-6)
                      </span>
                      <p className="text-sm font-medium text-gray-500 italic">
                        &ldquo;...and it was <span className="text-red-500 line-through font-semibold">{upgrade.original}</span>.&rdquo;
                      </p>
                    </div>

                    {/* Band 9 Upgraded Cell */}
                    <div className="p-4 flex flex-col justify-center bg-amber-50/15">
                      <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-full w-fit mb-1.5">
                        Elite Upgrade (Band 8-9)
                      </span>
                      <p className="text-sm font-bold text-gray-800 italic">
                        &ldquo;...and it was <span className="text-emerald-600 font-extrabold">{upgrade.replacement}</span>.&rdquo;
                      </p>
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
              <div className="border-l-4 border-amber-500 pl-4">
                <h3 className="text-lg font-bold text-gray-900">Interactive AI Speaking Assistant</h3>
                <p className="text-sm text-gray-400 mt-0.5">Select a real IELTS question, get Band 9 models, or record and evaluate your own voice!</p>
              </div>

              {/* Question Selection Grid */}
              <div className="bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-5 rounded-2xl">
                {/* Question List */}
                <div className="space-y-2">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Select Practice Question</span>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {topic.questions.map((question, index) => {
                      const isSelected = selectedQuestion === question;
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
                          className={`w-full text-left p-3.5 rounded-xl border text-sm transition-all duration-200 flex justify-between items-center cursor-pointer ${
                            isSelected
                              ? "bg-white dark:bg-gray-850 border-amber-400 dark:border-amber-500 shadow-sm font-semibold text-amber-800 dark:text-amber-400"
                              : "bg-white/40 dark:bg-gray-850/40 border-gray-150 dark:border-gray-800 hover:bg-white dark:hover:bg-gray-800 hover:border-amber-200 dark:hover:border-amber-700 text-gray-700 dark:text-gray-300"
                          }`}
                        >
                          <span className="flex items-start gap-2 pr-4">
                            <span className="text-[11px] font-bold uppercase text-gray-400 pt-0.5">Q{index + 1}:</span>
                            <span>{question}</span>
                          </span>
                          <ChevronRight className={`w-4 h-4 flex-shrink-0 transition-transform ${isSelected ? "text-amber-500 translate-x-0.5" : "text-gray-300"}`} />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Main Workspace split */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                {/* LEFT COLUMN: Input and Controls */}
                <div className="space-y-4">
                  {/* Dedicated Space for Active Selected Question */}
                  <div className="bg-gradient-to-br from-amber-500/5 via-amber-600/5 to-transparent dark:from-amber-500/10 dark:via-transparent border border-amber-500/10 dark:border-amber-500/25 p-5 rounded-2xl shadow-sm space-y-3 transition-colors">
                    <div className="flex items-center justify-between gap-3 flex-wrap">
                      <div className="flex items-center gap-2">
                        <span className="flex h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
                        <span className="text-xs font-extrabold uppercase tracking-widest text-amber-700 dark:text-amber-400">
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
                          className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-white dark:bg-amber-600 dark:hover:bg-amber-700 rounded-xl text-xs font-bold shadow-sm transition-all hover:scale-102 cursor-pointer disabled:opacity-50 disabled:pointer-events-none"
                          title="Cycle to the next question"
                        >
                          <span>Next Question ➡️</span>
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
                          className="flex items-center gap-1.5 px-3 py-1.5 bg-white dark:bg-gray-900 hover:bg-amber-50 dark:hover:bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800/80 rounded-xl text-xs font-bold shadow-sm transition-all hover:scale-102 cursor-pointer disabled:opacity-50 disabled:pointer-events-none"
                          title="Randomly select a question from this topic"
                        >
                          <span>❓ Random Question</span>
                        </button>
                      </div>
                    </div>

                    {topic.questions.length > 0 ? (
                      <div className="space-y-3">
                        <div className="text-base font-bold text-gray-800 dark:text-gray-100 leading-relaxed font-sans pl-1">
                          &ldquo;{selectedQuestion || topic.questions[0]}&rdquo;
                        </div>
                        
                        <div className="pt-1 flex items-center justify-between text-[11.5px] text-gray-400 dark:text-gray-500 font-medium">
                          <span>Question {topic.questions.indexOf(selectedQuestion) + 1} of {topic.questions.length}</span>
                          
                          <button
                            id="next-question-btn-inline"
                            onClick={() => {
                              const currentIndex = topic.questions.indexOf(selectedQuestion);
                              const nextIndex = (currentIndex + 1) % topic.questions.length;
                              setSelectedQuestion(topic.questions[nextIndex]);
                              setUserAnswer("");
                              setEvaluationResult(null);
                              setSampleAnswer(null);
                            }}
                            className="flex items-center gap-1 px-3 py-1 bg-amber-500 hover:bg-amber-600 text-white dark:bg-amber-600 dark:hover:bg-amber-700 rounded-lg text-xs font-bold shadow-sm transition-all hover:scale-102 cursor-pointer"
                          >
                            <span>Next Question ➡️</span>
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="text-sm font-semibold text-red-500 dark:text-red-400 pl-1 italic">
                        No questions available for this topic yet.
                      </div>
                    )}
                  </div>

                  {/* IELTS Countdown Practice Timer Card (Dark Navy & Gold Accent) */}
                  <div className="bg-[#0b1329] border border-[#ffd700]/30 rounded-2xl p-5 shadow-xl text-center relative overflow-hidden transition-all duration-300">
                    {/* Glowing Accent background line */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-1 bg-[#ffd700] shadow-[0_0_12px_2px_#ffd700]" />
                    
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-3">
                      <div className="flex items-center gap-2 text-[#ffd700]">
                        <Clock className="w-4 h-4 text-[#ffd700]" />
                        <span className="text-xs font-black uppercase tracking-widest">IELTS Countdown Practice Timer</span>
                      </div>
                      
                      {/* +/- adjustment buttons */}
                      <div className="flex items-center gap-2 bg-slate-900/50 px-2 py-1 rounded-xl border border-gray-800">
                        <button
                          onClick={decrementTimer}
                          disabled={isTimerRunning || timerDuration <= 60}
                          className="w-6 h-6 rounded-full border border-[#ffd700]/30 flex items-center justify-center font-extrabold text-[#ffd700] hover:bg-[#ffd700]/10 disabled:opacity-20 disabled:pointer-events-none transition-all cursor-pointer text-xs"
                          title="Decrease duration by 1 min"
                        >
                          -
                        </button>
                        <span className="text-xs font-bold text-gray-300 min-w-[65px]">
                          {timerDuration / 60} min
                        </span>
                        <button
                          onClick={incrementTimer}
                          disabled={isTimerRunning || timerDuration >= 300}
                          className="w-6 h-6 rounded-full border border-[#ffd700]/30 flex items-center justify-center font-extrabold text-[#ffd700] hover:bg-[#ffd700]/10 disabled:opacity-20 disabled:pointer-events-none transition-all cursor-pointer text-xs"
                          title="Increase duration by 1 min"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6 py-1">
                      {/* Circular displays */}
                      <div className="relative flex items-center justify-center w-28 h-28">
                        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
                          {/* Track */}
                          <circle
                            cx="60"
                            cy="60"
                            r="52"
                            className="stroke-gray-800"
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
                            strokeWidth="5"
                            strokeLinecap="round"
                            fill="transparent"
                          />
                        </svg>
                        
                        {/* Circular inner pulse indicator when running */}
                        {isTimerRunning && (
                          <div 
                            className="absolute inset-2 rounded-full border border-dashed animate-spin pointer-events-none opacity-25"
                            style={{ borderColor: getTimerColor(), animationDuration: "12s" }}
                          />
                        )}

                        <div className={`absolute inset-0 flex flex-col items-center justify-center select-none ${isTimerRunning ? "animate-pulse" : ""}`}>
                          <span 
                            className="text-2xl font-mono font-black tracking-tight"
                            style={{ color: getTimerColor() }}
                          >
                            {formatTime(timeLeft)}
                          </span>
                          <span className="text-[8px] font-extrabold text-gray-400 uppercase tracking-widest mt-0.5">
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
                            className="w-full px-4 py-2.5 rounded-xl bg-[#ffd700] text-[#0b1329] font-extrabold text-xs flex items-center justify-center gap-1.5 hover:bg-[#ffd700]/90 transition-all cursor-pointer disabled:opacity-45 disabled:pointer-events-none shadow-md shadow-[#ffd700]/10"
                          >
                            <Play className="w-3.5 h-3.5 fill-current" /> Start Practice
                          </button>
                        ) : (
                          <button
                            onClick={() => setIsTimerRunning(false)}
                            className="w-full px-4 py-2.5 rounded-xl border border-[#ffd700] text-[#ffd700] hover:bg-[#ffd700]/10 font-bold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                          >
                            <span className="inline-block w-2.5 h-2.5 bg-[#ffd700] rounded-sm" /> Pause Timer
                          </button>
                        )}
                        
                        <button
                          onClick={() => {
                            setIsTimerRunning(false);
                            setTimeLeft(timerDuration);
                            setShowTimeUpBanner(false);
                          }}
                          className="w-full px-4 py-2 rounded-xl border border-gray-700 text-gray-400 hover:text-[#ffd700] hover:border-[#ffd700]/40 font-bold text-xs transition-colors cursor-pointer"
                        >
                          Reset Timer
                        </button>
                      </div>
                    </div>

                    {/* Banner popup inside card */}
                    {showTimeUpBanner && (
                      <div className="mt-3 p-3 bg-red-500/10 border border-red-500/20 text-red-200 rounded-xl text-xs font-semibold flex items-center justify-between gap-3 animate-fade-in text-left">
                        <div className="flex items-center gap-2">
                          <span className="text-sm">⏳</span>
                          <span>Time's up! Great job finishing your speaking interval. Try analyzing your spoken answer now!</span>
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

                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-1">
                      <MessageSquareText className="w-4 h-4 text-amber-500" /> Your Spoken Response
                    </span>

                    {/* Word counts */}
                    <span className="text-xs font-semibold text-gray-400">
                      {userAnswer.trim() ? userAnswer.trim().split(/\s+/).length : 0} Words
                    </span>
                  </div>

                  {/* Textarea container */}
                  <div className="relative border border-gray-150 rounded-2xl bg-white overflow-hidden shadow-sm group hover:border-amber-200 focus-within:border-amber-400 focus-within:ring-2 focus-within:ring-amber-500/15 transition-all">
                    <textarea
                      id="user-answer-input"
                      rows={6}
                      value={userAnswer}
                      onChange={(e) => setUserAnswer(e.target.value)}
                      placeholder={
                        isRecording
                          ? "Listening to you speak... speak clearly into your mic..."
                          : "Type your answer here, or click the mic button below to dictate your spoken answer directly! Try to weave in the topic vocabulary."
                      }
                      className="w-full border-0 p-4 pb-12 focus:ring-0 text-sm text-gray-800 placeholder-gray-400 resize-none font-normal leading-relaxed outline-none"
                    />

                    {/* Recording pulse overlay */}
                    {isRecording && (
                      <div className="absolute top-2 right-2 flex items-center gap-1 bg-red-500 text-white text-[9.5px] font-bold px-2.5 py-0.5 rounded-full uppercase animate-pulse border border-red-400 shadow shadow-red-200">
                        <span className="w-1.5 h-1.5 bg-white rounded-full animate-ping" />
                        Recording Flow
                      </div>
                    )}

                    {/* Action controls inside textarea footer */}
                    <div className="absolute bottom-0 inset-x-0 bg-gray-50/90 border-t border-gray-150 px-4 py-2.5 flex justify-between items-center">
                      {/* Speech recognition trigger */}
                      <button
                        id="mic-record-button"
                        onClick={handleToggleRecord}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                          isRecording
                            ? "bg-red-500 hover:bg-red-600 text-white shadow shadow-red-200 scale-105"
                            : "bg-gray-100 hover:bg-amber-100 text-gray-700 hover:text-amber-800 border border-gray-200 hover:border-amber-200"
                        }`}
                        title={speechSupported ? "Dictate your speech" : "Speech recognition not supported in this browser"}
                      >
                        {isRecording ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                        {isRecording ? "Stop Dictation" : "Dictate (Speech to Text)"}
                      </button>

                      <button
                        id="clear-input-button"
                        onClick={() => setUserAnswer("")}
                        className="text-[11px] font-bold text-gray-400 hover:text-red-500 transition-colors"
                      >
                        Clear text
                      </button>
                    </div>
                  </div>

                  {/* Actions buttons */}
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      id="ai-evaluate-button"
                      onClick={evaluateAnswer}
                      disabled={isEvaluating || !userAnswer.trim()}
                      className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm shadow-md shadow-amber-500/10 active:scale-95 transition-all disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
                    >
                      {isEvaluating ? (
                        <>
                          <RotateCw className="w-4 h-4 animate-spin" />
                          AI Coach Evaluating...
                        </>
                      ) : (
                        <>
                          <Brain className="w-4 h-4" />
                          Analyze response with AI Coach
                        </>
                      )}
                    </button>

                    <button
                      id="generate-model-button"
                      onClick={generateModelAnswer}
                      disabled={isGeneratingSample}
                      className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-white hover:bg-gray-50 border border-gray-150 hover:border-amber-300 text-gray-700 hover:text-amber-700 font-bold text-sm active:scale-95 transition-all disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
                    >
                      {isGeneratingSample ? (
                        <>
                          <RotateCw className="w-4 h-4 animate-spin" />
                          Fetching Model Answer...
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4 text-amber-500" />
                          Get Band 9 Model Answer
                        </>
                      )}
                    </button>
                  </div>

                  {/* Error notifications */}
                  {evalError && (
                    <div className="p-4 bg-red-50 border border-red-100 rounded-2xl flex items-start gap-2 text-red-700">
                      <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <div className="text-xs font-medium leading-relaxed">
                        <p className="font-bold">Analysis Failed</p>
                        <p>{evalError}</p>
                      </div>
                    </div>
                  )}

                  {sampleError && (
                    <div className="p-4 bg-red-50 border border-red-100 rounded-2xl flex items-start gap-2 text-red-700">
                      <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <div className="text-xs font-medium leading-relaxed">
                        <p className="font-bold">Model Answer Unavailable</p>
                        <p>{sampleError}</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* RIGHT COLUMN: Static Reference List of Vocabs */}
                <div className="bg-gray-50/50 border border-gray-100 p-5 rounded-2xl space-y-4">
                  <div className="flex justify-between items-center border-b border-gray-150 pb-2">
                    <span className="text-xs font-extrabold text-gray-500 uppercase tracking-wider flex items-center gap-1">
                      <BookMarked className="w-4 h-4 text-amber-500" /> Suggested Vocabulary Checklist
                    </span>
                  </div>

                  <div className="space-y-2 max-h-[280px] overflow-y-auto scrollbar-thin">
                    {/* Words */}
                    <div>
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">High-scoring Words</span>
                      <div className="flex flex-wrap gap-1.5">
                        {topic.vocabulary.map((vocab, idx) => (
                          <div
                            key={idx}
                            onClick={() => {
                              // Insert word to text input
                              setUserAnswer((prev) => (prev ? prev + " " + vocab.word : vocab.word));
                            }}
                            className="text-xs bg-white hover:bg-amber-50 border border-gray-150 hover:border-amber-200 cursor-pointer text-gray-700 hover:text-amber-800 font-medium rounded-lg px-2.5 py-1.5 transition-all flex items-center gap-1.5 group/badge"
                          >
                            <span>{vocab.word}</span>
                            <span className="text-[9px] text-gray-400 font-semibold">{vocab.pos}</span>
                            <button
                              id={`btn-pronounce-checklist-vocab-${idx}`}
                              onClick={(e) => {
                                e.stopPropagation();
                                speakText(vocab.word);
                              }}
                              className={`p-0.5 rounded hover:bg-amber-100 text-amber-600 transition-colors cursor-pointer flex items-center justify-center ${
                                playingText === vocab.word ? "bg-amber-100 ring-1 ring-amber-300" : ""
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
                    <div className="pt-2">
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Suggested Idioms</span>
                      <div className="flex flex-wrap gap-1.5">
                        {topic.idioms.map((idiom, idx) => (
                          <div
                            key={idx}
                            onClick={() => {
                              // Insert idiom
                              setUserAnswer((prev) => (prev ? prev + " " + idiom.phrase : idiom.phrase));
                            }}
                            className="text-xs bg-white hover:bg-amber-50 border border-gray-150 hover:border-amber-200 cursor-pointer text-amber-700 hover:text-amber-800 font-bold rounded-lg px-2.5 py-1.5 transition-all flex items-center gap-1.5 group/badge"
                          >
                            <span>&ldquo;{idiom.phrase}&rdquo;</span>
                            <button
                              id={`btn-pronounce-checklist-idiom-${idx}`}
                              onClick={(e) => {
                                e.stopPropagation();
                                speakText(idiom.phrase);
                              }}
                              className={`p-0.5 rounded hover:bg-amber-100 text-amber-600 transition-colors cursor-pointer flex items-center justify-center ${
                                playingText === idiom.phrase ? "bg-amber-100 ring-1 ring-amber-300" : ""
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
                  <p className="text-[10px] text-gray-400 italic">Tip: Click on any word or idiom to append it directly to your answer box.</p>
                </div>
              </div>

              {/* SECTION: Model Answer Displays */}
              {sampleAnswer && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-amber-50/20 border border-amber-200/60 p-6 rounded-2xl mt-4 space-y-4"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 bg-amber-500 rounded-lg text-white">
                        <Sparkles className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-600 block">Expert Model Answer</span>
                        <h4 className="text-sm font-bold text-gray-800 leading-none">Perfect Band 9 Response</h4>
                      </div>
                    </div>

                    <button
                      id="copy-model-answer"
                      onClick={() => copyToClipboard(sampleAnswer.sampleAnswer, "model")}
                      className="text-xs text-amber-600 hover:text-amber-700 flex items-center gap-1 font-bold bg-white border border-amber-200 px-2.5 py-1 rounded-lg hover:shadow-sm"
                    >
                      {copiedText === "model" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      {copiedText === "model" ? "Copied" : "Copy text"}
                    </button>
                  </div>

                  <div className="bg-white border border-amber-100 p-4 rounded-xl shadow-sm">
                    <p className="text-sm text-gray-800 italic leading-relaxed font-medium">&ldquo;{sampleAnswer.sampleAnswer}&rdquo;</p>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                    <h5 className="text-xs font-extrabold text-gray-700 uppercase tracking-wider mb-1 flex items-center gap-1">
                      <Brain className="w-3.5 h-3.5 text-purple-500" /> IELTS Coach Explanation
                    </h5>
                    <p className="text-xs text-gray-500 leading-relaxed font-normal">{sampleAnswer.explanation}</p>
                  </div>
                </motion.div>
              )}

              {/* SECTION: Evaluation Results Display */}
              {evaluationResult && (
                <div ref={resultRef} className="space-y-6 pt-6 border-t border-gray-150">
                  <div className="bg-emerald-50/10 border border-emerald-100 p-6 rounded-3xl shadow-sm space-y-6">
                    {/* Header Score summary */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-150 pb-5">
                      <div className="flex items-center gap-3">
                        <div className="p-3 bg-emerald-500 rounded-2xl text-white shadow shadow-emerald-200">
                          <Award className="w-6 h-6" />
                        </div>
                        <div>
                          <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-600 block">IELTS Assessment Report</span>
                          <h4 className="text-lg font-bold text-gray-800">Your Speaking Evaluation</h4>
                        </div>
                      </div>

                      {/* Band Score Gauge */}
                      <div className="flex items-center gap-2.5 bg-white border border-gray-150 p-2.5 rounded-2xl pr-4 shadow-sm w-fit">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-600 text-white flex items-center justify-center text-xl font-black shadow">
                          {evaluationResult.estimatedBand}
                        </div>
                        <div>
                          <div className="text-[10px] font-bold text-gray-400 uppercase leading-none">Estimated Grade</div>
                          <div className="text-xs font-bold text-gray-700 mt-1">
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
                      <div className="p-3 bg-emerald-50 border border-emerald-100 text-emerald-800 rounded-xl flex items-center gap-2 text-xs font-bold">
                        <CheckCircle className="w-4 h-4 text-emerald-600" />
                        Successfully used core terms:{" "}
                        {evaluationResult.usedVocab.map((v, i) => (
                          <span key={i} className="bg-emerald-100 border border-emerald-200 text-emerald-800 px-2 py-0.5 rounded text-[10.5px]">
                            {v}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Criteria breakdowns */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {/* Fluency */}
                      <div className="bg-white border border-gray-100 p-4 rounded-2xl shadow-sm">
                        <h5 className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-blue-500" /> Fluency & Coherence
                        </h5>
                        <p className="text-xs text-gray-500 leading-relaxed font-normal">{evaluationResult.fluencyFeedback}</p>
                      </div>

                      {/* Lexical Resource */}
                      <div className="bg-white border border-gray-100 p-4 rounded-2xl shadow-sm">
                        <h5 className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-amber-500" /> Lexical Resource (Vocab)
                        </h5>
                        <p className="text-xs text-gray-500 leading-relaxed font-normal">{evaluationResult.lexicalFeedback}</p>
                      </div>

                      {/* Grammar */}
                      <div className="bg-white border border-gray-100 p-4 rounded-2xl shadow-sm">
                        <h5 className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-purple-500" /> Grammar Range & Accuracy
                        </h5>
                        <p className="text-xs text-gray-500 leading-relaxed font-normal">{evaluationResult.grammarFeedback}</p>
                      </div>
                    </div>

                    {/* Compare original vs Band 9 rewritten response */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white border border-gray-150 rounded-2xl p-5 shadow-sm">
                      <div>
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400 block mb-2">Your Original Answer</span>
                        <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-100 text-xs text-gray-600 font-medium italic min-h-[100px] leading-relaxed">
                          &ldquo;{userAnswer}&rdquo;
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-600 block">Band 9 Version of Your Answer</span>
                          <button
                            onClick={() => copyToClipboard(evaluationResult.band9Version, "band9")}
                            className="text-[10px] text-emerald-600 hover:text-emerald-700 font-bold flex items-center gap-1"
                          >
                            {copiedText === "band9" ? "Copied" : "Copy version"}
                          </button>
                        </div>
                        <div className="bg-emerald-50/10 p-3.5 rounded-xl border border-emerald-100 text-xs text-gray-800 font-bold italic min-h-[100px] leading-relaxed">
                          &ldquo;{evaluationResult.band9Version}&rdquo;
                        </div>
                      </div>
                    </div>

                    {/* Top action tips */}
                    <div className="bg-amber-50/10 border border-amber-100 rounded-2xl p-4">
                      <h5 className="text-xs font-bold text-amber-800 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-amber-600" /> Master Coaching Tips for Improvement
                      </h5>
                      <ul className="space-y-1.5 text-xs text-gray-600 font-medium font-sans">
                        {evaluationResult.tips.map((tip, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-amber-500 mt-0.5">•</span>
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
      </div>
    </motion.div>
  );
}
