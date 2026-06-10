import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  BookOpen,
  Gamepad2,
  Award,
  Volume2,
  VolumeX,
  Search,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  RotateCcw,
  HelpCircle,
  Layers,
  Star,
  Flame,
  Trophy,
  Menu,
  X,
  ChevronRight,
  Sparkles,
  BookMarked
} from "lucide-react";
import {
  theorySections,
  matchingPairsData,
  sentenceQuestions,
  classificationItems,
  transformerQuestions,
  reflexiveQuestions,
  flashcardData,
  TheorySection,
  MatchingPair,
  SentenceGameQuestion,
  ClassificationItem,
  TransformerQuestion,
  ReflexivePlacementQuestion,
  FlashcardItem
} from "./pronounsData";

// Native Web Audio Synthesizer for beautiful retro game sounds
const playSound = (type: "success" | "error" | "click" | "levelUp") => {
  try {
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === "success") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.12); // A5
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
      osc.start();
      osc.stop(ctx.currentTime + 0.25);
    } else if (type === "error") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(180, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(110, ctx.currentTime + 0.2);
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);
      osc.start();
      osc.stop(ctx.currentTime + 0.22);
    } else if (type === "levelUp") {
      // Arpeggio
      const notes = [261.63, 329.63, 392.00, 523.25]; // C4, E4, G4, C5
      notes.forEach((freq, i) => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.connect(g);
        g.connect(ctx.destination);
        o.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.08);
        g.gain.setValueAtTime(0.05, ctx.currentTime + i * 0.08);
        g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.08 + 0.25);
        o.start(ctx.currentTime + i * 0.08);
        o.stop(ctx.currentTime + i * 0.08 + 0.25);
      });
    } else {
      // Light click
      osc.type = "sine";
      osc.frequency.setValueAtTime(700, ctx.currentTime);
      gain.gain.setValueAtTime(0.03, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.06);
      osc.start();
      osc.stop(ctx.currentTime + 0.06);
    }
  } catch (e) {
    // Audio unsupported or blocked by browser autoplays
  }
};

export default function App() {
  // Navigation tabs
  const [activeTab, setActiveTab] = useState<"theory" | "games" | "progress">("theory");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTheoryId, setSelectedTheoryId] = useState<number>(1);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Stats stored in localStorage
  const [streak, setStreak] = useState<number>(() => {
    return Number(localStorage.getItem("sp_pronoun_streak") || "0");
  });
  const [completedLessons, setCompletedLessons] = useState<number[]>(() => {
    return JSON.parse(localStorage.getItem("sp_completed_lessons") || "[]");
  });
  const [gamesPlayedTotal, setGamesPlayedTotal] = useState<number>(() => {
    return Number(localStorage.getItem("sp_games_played") || "0");
  });
  const [score, setScore] = useState<number>(() => {
    return Number(localStorage.getItem("sp_game_score") || "0");
  });

  // Game selections
  const [selectedGame, setSelectedGame] = useState<number | null>(null);

  // States for Game 1: Matching
  const [matchingLeft, setMatchingLeft] = useState<string[]>([]);
  const [matchingRight, setMatchingRight] = useState<string[]>([]);
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [selectedRight, setSelectedRight] = useState<string | null>(null);
  const [matchedPairs, setMatchedPairs] = useState<string[]>([]); // holds matched leftover keys
  const [mismatchedCount, setMismatchedCount] = useState(0);

  // States for Game 2: Sentence quiz
  const [g2Index, setG2Index] = useState(0);
  const [g2SelectedOption, setG2SelectedOption] = useState<string | null>(null);
  const [g2IsAnswered, setG2IsAnswered] = useState(false);
  const [g2AnswerCorrect, setG2AnswerCorrect] = useState(false);

  // States for Game 3: Direct vs Indirect classification
  const [g3Index, setG3Index] = useState(0);
  const [g3SelectedCategory, setG3SelectedCategory] = useState<"Direct" | "Indirect" | null>(null);
  const [g3IsAnswered, setG3IsAnswered] = useState(false);
  const [g3Feedback, setG3Feedback] = useState("");

  // States for Game 4: Le to Se Magic Transformer
  const [g4Index, setG4Index] = useState(0);
  const [g4SelectedBlocks, setG4SelectedBlocks] = useState<string[]>([]);
  const [g4AvailableBlocks, setG4AvailableBlocks] = useState<string[]>([]);
  const [g4IsAnswered, setG4IsAnswered] = useState(false);
  const [g4IsCorrect, setG4IsCorrect] = useState(false);

  // States for Game 5: Reflexive Word Order
  const [g5Index, setG5Index] = useState(0);
  const [g5CheckedOptions, setG5CheckedOptions] = useState<string[]>([]);
  const [g5IsAnswered, setG5IsAnswered] = useState(false);
  const [g5IsCorrect, setG5IsCorrect] = useState(false);

  // States for Game 6: Memory Flashcards
  const [g6Index, setG6Index] = useState(0);
  const [g6Flipped, setG6Flipped] = useState(false);
  const [g6Mastery, setG6Mastery] = useState<Record<number, boolean>>({});

  // Achievements checking list
  const achievements = [
    {
      id: "explorer",
      title: "Դերանունների Հետախույզ",
      desc: "Կարդալ և ավարտել առնվազն 3 դաս տեսությունից",
      unlocked: completedLessons.length >= 3,
      icon: <BookMarked className="w-6 h-6 text-indigo-500" />
    },
    {
      id: "streak_3",
      title: "Կայծակնային Շարք",
      desc: "Հասնել 3 կամ ավելի միավորի շարքի (Streak)",
      unlocked: streak >= 3,
      icon: <Flame className="w-6 h-6 text-amber-500" />
    },
    {
      id: "game_expert",
      title: "Խաղերի Փորձագետ",
      desc: "Խաղալ առնվազն 2 տարբեր կրթական խաղեր",
      unlocked: gamesPlayedTotal >= 2,
      icon: <Gamepad2 className="w-6 h-6 text-emerald-500" />
    },
    {
      id: "score_500",
      title: "Լեզվաբան",
      desc: "Հավաքել ավելի քան 200 ընդհանուր միավոր",
      unlocked: score >= 200,
      icon: <Trophy className="w-6 h-6 text-yellow-500" />
    }
  ];

  // Save states to localstorage on changes
  useEffect(() => {
    localStorage.setItem("sp_pronoun_streak", streak.toString());
    localStorage.setItem("sp_completed_lessons", JSON.stringify(completedLessons));
    localStorage.setItem("sp_games_played", gamesPlayedTotal.toString());
    localStorage.setItem("sp_game_score", score.toString());
  }, [streak, completedLessons, gamesPlayedTotal, score]);

  // Audio helper overlay on clicks
  const triggerClickSound = () => {
    if (soundEnabled) playSound("click");
  };

  // Text-To-Speech Pronunciation helper for Spanish sentences
  const handlePronounce = (text: string) => {
    triggerClickSound();
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "es-ES";
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    } else {
      alert("TTS-ը ձեր բրաուզերում հասանելի չէ։");
    }
  };

  // Mark lesson read/unread toggle
  const toggleLessonComplete = (lessonId: number) => {
    triggerClickSound();
    setCompletedLessons(prev => {
      let next;
      if (prev.includes(lessonId)) {
        next = prev.filter(id => id !== lessonId);
      } else {
        next = [...prev, lessonId];
        if (soundEnabled) playSound("success");
      }
      return next;
    });
  };

  // --- Game 1 Logic (Matching) ---
  const startMatchingGame = () => {
    triggerClickSound();
    const lefts = matchingPairsData.map(p => p.left).sort(() => Math.random() - 0.5);
    const rights = matchingPairsData.map(p => p.right).sort(() => Math.random() - 0.5);
    setMatchingLeft(lefts);
    setMatchingRight(rights);
    setSelectedLeft(null);
    setSelectedRight(null);
    setMatchedPairs([]);
    setMismatchedCount(0);
  };

  const handleMatchSelect = (value: string, column: "left" | "right") => {
    triggerClickSound();
    if (column === "left") {
      setSelectedLeft(value);
      if (selectedRight) {
        verifyMatch(value, selectedRight);
      }
    } else {
      setSelectedRight(value);
      if (selectedLeft) {
        verifyMatch(selectedLeft, value);
      }
    }
  };

  const verifyMatch = (leftVal: string, rightVal: string) => {
    // Find matching pair
    const pair = matchingPairsData.find(p => p.left === leftVal && p.right === rightVal);
    if (pair) {
      // Success Match
      if (soundEnabled) playSound("success");
      setMatchedPairs(prev => [...prev, leftVal]);
      setScore(prev => prev + 15);
      setStreak(prev => prev + 1);
    } else {
      // Error match
      if (soundEnabled) playSound("error");
      setMismatchedCount(prev => prev + 1);
      setStreak(0);
    }
    setSelectedLeft(null);
    setSelectedRight(null);
  };

  // --- Game 2 Logic (Fill-in-the-blank) ---
  const handleSentenceOption = (opt: string) => {
    if (g2IsAnswered) return;
    const currentQ = sentenceQuestions[g2Index];
    const correct = currentQ.correctAnswer === opt;
    setG2SelectedOption(opt);
    setG2IsAnswered(true);
    setG2AnswerCorrect(correct);

    if (correct) {
      if (soundEnabled) playSound("success");
      setScore(prev => prev + 20);
      setStreak(prev => prev + 1);
    } else {
      if (soundEnabled) playSound("error");
      setStreak(0);
    }
  };

  const nextSentenceQuestion = () => {
    triggerClickSound();
    if (g2Index < sentenceQuestions.length - 1) {
      setG2Index(prev => prev + 1);
      setG2SelectedOption(null);
      setG2IsAnswered(false);
    } else {
      // Finished quiz!
      if (soundEnabled) playSound("levelUp");
      setGamesPlayedTotal(prev => prev + 1);
      alert("Շնորհավորո՜ւմ ենք: Դուք ավարտեցիք Լրացրու Բացթողումը խաղը:");
      setSelectedGame(null);
    }
  };

  // --- Game 3 Logic (Direct vs Indirect Sorting) ---
  const handleClassificationSelect = (cat: "Direct" | "Indirect") => {
    if (g3IsAnswered) return;
    const currentItem = classificationItems[g3Index];
    const isCorrect = currentItem.category === cat;
    setG3SelectedCategory(cat);
    setG3IsAnswered(true);

    if (isCorrect) {
      if (soundEnabled) playSound("success");
      setG3Feedback("Ճիշտ է: " + currentItem.explanation);
      setScore(prev => prev + 20);
      setStreak(prev => prev + 1);
    } else {
      if (soundEnabled) playSound("error");
      setG3Feedback("Սխալ է: " + currentItem.explanation);
      setStreak(0);
    }
  };

  const nextClassification = () => {
    triggerClickSound();
    if (g3Index < classificationItems.length - 1) {
      setG3Index(prev => prev + 1);
      setG3SelectedCategory(null);
      setG3IsAnswered(false);
      setG3Feedback("");
    } else {
      if (soundEnabled) playSound("levelUp");
      setGamesPlayedTotal(prev => prev + 1);
      alert("Գերազանց է: Դուք դասակարգեցիք բոլոր նախադասությունները։");
      setSelectedGame(null);
    }
  };

  // --- Game 4 Logic ("Le/Les to Se" Transformer) ---
  const startTransformerQuestion = (idx: number) => {
    const q = transformerQuestions[idx];
    // Break answer into words + mix with distractor words to build tactile puzzle blocks
    const correctWords = q.correctAnswer.split(" ");
    const distractors = ["lo", "la", "le", "les", "me", "te"].filter(w => !correctWords.includes(w));
    const randomDistractors = distractors.sort(() => Math.random() - 0.5).slice(0, 2);
    const mixedBlocks = [...correctWords, ...randomDistractors].sort(() => Math.random() - 0.5);

    setG4Index(idx);
    setG4SelectedBlocks([]);
    setG4AvailableBlocks(mixedBlocks);
    setG4IsAnswered(false);
    setG4IsCorrect(false);
  };

  const selectBlock = (block: string) => {
    if (g4IsAnswered) return;
    triggerClickSound();
    setG4SelectedBlocks(prev => [...prev, block]);
    setG4AvailableBlocks(prev => prev.filter((_, i) => prev.indexOf(block) !== i || prev.lastIndexOf(block) !== i ? prev.filter((b,idx)=>b===block).length > prev.filter((b,idx)=>b===block && idx < i).length : true).filter((b, idx, self) => {
      // simpler standard filter: remove just one occurrence
      let found = false;
      return prev.filter((item, index) => {
        if (item === block && !found) {
          found = true;
          return false;
        }
        return true;
      });
    }));
  };

  const deselectBlock = (block: string) => {
    if (g4IsAnswered) return;
    triggerClickSound();
    setG4SelectedBlocks(prev => prev.filter(b => b !== block));
    setG4AvailableBlocks(prev => [...prev, block]);
  };

  const verifyTransformerAnswer = () => {
    const q = transformerQuestions[g4Index];
    const userAns = g4SelectedBlocks.join(" ");
    const correct = userAns.trim().toLowerCase() === q.correctAnswer.trim().toLowerCase();

    setG4IsAnswered(true);
    setG4IsCorrect(correct);

    if (correct) {
      if (soundEnabled) playSound("success");
      setScore(prev => prev + 30);
      setStreak(prev => prev + 1);
    } else {
      if (soundEnabled) playSound("error");
      setStreak(0);
    }
  };

  const nextTransformerQuestion = () => {
    triggerClickSound();
    if (g4Index < transformerQuestions.length - 1) {
      startTransformerQuestion(g4Index + 1);
    } else {
      if (soundEnabled) playSound("levelUp");
      setGamesPlayedTotal(prev => prev + 1);
      alert("Դուք յուրացրեցիք Le -> Se կախարդական ձևափոխությունը:");
      setSelectedGame(null);
    }
  };

  // --- Game 5 Logic (Reflexive Placement Selection) ---
  const handleG5CheckboxToggle = (opt: string) => {
    if (g5IsAnswered) return;
    triggerClickSound();
    setG5CheckedOptions(prev =>
      prev.includes(opt) ? prev.filter(o => o !== opt) : [...prev, opt]
    );
  };

  const verifyG5Answer = () => {
    const q = reflexiveQuestions[g5Index];
    // Check if user exactly checked all correct answers and none of wrong ones
    const isMatched =
      q.correctAnswers.every(ans => g5CheckedOptions.includes(ans)) &&
      g5CheckedOptions.every(chk => q.correctAnswers.includes(chk));

    setG5IsAnswered(true);
    setG5IsCorrect(isMatched);

    if (isMatched) {
      if (soundEnabled) playSound("success");
      setScore(prev => prev + 25);
      setStreak(prev => prev + 1);
    } else {
      if (soundEnabled) playSound("error");
      setStreak(0);
    }
  };

  const nextG5Question = () => {
    triggerClickSound();
    if (g5Index < reflexiveQuestions.length - 1) {
      setG5Index(prev => prev + 1);
      setG5CheckedOptions([]);
      setG5IsAnswered(false);
      setG5IsCorrect(false);
    } else {
      if (soundEnabled) playSound("levelUp");
      setGamesPlayedTotal(prev => prev + 1);
      alert("Հիանալի է: Դուք հաղթահարեցիք Տեղադրության Գլուխկոտրուկը։");
      setSelectedGame(null);
    }
  };

  // Filter theory sections based on query
  const filteredTheory = theorySections.filter(
    section =>
      section.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      section.titleEs?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      section.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      section.examples.some(
        ex =>
          ex.spanish.toLowerCase().includes(searchQuery.toLowerCase()) ||
          ex.armenian.toLowerCase().includes(searchQuery.toLowerCase())
      )
  );

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-indigo-200">
      {/* GLORIOUS TOP NAV BAR - PROFESSIONAL POLISH */}
      <header className="sticky top-0 z-40 bg-indigo-950 text-white border-b border-indigo-900 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <button
              onClick={() => {
                setSidebarOpen(!sidebarOpen);
                triggerClickSound();
              }}
              className="lg:hidden p-2 text-indigo-200 hover:bg-indigo-900 hover:text-white rounded-lg transition-colors focus:outline-hidden"
              aria-label="Open sidebar"
              id="btn-hamburger"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="flex items-center space-x-2.5">
              <span className="p-2.5 bg-indigo-800 text-white rounded-xl shadow-lg shadow-indigo-950/50 block border border-indigo-700/50">
                <Sparkles className="w-5 h-5 text-indigo-300 animate-pulse" />
              </span>
              <div>
                <h1 className="text-lg md:text-xl font-display font-bold text-white tracking-tight leading-none flex items-center gap-2">
                  Pronombres <span className="text-[10px] bg-indigo-800/80 px-2 py-0.5 rounded text-indigo-300 font-mono hidden sm:inline-block">v1.0.0-ARM</span>
                </h1>
                <p className="text-xs text-indigo-300 font-medium mt-0.5">Իսպաներեն դերանուններ — Ուսումնական հավելված</p>
              </div>
            </div>
          </div>

          {/* Quick Header Indicators */}
          <div className="flex items-center space-x-3">
            {/* Streak Counter */}
            <div className="flex items-center space-x-1.5 bg-indigo-900/60 px-3 py-1.5 rounded-full border border-indigo-800" title="Անընդմեջ Ճիշտ Պատասխաններ">
              <Flame className="w-5 h-5 text-orange-400 fill-orange-400 animate-bounce" />
              <span className="text-sm font-bold text-orange-300">{streak}</span>
            </div>

            {/* Score Pill */}
            <div className="hidden sm:flex items-center space-x-1.5 bg-indigo-900/60 px-3 py-1.5 rounded-full border border-indigo-800" title="Ընդհանուր Միավորներ">
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
              <span className="text-sm font-bold text-amber-200">{score}</span>
            </div>

            {/* Sound Toggle */}
            <button
              onClick={() => {
                setSoundEnabled(!soundEnabled);
                playSound("click");
              }}
              className="p-2 bg-indigo-900 hover:bg-indigo-800 text-indigo-200 hover:text-white rounded-lg transition-all border border-indigo-800"
              title={soundEnabled ? "Անջատել ձայնային էֆեկտները" : "Միացնել ձայնային էֆեկտները"}
              id="btn-sound"
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* SIDE-BY-SIDE MAIN WRAPPER - PROFESSIONAL POLISH */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden relative">
        {/* SIDEBAR FOR LESSONS NAVIGATION (DURING THEORY TAB) */}
        <aside
        className={`fixed inset-y-0 left-0 z-50 w-80 bg-white border-r border-slate-100 shadow-2xl lg:shadow-none lg:static lg:block transition-transform duration-300 transform ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0 ${activeTab === "theory" ? "lg:w-80" : "lg:w-0 lg:hidden"}`}
      >
        <div className="h-full flex flex-col justify-between">
          <div>
            {/* Sidebar Header */}
            <div className="h-16 border-b border-slate-100 px-6 flex items-center justify-between bg-slate-50/50">
              <span className="font-display font-semibold text-slate-900 text-sm tracking-wider uppercase">
                📖 Դասացուցակ
              </span>
              <button
                onClick={() => setSidebarOpen(false)}
                className="lg:hidden p-1 hover:bg-indigo-50 text-indigo-900 rounded-md"
                id="btn-close-sidebar"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Search Input */}
            <div className="p-4 border-b border-slate-100">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                <input
                  type="text"
                  placeholder="Փնտրել դասեր, բառեր..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-hidden bg-slate-50/50 transition-all font-medium"
                />
              </div>
            </div>

            {/* Theory Navigation Link list */}
            <nav className="p-3 space-y-1 overflow-y-auto max-h-[calc(100vh-14rem)]">
              {filteredTheory.map((sect) => {
                const isSelected = selectedTheoryId === sect.id;
                const isCompleted = completedLessons.includes(sect.id);

                return (
                  <button
                    key={sect.id}
                    onClick={() => {
                      setSelectedTheoryId(sect.id);
                      setSidebarOpen(false);
                      triggerClickSound();
                    }}
                    className={`w-full text-left px-4 py-2.5 rounded-xl flex items-center justify-between text-xs transition-all border-l-4 ${
                      isSelected
                        ? "bg-indigo-50 border-indigo-600 text-indigo-950 font-bold shadow-xs"
                        : "border-transparent text-slate-700 hover:bg-slate-50 hover:text-indigo-600 font-medium"
                    }`}
                    id={`theory-nav-item-${sect.id}`}
                  >
                    <div className="truncate pr-2">
                      <span className="block font-semibold">{sect.title}</span>
                      <span
                        className={`text-[10px] ${
                          isSelected ? "text-indigo-600 font-semibold" : "text-slate-400"
                        } block mt-0.5 font-normal italic`}
                      >
                        {sect.titleEs || "Teoría"}
                      </span>
                    </div>
                    {isCompleted && (
                      <span
                        className={`text-xs ${
                          isSelected ? "text-emerald-600" : "text-emerald-500"
                        } font-semibold shrink-0`}
                      >
                        ✓
                      </span>
                    )}
                  </button>
                );
              })}
              {filteredTheory.length === 0 && (
                <div className="p-4 text-center text-xs text-slate-400 font-medium">
                  Ոչինչ չի գտնվել 🔍
                </div>
              )}
            </nav>
          </div>

          {/* Quick Progress Banner bottom of sidebar */}
          <div className="p-4 bg-indigo-50 border-t border-indigo-100 m-3 rounded-2xl">
            <h4 className="text-xs font-bold text-indigo-950 uppercase tracking-wide mb-1">
              Իմ Առաջընթացը
            </h4>
            <div className="flex items-center justify-between text-[11px] text-indigo-700 font-semibold mb-2">
              <span>Յուրացված դասեր`</span>
              <span>
                {completedLessons.length} / {theorySections.length}
              </span>
            </div>
            <div className="w-full bg-indigo-200/50 rounded-full h-1.5 overflow-hidden">
              <div
                className="bg-indigo-600 h-1.5 rounded-full transition-all duration-500"
                style={{
                  width: `${(completedLessons.length / theorySections.length) * 100}%`
                }}
              />
            </div>
          </div>
        </div>
      </aside>

      {/* CORE WRAPPER MAIN SECTION */}
      <main className="flex-1 flex flex-col overflow-y-auto bg-slate-50/50">
        {/* TAB CHOOSER HEADER NAVIGATION */}
        <section className="bg-white border-b border-slate-100">
          <div className="max-w-4xl mx-auto px-4 flex items-center space-x-1 py-2">
            {[
              { id: "theory", label: "📖 Տեսություն", desc: "Theory" },
              { id: "games", label: "🎮 Խաղահրապարակ", desc: "Training" },
              { id: "progress", label: "🏆 Նվաճումներ", desc: "Stats" }
            ].map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id as any);
                    triggerClickSound();
                  }}
                  className={`flex-1 py-3 px-3 rounded-xl text-center text-xs md:text-sm font-semibold transition-all ${
                    active
                      ? "bg-indigo-50 text-indigo-700 shadow-inner border border-indigo-100/50"
                      : "text-slate-600 hover:text-indigo-600 hover:bg-slate-50"
                  }`}
                  id={`tab-btn-${tab.id}`}
                >
                  <span className="block">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* TAB 1: DETAILED THEORY VIEW */}
        <AnimatePresence mode="wait">
          {activeTab === "theory" && (
            <motion.div
              key="theory"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
              className="max-w-4xl mx-auto p-4 md:p-8 w-full"
            >
              {(() => {
                const selectedSection = theorySections.find(s => s.id === selectedTheoryId);
                if (!selectedSection) return null;

                const isCompleted = completedLessons.includes(selectedSection.id);

                return (
                  <article className="bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-100/50 p-6 md:p-10 space-y-8">
                    {/* Lesson Header */}
                    <header className="border-b border-dashed border-slate-100 pb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <span className="px-2.5 py-1 bg-indigo-50 text-indigo-700 rounded-md text-[10px] uppercase font-bold tracking-wider">
                            Դաս {selectedSection.id}
                          </span>
                          <span className="text-slate-300">|</span>
                          <span className="text-xs text-slate-500 font-medium">Իսպաներեն Դերանուններ</span>
                        </div>
                        <h2 className="text-xl md:text-2xl font-display font-bold text-slate-900 tracking-tight">
                          {selectedSection.title}
                        </h2>
                        {selectedSection.titleEs && (
                          <div className="flex items-center space-x-1 text-xs text-indigo-600 mt-1">
                            <span className="font-medium font-mono">{selectedSection.titleEs}</span>
                          </div>
                        )}
                      </div>

                      {/* Read speaker Helper */}
                      <div className="flex items-center space-x-2 shrink-0">
                        <button
                          onClick={() => {
                            toggleLessonComplete(selectedSection.id);
                          }}
                          className={`px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center space-x-1.5 border transition-all ${
                            isCompleted
                              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                              : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                          }`}
                          id={`btn-complete-lesson-${selectedSection.id}`}
                        >
                          <CheckCircle2 className={`w-4 h-4 ${isCompleted ? "text-emerald-500 fill-emerald-100" : "text-slate-400"}`} />
                          <span>{isCompleted ? "Յուրացված է ✓" : "Նշել որպես յուրացված"}</span>
                        </button>
                      </div>
                    </header>

                    {/* Lesson Introduction description */}
                    <div className="space-y-4">
                      <p className="text-sm md:text-base text-slate-800 leading-relaxed font-normal">
                        {selectedSection.description}
                      </p>
                    </div>

                    {/* Render Lesson Table if available */}
                    {selectedSection.table && (
                      <div className="overflow-x-auto rounded-2xl border border-slate-100">
                        <table className="w-full text-left border-collapse text-xs md:text-sm">
                          <thead>
                            <tr className="bg-slate-50/80 text-slate-900 border-b border-slate-100 font-semibold font-display">
                              {selectedSection.table.headers.map((h, idx) => (
                                <th key={idx} className="p-4 first:pl-6">{h}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 bg-white">
                            {selectedSection.table.rows.map((row, rowIdx) => (
                              <tr key={rowIdx} className="hover:bg-slate-50/50 transition-colors">
                                {row.map((val, colIdx) => (
                                  <td key={colIdx} className="p-4 first:pl-6 font-medium text-slate-800">
                                    {colIdx === 0 ? (
                                      <span className="bg-indigo-50/50 text-indigo-700 px-2 py-1 rounded-md font-semibold font-mono text-[13px] border border-indigo-100/30">
                                        {val}
                                      </span>
                                    ) : (
                                      val
                                    )}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}

                    {/* Examples Section */}
                    {selectedSection.examples && selectedSection.examples.length > 0 && (
                      <div className="space-y-4">
                        <h3 className="text-sm font-bold text-indigo-950 uppercase tracking-widest flex items-center space-x-2">
                          <span>📝 Օրինակներ և Խոսակցական Կիրառություն</span>
                        </h3>

                        <div className="grid gap-4">
                          {selectedSection.examples.map((item, idx) => (
                            <div
                              key={idx}
                              className="bg-indigo-50/10 border border-indigo-100/30 rounded-2xl p-4 md:p-5 hover:border-indigo-100 hover:shadow-xs transition-all relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-4"
                            >
                              <div className="space-y-1 bg-white p-3 rounded-xl border border-slate-100 flex-1">
                                <p className="text-base md:text-lg font-bold text-indigo-950 font-display flex items-center gap-1.5">
                                  {item.spanish}
                                </p>
                                <p className="text-sm text-slate-700 font-medium">
                                  {item.armenian}
                                </p>
                                {item.explanation && (
                                  <p className="text-xs text-slate-400 mt-2 italic bg-slate-50 p-2 rounded-lg border border-slate-100">
                                    💡 {item.explanation}
                                  </p>
                                )}
                              </div>

                              <button
                                onClick={() => handlePronounce(item.spanish)}
                                className="shrink-0 p-3 bg-white text-indigo-600 border border-slate-100 rounded-xl hover:bg-indigo-50/50 transition-all flex items-center justify-center space-x-1.5 shadow-sm active:scale-95 self-end md:self-auto"
                                title="Լսել իսպաներեն արտասանությունը"
                                id={`btn-pronounce-${selectedSection.id}-${idx}`}
                              >
                                <Volume2 className="w-4 h-4" />
                                <span className="text-xs font-semibold uppercase tracking-wider">Լսել</span>
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Extra explanations if available */}
                    {selectedSection.extraText && (
                      <div className="bg-slate-50 rounded-2xl border border-slate-100 p-5 mt-6 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-1.5 h-full bg-slate-400" />
                        <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 flex items-center space-x-1">
                          <span>📌 ԿԱՐԵՎՈՐ ԼՐԱՑՈՒՄ</span>
                        </h4>
                        <p className="text-xs md:text-sm text-slate-700 leading-relaxed font-medium whitespace-pre-line">
                          {selectedSection.extraText}
                        </p>
                      </div>
                    )}

                    {/* Footer Controls for sequential reading */}
                    <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
                      <button
                        disabled={selectedSection.id === 1}
                        onClick={() => {
                          setSelectedTheoryId(prev => Math.max(1, prev - 1));
                          triggerClickSound();
                        }}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                          selectedSection.id === 1
                            ? "text-slate-300 cursor-not-allowed"
                            : "text-indigo-600 bg-indigo-50 hover:bg-indigo-100"
                        }`}
                        id="btn-prev-lesson"
                      >
                        ← Նախորդ դասը
                      </button>

                      {selectedSection.id < theorySections.length ? (
                        <button
                          onClick={() => {
                            // Automatically mark current lesson as completed for the user's convenience!
                            if (!completedLessons.includes(selectedSection.id)) {
                              toggleLessonComplete(selectedSection.id);
                            }
                            setSelectedTheoryId(prev => prev + 1);
                            triggerClickSound();
                          }}
                          className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold flex items-center space-x-1.5 shadow-lg shadow-indigo-100"
                          id="btn-next-lesson"
                        >
                          <span>Հաջորդ դասը →</span>
                        </button>
                      ) : (
                        <button
                          onClick={() => {
                            setActiveTab("games");
                            triggerClickSound();
                          }}
                          className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center space-x-1 animate-bounce"
                          id="btn-theory-done"
                        >
                          <span>🎮 Անցնել Խաղերին!</span>
                        </button>
                      )}
                    </div>
                  </article>
                );
              })()}
            </motion.div>
          )}

          {/* TAB 2: DETAILED TRAINING GAMES */}
          {activeTab === "games" && (
            <motion.div
              key="games"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
              className="max-w-4xl mx-auto p-4 md:p-8 w-full"
            >
              {selectedGame === null ? (
                // LOBBY SELECTOR LIST of 6 Games
                <div className="space-y-6">
                  <header className="text-center max-w-xl mx-auto space-y-2">
                    <span className="text-xs font-bold text-indigo-600 tracking-widest uppercase">
                      Լեզվական Մարզասրահ
                    </span>
                    <h2 className="text-2xl md:text-3xl font-display font-extrabold text-slate-900 tracking-tight">
                      Ընտրե՛ք 6 կրթական խաղերից մեկը
                    </h2>
                    <p className="text-sm text-slate-600">
                      Խաղացե՛ք և ստացե՛ք միավորներ՝ ամրապնդելով ձեր իսպաներենի գործնական գիտելիքները։
                    </p>
                  </header>

                  <div className="grid gap-6 md:grid-cols-2">
                    {[
                      {
                        id: 1,
                        name: "1. Զույգերի Միացում",
                        "desc es": "Juego de Parejas",
                        badge: "Հեշտ",
                        colors: "from-blue-500 to-indigo-600 text-blue-600",
                        description: "Միացրեք իսպաներեն դերանուններն իրենց հայերեն ճիշտ թարգմանության հետ։",
                        icon: <Layers className="w-6 h-6" />
                      },
                      {
                        id: 2,
                        name: "2. Լրացրու Բացթողումը",
                        "desc es": "Completa la Oración",
                        badge: "Միջին",
                        colors: "from-purple-500 to-indigo-600 text-purple-600",
                        description: "Տրված նախադասությունների մեջ տեղադրեք համապատասխան ուղիղ կամ անուղղակի դերանունը։",
                        icon: <BookMarked className="w-6 h-6" />
                      },
                      {
                        id: 3,
                        name: "3. Ուղիղ թե Անուղղակի?",
                        "desc es": "Directo vs Indirecto",
                        badge: "Միջին",
                        colors: "from-amber-500 to-orange-600 text-amber-600",
                        description: "Ճիշտ որոշեք և դասակարգեք, թե արդյոք նշված դերանունը ուղիղ թե անուղղակի լրացում է։",
                        icon: <HelpCircle className="w-6 h-6" />
                      },
                      {
                        id: 4,
                        name: '4. "Le-ից Se" Կախարդական Ձևափոխիչ',
                        "desc es": "Fórmula de Cambio de Pronombres",
                        badge: "Բարդ",
                        colors: "from-emerald-500 to-teal-600 text-emerald-600",
                        description: "Սովորեք միացնել երկու դերանունները և կիրառեք 'se lo' կանոնը՝ հավաքելով բառաբլոկները:",
                        icon: <Sparkles className="w-6 h-6" />
                      },
                      {
                        id: 5,
                        name: "5. Տեղադրության Գլուխկոտրուկ",
                        "desc es": "Posición de Reflexivos",
                        badge: "Բարդ",
                        colors: "from-pink-500 to-rose-600 text-pink-600",
                        description: "Ընտրեք վերադարձական բայերի հետ դերանունների տեղադրության բոլոր ճիշտ տարբերակները infinitivo-ում և imperativo-ում:",
                        icon: <RotateCcw className="w-6 h-6" />
                      },
                      {
                        id: 6,
                        name: "6. Մտապահման Քարտեր",
                        "desc es": "Tarjetas de Memoria",
                        badge: "Հեշտ",
                        colors: "from-slate-600 to-slate-800 text-slate-700",
                        description: "Ինտերակտիվ քարտեր, որոնք կօգնեն մտապահել սեփականության, ցուցական և անորոշ դերանունները՝ ինքնագնահատմամբ։",
                        icon: <Trophy className="w-6 h-6" />
                      }
                    ].map((game) => (
                      <button
                        key={game.id}
                        onClick={() => {
                          setSelectedGame(game.id);
                          triggerClickSound();
                          if (game.id === 1) startMatchingGame();
                          if (game.id === 4) startTransformerQuestion(0);
                        }}
                        className="group text-left bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:border-indigo-100 transition-all duration-300 p-6 flex flex-col justify-between relative overflow-hidden"
                        id={`lobby-game-${game.id}`}
                      >
                        <div className="space-y-4">
                          <header className="flex items-start justify-between">
                            <div className={`p-3 rounded-2xl bg-slate-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all`}>
                              {game.icon}
                            </div>
                            <span className="text-[10px] uppercase font-extrabold px-2.5 py-1 rounded-md bg-slate-100 text-slate-600">
                              {game.badge}
                            </span>
                          </header>

                          <div className="space-y-1">
                            <h3 className="font-display font-extrabold text-slate-950 text-base group-hover:text-indigo-600 transition-colors">
                              {game.name}
                            </h3>
                            <p className="text-[11px] font-semibold text-slate-400 font-mono tracking-wider italic uppercase">
                              {game["desc es"]}
                            </p>
                            <p className="text-xs text-slate-600 leading-relaxed pt-2">
                              {game.description}
                            </p>
                          </div>
                        </div>

                        <div className="mt-6 pt-4 border-t border-slate-50 flex items-center justify-between text-xs font-bold text-indigo-600 group-hover:text-indigo-800">
                          <span>ԽԱՂԱԼ ՀԻՄԱ</span>
                          <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                        </div>
                      </button>
                    ))}
                  </div>

                  {/* Complete study note */}
                  <div className="p-5 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-3xl border border-indigo-100 text-center text-xs space-y-1">
                    <p className="font-bold text-indigo-950">💡 Խորհուրդ</p>
                    <p className="text-slate-600">
                      Խորհուրդ ենք տալիս սկզբից կարդալ համապատասխան տեսությունը, այնուհետև անցնել խաղին՝ գնահատականներն ու միավորները բարձր պահելու համար:
                    </p>
                  </div>
                </div>
              ) : (
                // ACTIVE GAME INTERACTION
                <div className="space-y-6">
                  {/* Active Game Header */}
                  <header className="bg-white rounded-2xl border border-slate-100 p-4 flex items-center justify-between">
                    <button
                      onClick={() => {
                        setSelectedGame(null);
                        triggerClickSound();
                      }}
                      className="px-4 py-2 border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold rounded-xl transition-all"
                      id="btn-back-lobby"
                    >
                      ← Վերադառնալ
                    </button>
                    <span className="text-sm font-display font-extrabold text-slate-900">
                      {selectedGame === 1 && "Զույգերի Միացում"}
                      {selectedGame === 2 && "Լրացրու Բացթողումը"}
                      {selectedGame === 3 && "Ուղիղ թե Անուղղակի"}
                      {selectedGame === 4 && 'Le -> Se Կախարդական Ձևափոխիչ'}
                      {selectedGame === 5 && "Տեղադրության Գլուխկոտրուկ"}
                      {selectedGame === 6 && "Մտապահման Քարտեր"}
                    </span>
                    <span className="text-[10px] font-extrabold px-2 py-0.5 bg-slate-100 text-slate-500 rounded-md">
                      Խաղ {selectedGame}
                    </span>
                  </header>

                  {/* GAME 1 CONTENT */}
                  {selectedGame === 1 && (
                    <div className="bg-white rounded-3xl border border-slate-100 p-6 md:p-8 space-y-6 shadow-xs">
                      <div className="space-y-1">
                        <h3 className="text-sm font-bold text-slate-900">
                          Ինչպե՞ս խաղալ.
                        </h3>
                        <p className="text-xs text-slate-600">
                          Կտտացրեք ձախ սյունակի իսպաներեն դերանվան վրա, իսկ հետո աջ սյունակի հայերեն թարգմանության վրա:
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-6 pt-4">
                        {/* Left column: SPANISH */}
                        <div className="space-y-2">
                          <h4 className="text-xs font-extrabold text-indigo-700 uppercase tracking-widest pl-2">
                            Իսպաներեն / Spanish
                          </h4>
                          {matchingLeft.map((val) => {
                            const isMatched = matchedPairs.includes(val);
                            const isSelected = selectedLeft === val;

                            return (
                              <button
                                key={val}
                                disabled={isMatched}
                                onClick={() => handleMatchSelect(val, "left")}
                                className={`w-full text-left p-3.5 rounded-xl border font-mono text-sm font-semibold transition-all ${
                                  isMatched
                                    ? "bg-emerald-50 border-emerald-100 text-emerald-800 cursor-not-allowed opacity-50"
                                    : isSelected
                                    ? "bg-indigo-600 border-indigo-600 text-white shadow-lg"
                                    : "bg-white border-slate-200 text-slate-800 hover:border-indigo-300 hover:bg-slate-50/50"
                                }`}
                                id={`match-left-${val}`}
                              >
                                {val}
                                {isMatched && <span className="float-right text-xs">✓ matched</span>}
                              </button>
                            );
                          })}
                        </div>

                        {/* Right column: ARMENIAN */}
                        <div className="space-y-2">
                          <h4 className="text-xs font-extrabold text-indigo-700 uppercase tracking-widest pl-2">
                            Հայերեն / Armenian
                          </h4>
                          {matchingRight.map((val) => {
                            // Find the left value corresponds to this translation to see if it is matched
                            const matchingKey = matchingPairsData.find(p => p.right === val)?.left || "";
                            const isMatched = matchedPairs.includes(matchingKey);
                            const isSelected = selectedRight === val;

                            return (
                              <button
                                key={val}
                                disabled={isMatched}
                                onClick={() => handleMatchSelect(val, "right")}
                                className={`w-full text-left p-3.5 rounded-xl border text-sm font-medium transition-all ${
                                  isMatched
                                    ? "bg-emerald-50 border-emerald-100 text-emerald-800 cursor-not-allowed opacity-50"
                                    : isSelected
                                    ? "bg-indigo-600 border-indigo-600 text-white shadow-lg"
                                    : "bg-white border-slate-200 text-slate-800 hover:border-indigo-300 hover:bg-slate-50/50"
                                }`}
                                id={`match-right-${val}`}
                              >
                                {val}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {matchedPairs.length === matchingPairsData.length && (
                        <div className="p-6 bg-emerald-50 text-emerald-800 rounded-3xl border border-emerald-200 text-center space-y-3">
                          <Trophy className="w-10 h-10 text-emerald-600 mx-auto animate-bounce" />
                          <h4 className="font-display font-extrabold text-lg">
                            Կատարյա՜լ
                          </h4>
                          <p className="text-xs md:text-sm">
                            Դուք հաջողությամբ միացրիք բոլոր զույգերը և ստացաք բոնուսային միավորներ։
                          </p>
                          <div className="pt-2">
                            <button
                              onClick={() => {
                                startMatchingGame();
                                setGamesPlayedTotal(prev => prev + 1);
                              }}
                              className="px-5 py-2.5 bg-emerald-600 text-white font-bold rounded-xl text-xs hover:bg-emerald-700 transition"
                              id="btn-rematch"
                            >
                              Խաղալ նորից
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* GAME 2 CONTENT */}
                  {selectedGame === 2 && (
                    <div className="bg-white rounded-3xl border border-slate-100 p-6 md:p-8 space-y-6 shadow-xs">
                      {(() => {
                        const q = sentenceQuestions[g2Index];
                        return (
                          <div className="space-y-6">
                            <div className="flex items-center justify-between text-xs text-slate-400 font-semibold font-mono">
                              <span>ՀԱՐՑ {g2Index + 1} / {sentenceQuestions.length}</span>
                              <span>ՄԻԱՎՈՐ +20</span>
                            </div>

                            <div className="space-y-2 bg-slate-50 rounded-2xl p-6 border border-slate-100 text-center">
                              <span className="text-xs uppercase font-extrabold text-indigo-700 tracking-wider">
                                Տեղադրեք ճիշտ դերանունը
                              </span>
                              <p className="text-lg md:text-xl font-display font-bold text-slate-900 pt-2">
                                {q.sentenceWithBlank}
                              </p>
                              <div className="text-xs text-slate-500 font-medium italic pt-1">
                                💡 Միջավայրի հուշում՝ {q.contextHint}
                              </div>
                            </div>

                            {/* Option Buttons */}
                            <div className="grid grid-cols-2 gap-4">
                              {q.options.map((opt) => {
                                const isSelected = g2SelectedOption === opt;
                                const isCorrectOpt = q.correctAnswer === opt;
                                return (
                                  <button
                                    key={opt}
                                    disabled={g2IsAnswered}
                                    onClick={() => handleSentenceOption(opt)}
                                    className={`p-4 rounded-2xl border text-sm font-bold font-mono transition-all ${
                                      g2IsAnswered
                                        ? isCorrectOpt
                                          ? "bg-emerald-100 border-emerald-300 text-emerald-800"
                                          : isSelected
                                          ? "bg-rose-100 border-rose-300 text-rose-800"
                                          : "bg-white border-slate-100 text-slate-300"
                                        : "bg-white border-slate-200 hover:border-indigo-400 hover:bg-slate-50 text-slate-800"
                                    }`}
                                    id={`sentence-option-${opt}`}
                                  >
                                    {opt}
                                  </button>
                                );
                              })}
                            </div>

                            {/* Detailed grammar reasoning after answering */}
                            <AnimatePresence>
                              {g2IsAnswered && (
                                <motion.div
                                  initial={{ opacity: 0, y: 10 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  className={`p-5 rounded-3xl border space-y-3 ${
                                    g2AnswerCorrect
                                      ? "bg-emerald-50 border-emerald-200 text-emerald-950"
                                      : "bg-rose-50 border-rose-200 text-rose-950"
                                  }`}
                                >
                                  <div className="flex items-center space-x-2">
                                    {g2AnswerCorrect ? (
                                      <CheckCircle2 className="w-5 h-5 text-emerald-600 fill-emerald-100" />
                                    ) : (
                                      <AlertCircle className="w-5 h-5 text-rose-600 fill-rose-100" />
                                    )}
                                    <span className="font-extrabold text-sm">
                                      {g2AnswerCorrect ? "Ճիշտ է!" : "Սխալվեցիք:"}
                                    </span>
                                  </div>

                                  <div className="text-xs space-y-1 font-medium">
                                    <p className="font-semibold text-[13px]">{q.fullTranslation}</p>
                                    <p className="text-slate-600">{q.explanation}</p>
                                  </div>

                                  <div className="pt-2 text-right">
                                    <button
                                      onClick={nextSentenceQuestion}
                                      className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition"
                                      id="btn-next-sentence"
                                    >
                                      {g2Index < sentenceQuestions.length - 1 ? "Շարունակել →" : "Ավարտել Խաղը"}
                                    </button>
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        );
                      })()}
                    </div>
                  )}

                  {/* GAME 3 CONTENT */}
                  {selectedGame === 3 && (
                    <div className="bg-white rounded-3xl border border-slate-100 p-6 md:p-8 space-y-6 shadow-xs">
                      {(() => {
                        const item = classificationItems[g3Index];
                        return (
                          <div className="space-y-6">
                            <div className="flex items-center justify-between text-xs text-slate-400 font-semibold font-mono">
                              <span>Նախադասություն {g3Index + 1} / {classificationItems.length}</span>
                              <span>ՄԻԱՎՈՐ +20</span>
                            </div>

                            <div className="bg-slate-50 rounded-3xl p-6 border border-slate-100 space-y-2 text-center">
                              <span className="text-[10px] uppercase font-extrabold tracking-wider bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full">
                                Որոշեք լրացման տեսակը
                              </span>
                              <h3 className="text-lg md:text-xl font-display font-extrabold text-slate-900 pt-3">
                                {item.text}
                              </h3>
                              <p className="text-sm font-medium text-slate-600">
                                {item.meaning}
                              </p>
                              <div className="text-xs text-indigo-600 font-semibold pt-1 font-mono">
                                Դերանուն՝ {item.pronounUsed}
                              </div>
                            </div>

                            {/* Drop bucket simulator clicks */}
                            <div className="grid grid-cols-2 gap-4">
                              <button
                                disabled={g3IsAnswered}
                                onClick={() => handleClassificationSelect("Direct")}
                                className={`p-5 rounded-2xl border text-center transition-all ${
                                  g3IsAnswered
                                    ? item.category === "Direct"
                                      ? "bg-emerald-100 border-emerald-300 text-emerald-800 font-bold"
                                      : g3SelectedCategory === "Direct"
                                      ? "bg-rose-100 border-rose-300 text-rose-800"
                                      : "bg-white border-slate-100 opacity-40"
                                    : "bg-white border-slate-200 hover:border-blue-400 hover:bg-blue-50 text-slate-800 font-bold"
                                }`}
                                id="btn-classify-direct"
                              >
                                <h4 className="text-xs uppercase tracking-wider text-blue-800">Ուղիղ լրացում</h4>
                                <span className="text-[11px] font-normal text-slate-400 block mt-0.5">(Objeto Directo)</span>
                              </button>

                              <button
                                disabled={g3IsAnswered}
                                onClick={() => handleClassificationSelect("Indirect")}
                                className={`p-5 rounded-2xl border text-center transition-all ${
                                  g3IsAnswered
                                    ? item.category === "Indirect"
                                      ? "bg-emerald-100 border-emerald-300 text-emerald-800 font-bold"
                                      : g3SelectedCategory === "Indirect"
                                      ? "bg-rose-100 border-rose-300 text-rose-800"
                                      : "bg-white border-slate-100 opacity-40"
                                    : "bg-white border-slate-200 hover:border-amber-400 hover:bg-amber-50 text-slate-800 font-bold"
                                }`}
                                id="btn-classify-indirect"
                              >
                                <h4 className="text-xs uppercase tracking-wider text-amber-800">Անուղղակի լրացում</h4>
                                <span className="text-[11px] font-normal text-slate-400 block mt-0.5">(Objeto Indirecto)</span>
                              </button>
                            </div>

                            {g3IsAnswered && (
                              <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 space-y-3 text-xs font-medium">
                                <p className="text-slate-800 whitespace-pre-line">{g3Feedback}</p>
                                <div className="text-right">
                                  <button
                                    onClick={nextClassification}
                                    className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition"
                                    id="btn-next-classification"
                                  >
                                    {g3Index < classificationItems.length - 1 ? "Շարունակել →" : "Ավարտել Խաղը"}
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })()}
                    </div>
                  )}

                  {/* GAME 4 CONTENT */}
                  {selectedGame === 4 && (
                    <div className="bg-white rounded-3xl border border-slate-100 p-6 md:p-8 space-y-6 shadow-xs">
                      {(() => {
                        const q = transformerQuestions[g4Index];
                        return (
                          <div className="space-y-6">
                            <div className="flex items-center justify-between text-xs text-slate-400 font-semibold font-mono">
                              <span>ՓՈՒԼ {g4Index + 1} / {transformerQuestions.length}</span>
                              <span>ՄԻԱՎՈՐ +30</span>
                            </div>

                            <div className="bg-slate-50 rounded-3xl p-6 border border-slate-100 text-center space-y-2">
                              <span className="text-[10px] uppercase font-extrabold bg-teal-100 text-teal-800 px-3 py-1 rounded-full">
                                Ձևափոխե՛ք երկու դերանունները
                              </span>
                              <h3 className="text-lg md:text-xl font-display font-extrabold text-slate-950 pt-2 font-mono">
                                {q.inputPhrase}
                              </h3>
                              <p className="text-xs text-slate-600 font-semibold italic">
                                ({q.clue}) — {q.armenian}
                              </p>
                            </div>

                            {/* User Solution Arena */}
                            <div className="space-y-2">
                              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider pl-1">
                                Ձեր պատասխանը.
                              </label>
                              <div className="min-h-16 w-full p-4 border border-dashed border-slate-200 rounded-2xl bg-slate-50/20 flex flex-wrap gap-2 items-center">
                                {g4SelectedBlocks.map((block, i) => (
                                  <button
                                    key={i}
                                    onClick={() => deselectBlock(block)}
                                    className="px-4 py-2 bg-indigo-600 text-white rounded-xl font-mono text-sm font-bold flex items-center shadow-md active:scale-95"
                                    id={`selected-block-${block}-${i}`}
                                  >
                                    {block} <span className="text-[10px] text-indigo-200 ml-1.5 font-normal">✕</span>
                                  </button>
                                ))}
                                {g4SelectedBlocks.length === 0 && (
                                  <span className="text-xs text-slate-400 font-medium italic">
                                    Կտտացրեք ստորև բերված բլոկների վրա՝ նախադասությունը կառուցելու համար...
                                  </span>
                                )}
                              </div>
                            </div>

                            {/* Available Blocks selection */}
                            <div className="space-y-2">
                              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider pl-1">
                                Հասանելի բլոկներ.
                              </label>
                              <div className="flex flex-wrap gap-2 p-3 bg-slate-50 rounded-xl border border-slate-100">
                                {g4AvailableBlocks.map((block, i) => (
                                  <button
                                    key={i}
                                    onClick={() => selectBlock(block)}
                                    className="px-4 py-2 bg-white hover:bg-indigo-50 border border-slate-200 hover:border-indigo-300 text-indigo-950 rounded-xl font-mono text-xs font-bold shadow-xs active:scale-95"
                                    id={`available-block-${block}-${i}`}
                                  >
                                    {block}
                                  </button>
                                ))}
                              </div>
                            </div>

                            {/* Controls */}
                            <div className="flex items-center justify-between pt-2">
                              <button
                                onClick={() => startTransformerQuestion(g4Index)}
                                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition"
                                id="btn-reset-blocks"
                              >
                                Մաքրել
                              </button>

                              {!g4IsAnswered ? (
                                <button
                                  disabled={g4SelectedBlocks.length === 0}
                                  onClick={verifyTransformerAnswer}
                                  className={`px-5 py-2.5 rounded-xl text-xs font-bold transition ${
                                    g4SelectedBlocks.length === 0
                                      ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                                      : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-md"
                                  }`}
                                  id="btn-verify-transformer"
                                >
                                  Ստուգել պատասխանը
                                </button>
                              ) : (
                                <button
                                  onClick={nextTransformerQuestion}
                                  className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition"
                                  id="btn-next-transformer"
                                >
                                  {g4Index < transformerQuestions.length - 1 ? "Հաջորդ հարցը →" : "Ավարտել խաղը"}
                                </button>
                              )}
                            </div>

                            {/* Detailed grammar reasoning for Transformer */}
                            {g4IsAnswered && (
                              <div
                                className={`p-5 rounded-3xl border space-y-2 ${
                                  g4IsCorrect
                                    ? "bg-emerald-50 border-emerald-200 text-emerald-950"
                                    : "bg-rose-50 border-rose-200 text-rose-950"
                                }`}
                              >
                                <div className="flex items-center space-x-2">
                                  {g4IsCorrect ? (
                                    <CheckCircle2 className="w-5 h-5 text-emerald-600 fill-emerald-100" />
                                  ) : (
                                    <AlertCircle className="w-5 h-5 text-rose-600 fill-rose-100" />
                                  )}
                                  <span className="font-extrabold text-xs">
                                    {g4IsCorrect ? "Միանգամայն ճիշտ է!" : "Տառասխալ կամ սխալ դիրք:"}
                                  </span>
                                </div>
                                <div className="text-xs space-y-1 font-medium">
                                  <p className="font-semibold text-sm">Ճիշտ ձևը՝ {q.correctAnswer}</p>
                                  <p className="text-slate-600">{q.explanation}</p>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })()}
                    </div>
                  )}

                  {/* GAME 5 CONTENT */}
                  {selectedGame === 5 && (
                    <div className="bg-white rounded-3xl border border-slate-100 p-6 md:p-8 space-y-6 shadow-xs">
                      {(() => {
                        const q = reflexiveQuestions[g5Index];
                        return (
                          <div className="space-y-6">
                            <div className="flex items-center justify-between text-xs text-slate-400 font-semibold font-mono">
                              <span>Հարց {g5Index + 1} / {reflexiveQuestions.length}</span>
                              <span>ՄԻԱՎՈՐ +25</span>
                            </div>

                            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 space-y-1 text-center">
                              <span className="text-[10px] uppercase font-extrabold text-pink-700 tracking-wider">
                                Ընտրե՛ք բոլոր ճիշտ տարբերակները (կարող է լինել ավելի քան մեկը)
                              </span>
                              <h3 className="text-base md:text-lg font-display font-medium text-slate-900 pt-3 italic">
                                «{q.armenian}»
                              </h3>
                              <p className="text-xs text-slate-500 font-normal mt-0.5">
                                💡 Հուշում՝ {q.clue}
                              </p>
                            </div>

                            {/* Checkbox Options selector */}
                            <div className="space-y-2">
                              {q.options.map((opt) => {
                                const isChecked = g5CheckedOptions.includes(opt);
                                return (
                                  <button
                                    key={opt}
                                    disabled={g5IsAnswered}
                                    onClick={() => handleG5CheckboxToggle(opt)}
                                    className={`w-full p-4 rounded-2xl border text-left flex items-center justify-between transition-all ${
                                      isChecked
                                        ? "bg-pink-50/50 border-pink-300 text-pink-900"
                                        : "bg-white border-slate-200 text-slate-800 hover:bg-slate-50"
                                    }`}
                                    id={`reflexive-opt-${opt}`}
                                  >
                                    <span className="font-mono text-sm font-bold">{opt}</span>
                                    <span
                                      className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 text-white ${
                                        isChecked ? "bg-pink-500 border-pink-500" : "border-slate-300"
                                      }`}
                                    >
                                      {isChecked && "✓"}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>

                            <div className="flex justify-between items-center">
                              <span className="text-xs text-slate-400 italic">
                                {g5CheckedOptions.length} նշված տարբերակ(ներ)
                              </span>

                              {!g5IsAnswered ? (
                                <button
                                  disabled={g5CheckedOptions.length === 0}
                                  onClick={verifyG5Answer}
                                  className={`px-5 py-2.5 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 ${
                                    g5CheckedOptions.length === 0
                                      ? "bg-slate-100 text-slate-300 cursor-not-allowed"
                                      : "bg-pink-600 hover:bg-pink-700 text-white shadow-md shadow-pink-100"
                                  }`}
                                  id="btn-verify-g5"
                                >
                                  Ստուգել
                                </button>
                              ) : (
                                <button
                                  onClick={nextG5Question}
                                  className="px-5 py-2.5 bg-slate-950 text-white rounded-xl text-xs font-bold transition"
                                  id="btn-next-g5"
                                >
                                  {g5Index < reflexiveQuestions.length - 1 ? "Շարունակել →" : "Ավարտել խաղը"}
                                </button>
                              )}
                            </div>

                            {/* Detailed grammar reasoning for Reflexives */}
                            {g5IsAnswered && (
                              <div
                                className={`p-4 rounded-3xl border text-xs font-medium space-y-2 ${
                                  g5IsCorrect
                                    ? "bg-emerald-50 border-emerald-200 text-emerald-950"
                                    : "bg-rose-50 border-rose-200 text-rose-950"
                                }`}
                              >
                                <div className="font-bold flex items-center space-x-1">
                                  <span>{g5IsCorrect ? "✓ Հրաշալի է!" : "✗ Մի փոքր ուշադիր եղեք."}</span>
                                </div>
                                <p className="text-[11px] text-slate-600 whitespace-pre-line leading-relaxed">
                                  {q.explanation}
                                </p>
                              </div>
                            )}
                          </div>
                        );
                      })()}
                    </div>
                  )}

                  {/* GAME 6 CONTENT */}
                  {selectedGame === 6 && (
                    <div className="bg-white rounded-3xl border border-slate-100 p-6 md:p-8 space-y-6 shadow-xs">
                      {(() => {
                        const card = flashcardData[g6Index];
                        return (
                          <div className="space-y-6">
                            <div className="flex items-center justify-between text-xs text-slate-400 font-semibold font-mono">
                              <span>ՔԱՐՏ {g6Index + 1} / {flashcardData.length}</span>
                              <span>{card.type}</span>
                            </div>

                            {/* Flipped Card with animated motion */}
                            <div className="perspective-1000 py-4 flex justify-center">
                              <div
                                onClick={() => {
                                  setG6Flipped(!g6Flipped);
                                  triggerClickSound();
                                }}
                                className={`w-full max-w-sm h-64 rounded-3xl cursor-pointer transition-all duration-500 relative transform-style-3d ${
                                  g6Flipped ? "rotate-y-180" : ""
                                }`}
                                id="memory-flashcard"
                              >
                                {/* FRONT SIDE */}
                                <div className="absolute inset-0 bg-indigo-50/10 border border-indigo-100 text-indigo-950 rounded-3xl p-6 flex flex-col justify-between shadow-xs backface-hidden">
                                  <header className="flex items-center justify-between text-[11px] font-extrabold text-indigo-700/80 uppercase">
                                    <span>Spanish Pronoun</span>
                                    <span className="animate-pulse">Կտտացրու շրջելու համար</span>
                                  </header>
                                  <div className="text-center py-4">
                                    <h2 className="text-2xl md:text-3xl font-display font-extrabold text-indigo-900 tracking-tight">
                                      {card.spanish}
                                    </h2>
                                  </div>
                                  <footer className="text-center text-xs text-indigo-400">
                                    📖 Դասից վերցված կիրառություն
                                  </footer>
                                </div>

                                {/* BACK SIDE */}
                                <div className="absolute inset-0 bg-slate-900 text-white rounded-3xl p-6 flex flex-col justify-between shadow-xl rotate-y-180 backface-hidden">
                                  <header className="flex items-center justify-between text-[11.5px] font-bold text-indigo-300">
                                    <span>Հայերեն թարգմանություն</span>
                                    <span>✓ back</span>
                                  </header>
                                  <div className="text-center py-2 space-y-2">
                                    <h4 className="text-lg font-bold text-indigo-100">
                                      {card.armenian}
                                    </h4>
                                    <div className="bg-slate-800 p-3 rounded-2xl border border-slate-700/50 space-y-1 text-left">
                                      <p className="text-sm font-mono font-bold text-amber-300">
                                        🇪🇸 {card.example}
                                      </p>
                                      <p className="text-xs text-slate-300">
                                        🇦🇲 {card.exampleTranslation}
                                      </p>
                                    </div>
                                  </div>
                                  <footer className="flex justify-center items-center">
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        handlePronounce(card.example);
                                      }}
                                      className="px-3 py-1 bg-slate-800 text-amber-300 border border-slate-700 rounded-lg text-[10px] font-bold uppercase tracking-wider hover:bg-slate-700 flex items-center gap-1"
                                      id="btn-pronounce-example"
                                    >
                                      <Volume2 className="w-3.5 h-3.5" /> Լսել
                                    </button>
                                  </footer>
                                </div>
                              </div>
                            </div>

                            {/* Self Assessment controls */}
                            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                              <button
                                disabled={g6Index === 0}
                                onClick={() => {
                                  setG6Index(prev => Math.max(0, prev - 1));
                                  setG6Flipped(false);
                                  triggerClickSound();
                                }}
                                className="px-3.5 py-2 border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold rounded-xl disabled:opacity-30 disabled:cursor-not-allowed"
                                id="btn-prev-card"
                              >
                                ← Նախորդը
                              </button>

                              <div className="flex space-x-2">
                                <button
                                  onClick={() => {
                                    setG6Mastery(prev => ({ ...prev, [card.id]: false }));
                                    if (soundEnabled) playSound("error");
                                    // auto next
                                    if (g6Index < flashcardData.length - 1) {
                                      setTimeout(() => {
                                        setG6Index(prev => prev + 1);
                                        setG6Flipped(false);
                                      }, 300);
                                    } else {
                                      setSelectedGame(null);
                                    }
                                  }}
                                  className="px-4 py-2 bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 text-xs font-bold rounded-xl font-medium"
                                  id="btn-self-hard"
                                >
                                  Դժվար էր ⛔
                                </button>
                                <button
                                  onClick={() => {
                                    setG6Mastery(prev => ({ ...prev, [card.id]: true }));
                                    setScore(prev => prev + 10);
                                    if (soundEnabled) playSound("success");
                                    if (g6Index < flashcardData.length - 1) {
                                      setTimeout(() => {
                                        setG6Index(prev => prev + 1);
                                        setG6Flipped(false);
                                      }, 300);
                                    } else {
                                      if (soundEnabled) playSound("levelUp");
                                      setGamesPlayedTotal(prev => prev + 1);
                                      alert("Շնորհավորմ՜ սովորեցիք բոլոր մտապահման քարտերը:");
                                      setSelectedGame(null);
                                    }
                                  }}
                                  className="px-4 py-2 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-700 text-xs font-bold rounded-xl font-semibold"
                                  id="btn-self-easy"
                                >
                                  Հեշտ էր ✓
                                </button>
                              </div>

                              <button
                                disabled={g6Index === flashcardData.length - 1}
                                onClick={() => {
                                  setG6Index(prev => Math.min(flashcardData.length - 1, prev + 1));
                                  setG6Flipped(false);
                                  triggerClickSound();
                                }}
                                className="px-3.5 py-2 border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold rounded-xl disabled:opacity-30 disabled:cursor-not-allowed"
                                id="btn-next-card"
                              >
                                Հաջորդը →
                              </button>
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          )}

          {/* TAB 3: MILESTONES & ACHIEVEMENTS PANEL */}
          {activeTab === "progress" && (
            <motion.div
              key="progress"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
              className="max-w-4xl mx-auto p-4 md:p-8 w-full space-y-8"
            >
              <div className="grid gap-6 md:grid-cols-3">
                {/* Score Summary Box */}
                <div className="bg-white rounded-3xl border border-slate-100 p-6 text-center space-y-2 shadow-xs">
                  <Trophy className="w-10 h-10 text-yellow-500 mx-auto fill-yellow-100" />
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                    Ընդհանուր միավորներ
                  </h4>
                  <p className="text-3xl font-display font-extrabold text-slate-950">
                    {score}
                  </p>
                  <p className="text-[11px] text-slate-500 font-medium whitespace-nowrap">
                    Յուրաքանչյուր ճիշտ պատասխան տալիս է միավորներ
                  </p>
                </div>

                {/* Streak Box */}
                <div className="bg-white rounded-3xl border border-slate-100 p-6 text-center space-y-2 shadow-xs">
                  <Flame className="w-10 h-10 text-orange-500 mx-auto fill-orange-100" />
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                    Անընդմեջ Շարք
                  </h4>
                  <p className="text-3xl font-display font-extrabold text-slate-950">
                    {streak} <span className="text-lg text-slate-400 font-normal">միավոր</span>
                  </p>
                  <p className="text-[11px] text-slate-500 font-medium">
                    Շարունակեք անսխալ ճանապարհը
                  </p>
                </div>

                {/* Lessons Mastery Circle ratio */}
                <div className="bg-white rounded-3xl border border-slate-100 p-6 text-center space-y-2 shadow-xs">
                  <BookOpen className="w-10 h-10 text-indigo-600 mx-auto" />
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                    Յուրացված դասեր
                  </h4>
                  <p className="text-3xl font-display font-extrabold text-slate-950">
                    {Math.round((completedLessons.length / theorySections.length) * 100)}%
                  </p>
                  <p className="text-[11px] text-slate-500 font-medium">
                    {completedLessons.length} կարդացված դաս {theorySections.length}-ից
                  </p>
                </div>
              </div>

              {/* Achievements Badges list */}
              <div className="bg-white rounded-3xl border border-slate-100 p-6 md:p-8 space-y-6 shadow-xs">
                <header className="border-b border-slate-100 pb-4">
                  <h3 className="text-base font-display font-extrabold text-slate-900">
                    🏆 Իմ Նվաճումներն ու Բեյջերը
                  </h3>
                  <p className="text-xs text-slate-500">
                    Կատարեք ուսումնական առաջադրանքները՝ տվյալ պատվավոր բեյջերն ակտիվացնելու համար:
                  </p>
                </header>

                <div className="grid gap-4 md:grid-cols-2">
                  {achievements.map((ach) => (
                    <div
                      key={ach.id}
                      className={`p-4 rounded-2xl border flex items-center space-x-4 transition-all ${
                        ach.unlocked
                          ? "bg-slate-50/50 border-indigo-100"
                          : "bg-slate-50/20 border-slate-100 opacity-40 select-none"
                      }`}
                    >
                      <div className={`p-3 rounded-xl ${ach.unlocked ? "bg-white shadow-md animate-pulse" : "bg-slate-100 text-slate-400"}`}>
                        {ach.icon}
                      </div>
                      <div className="space-y-0.5">
                        <h4 className="text-sm font-bold text-slate-950 flex items-center gap-1">
                          {ach.title}
                          {ach.unlocked && <span className="text-[10px] bg-indigo-100 text-indigo-700 px-1.5 py-0.5 rounded-sm">✓ Unlocked</span>}
                        </h4>
                        <p className="text-xs text-slate-500 font-medium">
                          {ach.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Reset stats helper for convenience */}
              <div className="text-center">
                <button
                  onClick={() => {
                    const ok = confirm("Իսկապե՞ս ցանկանում եք զրոյացնել ձեր ամբողջ առաջընթացի տվյալները։");
                    if (ok) {
                      localStorage.clear();
                      setStreak(0);
                      setCompletedLessons([]);
                      setGamesPlayedTotal(0);
                      setScore(0);
                      if (soundEnabled) playSound("error");
                    }
                  }}
                  className="px-4 py-2 border border-rose-100 text-rose-600 hover:bg-rose-50 text-xs font-bold rounded-xl transition"
                  id="btn-reset-stats"
                >
                  Զրոյացնել առաջընթացը ⚠️
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  </div>
  );
}
