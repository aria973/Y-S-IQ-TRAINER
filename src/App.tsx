import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { questions } from './data/questions';
import type { Question, Difficulty, QuestionType } from './data/questions';
import {
  Brain, ChevronRight, ChevronLeft, Target, BookOpen,
  RotateCcw, CheckCircle2, Lightbulb, Zap, Home, Play,
  Award, Timer, Menu, X, Flame, GraduationCap, Bookmark,
  BookmarkCheck, Layers, Eye, BarChart3, Trophy,
  Shield, Sparkles
} from 'lucide-react';

type Page = 'home' | 'learn' | 'simulate' | 'quiz' | 'saved' | 'progress' | 'results';
interface UserProgress {
  completedLessons: string[];
  questionResults: Record<string, boolean>;
  quizScores: { mode: string; score: number; total: number; date: string }[];
  streak: number;
  lastStudyDate: string;
  totalCorrect: number;
  totalAttempted: number;
  savedQuestions: string[];
}

const loadProgress = (): UserProgress => {
  try {
    const saved = localStorage.getItem('yos-progress-v2');
    if (saved) return JSON.parse(saved);
  } catch { /* ignore */ }
  return {
    completedLessons: [], questionResults: {}, quizScores: [],
    streak: 0, lastStudyDate: '', totalCorrect: 0, totalAttempted: 0, savedQuestions: [],
  };
};

const saveProgress = (p: UserProgress) => localStorage.setItem('yos-progress-v2', JSON.stringify(p));

const updateStreak = (p: UserProgress): UserProgress => {
  const today = new Date().toISOString().split('T')[0];
  if (p.lastStudyDate === today) return p;
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
  return { ...p, streak: p.lastStudyDate === yesterday ? p.streak + 1 : 1, lastStudyDate: today };
};

const DIFF_ORDER: Difficulty[] = ['easy', 'medium', 'hard', 'super-hard'];
const DIFF_LABELS: Record<Difficulty, string> = {
  easy: 'Easy', medium: 'Medium', hard: 'Hard', 'super-hard': 'Super Hard',
};
const DIFF_COLORS: Record<Difficulty, string> = {
  easy: 'text-green-400 bg-green-500/10 border-green-500/30',
  medium: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/30',
  hard: 'text-orange-400 bg-orange-500/10 border-orange-500/30',
  'super-hard': 'text-red-400 bg-red-500/10 border-red-500/30',
};
const DIFF_GRADIENT: Record<Difficulty, string> = {
  easy: 'from-green-500/20 to-emerald-500/20 border-green-500/30',
  medium: 'from-yellow-500/20 to-amber-500/20 border-yellow-500/30',
  hard: 'from-orange-500/20 to-red-500/20 border-orange-500/30',
  'super-hard': 'from-red-500/20 to-pink-500/20 border-red-500/30',
};

const TYPE_CONFIG: Record<QuestionType, { label: string; icon: string; color: string }> = {
  series: { label: 'Number Series', icon: '🔢', color: 'text-blue-400' },
  'number-relation': { label: 'Number Relations', icon: '🔗', color: 'text-purple-400' },
  shape: { label: 'Shape Relations', icon: '🔷', color: 'text-cyan-400' },
};

const ProgressBar: React.FC<{ value: number; max: number; color?: string }> = ({ value, max, color = 'bg-indigo-500' }) => (
  <div className="w-full bg-gray-700/50 rounded-full h-2 overflow-hidden">
    <div className={`h-full rounded-full transition-all duration-500 ${color}`} style={{ width: `${max > 0 ? (value / max) * 100 : 0}%` }} />
  </div>
);

// ===== LEARN PAGE =====
const LearnPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [filter, setFilter] = useState<'all' | QuestionType>('all');
  const [search, setSearch] = useState('');
  const [openSection, setOpenSection] = useState<string | null>(null);

  const sections = [
    { id: 'techniques', title: 'Core Techniques', icon: '🧠', desc: 'Essential patterns for number series and relations', items: [
      { title: 'Arithmetic Progression', desc: 'Constant difference between terms. Always check first!', example: '3, 7, 11, 15 → +4 each time' },
      { title: 'Geometric Progression', desc: 'Constant ratio between terms. Numbers grow fast.', example: '2, 6, 18, 54 → ×3 each time' },
      { title: 'Differences of Differences', desc: 'When first diffs are not constant, check second diffs.', example: '2, 5, 10, 17 → diffs: 3,5,7 → 2nd diff: 2' },
      { title: 'Cross Operations (×n+k)', desc: 'Multiply then add. Very common in YÖS.', example: '×2+1: 3, 7, 15, 31, 63...' },
      { title: 'Power-Based (n²+k, n³+k)', desc: 'Terms near perfect squares or cubes.', example: 'n²+1: 2, 5, 10, 17, 26...' },
      { title: 'Fibonacci & Sum Patterns', desc: 'Each term = sum of previous terms.', example: '1, 1, 2, 3, 5, 8, 13...' },
      { title: 'Alternating Series', desc: 'Two patterns woven together. Split odd/even positions.', example: '2, 5, 4, 10, 6, 15 → odd: +2, even: +5' },
      { title: 'Prime Number Series', desc: 'Based on prime numbers or their operations.', example: '2, 3, 5, 7, 11, 13, 17...' },
      { title: 'Factorial Series', desc: 'Extremely fast growth: 1, 2, 6, 24, 120, 720...', example: 'n!+1: 2, 3, 7, 25, 121, 721...' },
    ]},
    { id: 'number-relations', title: 'Number Relations (Analogies)', icon: '🔗', desc: 'Find the relationship between number pairs', items: [
      { title: 'Square/Cube Relations', desc: 'a : a² :: b : ? or a : a³ :: b : ?', example: '3 : 9 :: 5 : 25 (squared)' },
      { title: 'Multiplication Relations', desc: 'a : a×k :: b : b×k', example: '4 : 12 :: 7 : 21 (×3)' },
      { title: 'Polynomial Relations', desc: 'a : f(a) :: b : f(b) where f is polynomial', example: 'n²+n: 4:20 :: 6:42' },
      { title: 'Exponential Relations', desc: 'a : aⁿ :: b : bⁿ', example: '2:16 :: 3:81 (n⁴)' },
      { title: 'Combined Operations', desc: 'Multiple operations: n³+n², n³-n, etc.', example: 'n³-n: 2:6 :: 4:60 :: 6:210' },
    ]},
    { id: 'shape-relations', title: 'Shape Relations', icon: '🔷', desc: 'Numbers in geometric shapes with hidden operations', items: [
      { title: 'Triangle Sum', desc: 'Three corners → center = sum of corners', example: '▲ 3, 5, 2 → 10 (3+5+2)' },
      { title: 'Triangle Product', desc: 'Three corners → center = product of corners', example: '■ 2, 3, 4 → 24 (2×3×4)' },
      { title: 'Circle Sum/Product', desc: 'Four numbers → center = sum or product', example: '● 3, 5, 7, 2 → 17 (sum)' },
      { title: 'ab+bc+ca Pattern', desc: 'Triangle: center = ab+bc+ca (very common)', example: '4,3,5 → 12+15+20=47' },
      { title: 'Sum of Squares', desc: 'Center = a²+b²+c²+d²', example: '1,3,5,7 → 1+9+25+49=84' },
      { title: 'Mixed Operations', desc: 'Combinations: (a+b)×c, a²+b², a×b²+c, etc.', example: '▲ 5,3,4 → 5×3²+4²=61' },
    ]},
    { id: 'out-of-box', title: 'Out-of-the-Box Thinking', icon: '💡', desc: 'Unusual patterns that require creative thinking', items: [
      { title: 'Digit Sum/Products', desc: 'Sum or product of individual digits', example: '23, 5 (2+3), 37, 10 (3+7)...' },
      { title: 'Number Reversal', desc: 'Reverse the digits of each number', example: '25, 52, 38, 83...' },
      { title: 'nⁿ Pattern', desc: 'Each term is n raised to itself', example: '1¹=1, 2²=4, 3³=27, 4⁴=256...' },
      { title: 'Product of Odds', desc: 'Multiply consecutive odd numbers', example: '1, 1×3=3, 3×5=15, 15×7=105...' },
      { title: 'Clock Patterns', desc: 'Numbers behave modulo 12 or 60', example: '12, 3, 6, 9, 12, 3...' },
    ]},
  ];

  const filteredSections = sections.filter(s => {
    if (filter !== 'all') {
      if (s.id === 'techniques' && filter !== 'series') return false;
      if ((s.id === 'out-of-box' || s.id === 'techniques') && filter === 'number-relation') return false;
      if ((s.id === 'out-of-box' || s.id === 'techniques') && filter === 'shape') return false;
      if (s.id === 'number-relations' && filter !== 'number-relation') return false;
      if (s.id === 'shape-relations' && filter !== 'shape') return false;
    }
    if (search) {
      const s2 = search.toLowerCase();
      return s.items.some(i => i.title.toLowerCase().includes(s2) || i.desc.toLowerCase().includes(s2));
    }
    return true;
  });

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex items-center gap-4">
        <button onClick={onBack} className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors">
          <ChevronLeft size={20} className="text-white" />
        </button>
        <div>
          <h2 className="text-2xl font-black text-white">Learn Techniques</h2>
          <p className="text-gray-400 text-sm">Master every YÖS IQ pattern</p>
        </div>
      </div>

      <div className="flex gap-2 flex-wrap">
        {[{ key: 'all', label: 'All', icon: '📚' }, { key: 'series', label: 'Series', icon: '🔢' }, { key: 'number-relation', label: 'Relations', icon: '🔗' }, { key: 'shape', label: 'Shapes', icon: '🔷' }].map(f => (
          <button key={f.key} onClick={() => setFilter(f.key as typeof filter)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${filter === f.key ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/25' : 'bg-gray-800 text-gray-400 hover:text-white hover:bg-gray-700'}`}>
            {f.icon} {f.label}
          </button>
        ))}
      </div>

      <input type="text" placeholder="Search techniques..." value={search} onChange={e => setSearch(e.target.value)}
        className="w-full bg-gray-800/50 border border-gray-700/50 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50" />

      {filteredSections.map(section => (
        <div key={section.id} className="bg-gray-800/30 border border-gray-700/30 rounded-xl overflow-hidden">
          <button onClick={() => setOpenSection(openSection === section.id ? null : section.id)}
            className="w-full p-4 text-left flex items-center justify-between hover:bg-gray-800/50 transition-colors">
            <div className="flex items-center gap-3">
              <span className="text-2xl">{section.icon}</span>
              <div>
                <h3 className="text-white font-bold">{section.title}</h3>
                <p className="text-gray-400 text-xs">{section.desc}</p>
              </div>
            </div>
            <ChevronRight size={16} className={`text-gray-500 transition-transform ${openSection === section.id ? 'rotate-90' : ''}`} />
          </button>
          {openSection === section.id && (
            <div className="px-4 pb-4 space-y-2 animate-fadeIn">
              {section.items.map((item, i) => (
                <div key={i} className="bg-gray-800/50 rounded-lg p-3">
                  <h4 className="text-indigo-300 font-medium text-sm">{item.title}</h4>
                  <p className="text-gray-400 text-xs mt-1">{item.desc}</p>
                  <div className="mt-2 bg-gray-900/50 rounded px-3 py-2 font-mono text-xs text-green-400">{item.example}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

// ===== SIMULATION PAGE =====
const SimulationPage: React.FC<{
  onBack: () => void;
  onUpdateProgress: (questionId: string, correct: boolean) => void;
  onFinish: (score: number, total: number, mode: string) => void;
  isSaved: (id: string) => boolean;
  onToggleSave: (id: string) => void;
}> = ({ onBack, onUpdateProgress, onFinish, isSaved, onToggleSave }) => {
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty | null>(null);
  const [simQuestions, setSimQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const questionStartTime = useRef(Date.now());

  useEffect(() => {
    if (!isRunning || timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft(t => { if (t <= 1) { setIsRunning(false); return 0; } return t - 1; });
    }, 1000);
    return () => clearInterval(timer);
  }, [isRunning, timeLeft]);

  const startSimulation = (diff: Difficulty) => {
    setSelectedDifficulty(diff);
    const count = diff === 'easy' ? 10 : diff === 'medium' ? 12 : diff === 'hard' ? 15 : 20;
    const time = diff === 'easy' ? 600 : diff === 'medium' ? 900 : diff === 'hard' ? 1200 : 1500;
    const pool = questions.filter(q => q.difficulty === diff).sort(() => Math.random() - 0.5).slice(0, count);
    if (pool.length < count) {
      const extra = questions.filter(q => q.difficulty !== diff).sort(() => Math.random() - 0.5).slice(0, count - pool.length);
      pool.push(...extra);
    }
    setSimQuestions(pool);
    setCurrentIndex(0); setScore(0); setTimeLeft(time); setIsRunning(true);
    setSelectedAnswer(null); setShowExplanation(false);
    questionStartTime.current = Date.now();
  };

  const current = simQuestions[currentIndex];

  const handleAnswer = (idx: number) => {
    if (showExplanation) return;
    setSelectedAnswer(idx); setShowExplanation(true);
    const correct = idx === current.correctIndex;
    if (correct) setScore(s => s + 1);
    onUpdateProgress(current.id, correct);
  };

  const nextQuestion = () => {
    setCurrentIndex(i => i + 1); setSelectedAnswer(null); setShowExplanation(false);
    questionStartTime.current = Date.now();
  };

  const finishSimulation = () => {
    setIsRunning(false);
    if (selectedDifficulty) onFinish(score, simQuestions.length, `sim-${selectedDifficulty}`);
  };

  if (!selectedDifficulty) {
    return (
      <div className="space-y-6 animate-fadeIn">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors"><ChevronLeft size={20} className="text-white" /></button>
          <div>
            <h2 className="text-2xl font-black text-white">YÖS IQ Simulation</h2>
            <p className="text-gray-400 text-sm">Real exam-style questions in 4 difficulty levels</p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2"><Shield size={18} className="text-indigo-400" /><h3 className="text-indigo-400 font-bold">How it works</h3></div>
          <p className="text-gray-300 text-sm">Each level has questions from all 3 types: Number Series, Number Relations, and Shape Relations. Questions get progressively harder within each level.</p>
        </div>

        <div className="grid gap-4">
          {(DIFF_ORDER.map(diff => {
            const total = questions.filter(q => q.difficulty === diff).length;
            const configs = [
              { d: 'easy' as Difficulty, count: 10, time: '10 min', icon: '🟢', desc: 'Basic patterns — build your foundation' },
              { d: 'medium' as Difficulty, count: 12, time: '15 min', desc: 'Mixed patterns — practice recognition' },
              { d: 'hard' as Difficulty, count: 15, time: '20 min', desc: 'Complex patterns — sharpen your skills' },
              { d: 'super-hard' as Difficulty, count: 20, time: '25 min', desc: 'Expert level — master everything' },
            ];
            const cfg = configs.find(c => c.d === diff)!;
            return (
              <button key={diff} onClick={() => startSimulation(diff)}
                className={`bg-gradient-to-br ${DIFF_GRADIENT[diff]} border rounded-xl p-5 text-left hover:scale-[1.01] transition-all`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{cfg.icon}</span>
                    <div>
                      <h3 className="text-white font-bold text-lg">{DIFF_LABELS[diff]}</h3>
                      <p className="text-gray-400 text-sm">{cfg.desc}</p>
                    </div>
                  </div>
                  <ChevronRight size={20} className="text-gray-500" />
                </div>
                <div className="flex gap-4 mt-3 text-xs text-gray-400">
                  <span className="flex items-center gap-1"><Layers size={12} /> {cfg.count} questions</span>
                  <span className="flex items-center gap-1"><Timer size={12} /> {cfg.time}</span>
                  <span className="flex items-center gap-1"><Eye size={12} /> {total} available</span>
                </div>
                <div className="flex gap-2 mt-2">
                  <span className="text-xs bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded">Series</span>
                  <span className="text-xs bg-purple-500/20 text-purple-400 px-2 py-0.5 rounded">Relations</span>
                  <span className="text-xs bg-cyan-500/20 text-cyan-400 px-2 py-0.5 rounded">Shapes</span>
                </div>
              </button>
            );
          }))}
        </div>
      </div>
    );
  }

  if (!current) return null;
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const typeConf = TYPE_CONFIG[current.type];

  return (
    <div className="space-y-4 animate-fadeIn">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => { setIsRunning(false); onBack(); }} className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors"><X size={20} className="text-white" /></button>
          <div>
            <h2 className="text-lg font-bold text-white">{DIFF_LABELS[selectedDifficulty]} Simulation</h2>
            <p className="text-gray-400 text-xs">Q{currentIndex + 1}/{simQuestions.length}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => onToggleSave(current.id)} className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors">
            {isSaved(current.id) ? <BookmarkCheck size={18} className="text-yellow-400" /> : <Bookmark size={18} className="text-gray-400" />}
          </button>
          {isRunning && (
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg ${timeLeft < 60 ? 'bg-red-500/20 text-red-400' : 'bg-gray-800 text-gray-300'}`}>
              <Timer size={14} />
              <span className="font-mono font-bold text-sm">{minutes}:{seconds.toString().padStart(2, '0')}</span>
            </div>
          )}
          <div className="text-green-400 font-bold text-sm">{score}/{currentIndex + (showExplanation ? 1 : 0)}</div>
        </div>
      </div>

      <ProgressBar value={currentIndex + 1} max={simQuestions.length} color="bg-indigo-500" />

      {/* Question type indicator */}
      <div className="flex gap-2 items-center">
        <span className="text-xs bg-gray-800 text-gray-400 px-2 py-1 rounded-full border border-gray-700">{typeConf.icon} {typeConf.label}</span>
        <span className={`text-xs px-2 py-1 rounded-full border ${DIFF_COLORS[current.difficulty]}`}>{DIFF_LABELS[current.difficulty]}</span>
      </div>

      <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-6 md:p-8">
        <h3 className="text-white text-lg md:text-xl font-bold mb-6 leading-relaxed">{current.question}</h3>
        <div className="grid grid-cols-2 gap-3">
          {current.options.map((opt, i) => {
            let cls = 'bg-gray-700/50 border-gray-600/50 text-white hover:border-indigo-500/50 hover:bg-gray-700';
            if (showExplanation) {
              if (i === current.correctIndex) cls = 'bg-green-500/20 border-green-500/50 text-green-400';
              else if (i === selectedAnswer) cls = 'bg-red-500/20 border-red-500/50 text-red-400';
              else cls = 'bg-gray-700/30 border-gray-700/30 text-gray-500';
            }
            return (
              <button key={i} onClick={() => handleAnswer(i)} disabled={showExplanation}
                className={`p-4 rounded-xl border font-mono text-lg transition-all ${cls}`}>
                <span className="text-gray-500 mr-2">{String.fromCharCode(65 + i)}.</span>{opt}
              </button>
            );
          })}
        </div>
        {showExplanation && (
          <div className="mt-4 bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 animate-fadeIn">
            <div className="flex items-center gap-2 mb-1"><Lightbulb size={14} className="text-blue-400" /><span className="text-blue-400 font-bold text-xs">Explanation</span></div>
            <p className="text-gray-300 text-sm">{current.explanation}</p>
          </div>
        )}
        <div className="flex justify-between mt-4">
          <button onClick={() => { setCurrentIndex(i => Math.max(0, i - 1)); setSelectedAnswer(null); setShowExplanation(false); }}
            disabled={currentIndex === 0}
            className="px-4 py-2 rounded-lg bg-gray-700 text-gray-300 disabled:opacity-30 hover:bg-gray-600 transition-colors flex items-center gap-1"><ChevronLeft size={14} /> Prev</button>
          {currentIndex < simQuestions.length - 1 ? (
            <button onClick={nextQuestion} disabled={!showExplanation}
              className="px-4 py-2 rounded-lg bg-indigo-500 text-white disabled:opacity-30 hover:bg-indigo-600 transition-colors flex items-center gap-1">Next <ChevronRight size={14} /></button>
          ) : (
            <button onClick={finishSimulation} className="px-6 py-2 rounded-lg bg-green-500 text-white hover:bg-green-600 transition-colors flex items-center gap-2"><Trophy size={14} /> Finish</button>
          )}
        </div>
      </div>
    </div>
  );
};

// ===== SAVED QUESTIONS PAGE =====
const SavedQuestionsPage: React.FC<{
  onBack: () => void;
  savedIds: string[];
  onRemove: (id: string) => void;
  onUpdateProgress: (questionId: string, correct: boolean) => void;
}> = ({ onBack, savedIds, onRemove, onUpdateProgress }) => {
  const savedQuestionsList = useMemo(() => questions.filter(q => savedIds.includes(q.id)), [savedIds]);
  const [reviewMode, setReviewMode] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [reviewScore, setReviewScore] = useState(0);

  if (reviewMode && savedQuestionsList.length > 0) {
    const current = savedQuestionsList[currentIndex];
    if (!current) return null;
    const typeConf = TYPE_CONFIG[current.type];

    return (
      <div className="space-y-4 animate-fadeIn">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => { setReviewMode(false); setCurrentIndex(0); setReviewScore(0); }} className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors"><ChevronLeft size={20} className="text-white" /></button>
            <div>
              <h2 className="text-lg font-bold text-white">Review Saved Questions</h2>
              <p className="text-gray-400 text-xs">Q{currentIndex + 1}/{savedQuestionsList.length}</p>
            </div>
          </div>
          <div className="text-green-400 font-bold text-sm">{reviewScore}/{currentIndex + (showExplanation ? 1 : 0)}</div>
        </div>

        <ProgressBar value={currentIndex + 1} max={savedQuestionsList.length} color="bg-yellow-500" />

        <div className="flex gap-2">
          <span className="text-xs bg-gray-800 text-gray-400 px-2 py-1 rounded-full border border-gray-700">{typeConf.icon} {typeConf.label}</span>
          <span className={`text-xs px-2 py-1 rounded-full border ${DIFF_COLORS[current.difficulty]}`}>{DIFF_LABELS[current.difficulty]}</span>
        </div>

        <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-6">
          <h3 className="text-white text-lg font-bold mb-6">{current.question}</h3>
          <div className="grid grid-cols-2 gap-3">
            {current.options.map((opt, i) => {
              let cls = 'bg-gray-700/50 border-gray-600/50 text-white hover:border-indigo-500/50';
              if (showExplanation) {
                if (i === current.correctIndex) cls = 'bg-green-500/20 border-green-500/50 text-green-400';
                else if (i === selectedAnswer) cls = 'bg-red-500/20 border-red-500/50 text-red-400';
                else cls = 'bg-gray-700/30 border-gray-700/30 text-gray-500';
              }
              return (
                <button key={i} onClick={() => { setSelectedAnswer(i); setShowExplanation(true); const c = i === current.correctIndex; if (c) setReviewScore(s => s + 1); onUpdateProgress(current.id, c); }}
                  disabled={showExplanation} className={`p-4 rounded-xl border font-mono transition-all ${cls}`}>
                  {String.fromCharCode(65 + i)}. {opt}
                </button>
              );
            })}
          </div>
          {showExplanation && (
            <div className="mt-4 bg-blue-500/10 border border-blue-500/20 rounded-xl p-4">
              <p className="text-gray-300 text-sm">{current.explanation}</p>
            </div>
          )}
          <div className="flex justify-between mt-4">
            <button onClick={() => { setCurrentIndex(i => Math.max(0, i - 1)); setSelectedAnswer(null); setShowExplanation(false); }} disabled={currentIndex === 0}
              className="px-4 py-2 rounded-lg bg-gray-700 text-gray-300 disabled:opacity-30 flex items-center gap-1"><ChevronLeft size={14} /> Prev</button>
            {currentIndex < savedQuestionsList.length - 1 ? (
              <button onClick={() => { setCurrentIndex(i => i + 1); setSelectedAnswer(null); setShowExplanation(false); }} disabled={!showExplanation}
                className="px-4 py-2 rounded-lg bg-indigo-500 text-white disabled:opacity-30 flex items-center gap-1">Next <ChevronRight size={14} /></button>
            ) : (
              <button onClick={() => { setReviewMode(false); setReviewScore(0); setCurrentIndex(0); }} className="px-4 py-2 rounded-lg bg-green-500 text-white flex items-center gap-1"><CheckCircle2 size={14} /> Done ({reviewScore}/{savedQuestionsList.length})</button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex items-center gap-4">
        <button onClick={onBack} className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors"><ChevronLeft size={20} className="text-white" /></button>
        <div>
          <h2 className="text-2xl font-black text-white flex items-center gap-2"><BookmarkCheck size={24} className="text-yellow-400" /> Saved Questions</h2>
          <p className="text-gray-400 text-sm">{savedQuestionsList.length} questions saved for review</p>
        </div>
      </div>

      {savedQuestionsList.length > 0 && (
        <button onClick={() => { setReviewMode(true); setCurrentIndex(0); setReviewScore(0); }}
          className="w-full bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 rounded-xl p-4 text-left hover:from-yellow-500/30 transition-all flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Play size={20} className="text-yellow-400" />
            <div>
              <h3 className="text-yellow-400 font-bold">Review All Saved</h3>
              <p className="text-gray-400 text-xs">Practice your saved questions with scoring</p>
            </div>
          </div>
          <ChevronRight size={16} className="text-gray-500" />
        </button>
      )}

      {savedQuestionsList.length === 0 ? (
        <div className="text-center py-16">
          <Bookmark size={64} className="mx-auto text-gray-600 mb-4" />
          <h3 className="text-white font-bold text-lg mb-2">No Saved Questions</h3>
          <p className="text-gray-400 text-sm">Bookmark questions during practice or simulation to review them here.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {savedQuestionsList.map((q) => {
            const typeConf = TYPE_CONFIG[q.type];
            return (
              <div key={q.id} className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex gap-2">
                    <span className={`text-xs px-2 py-0.5 rounded-full border ${DIFF_COLORS[q.difficulty]}`}>{DIFF_LABELS[q.difficulty]}</span>
                    <span className="text-xs bg-gray-700 text-gray-400 px-2 py-0.5 rounded-full">{typeConf.icon} {typeConf.label}</span>
                  </div>
                  <button onClick={() => onRemove(q.id)} className="text-gray-500 hover:text-red-400 transition-colors p-1">
                    <X size={16} />
                  </button>
                </div>
                <p className="text-white font-mono text-sm">{q.question}</p>
                <div className="mt-2 bg-gray-900/50 rounded px-3 py-2 text-xs text-green-400">{q.explanation}</div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

// ===== MAIN APP =====
export default function App() {
  const [page, setPage] = useState<Page>('home');
  const [progress, setProgress] = useState<UserProgress>(loadProgress);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [quizResult, setQuizResult] = useState<{ score: number; total: number; mode: string } | null>(null);

  useEffect(() => { saveProgress(progress); }, [progress]);

  const updateProgress = useCallback((questionId: string, correct: boolean) => {
    setProgress(prev => {
      const updated = { ...prev };
      updated.questionResults = { ...prev.questionResults, [questionId]: correct };
      if (correct) updated.totalCorrect = prev.totalCorrect + 1;
      updated.totalAttempted = prev.totalAttempted + 1;
      return updateStreak(updated);
    });
  }, []);

  const toggleSave = useCallback((id: string) => {
    setProgress(prev => {
      const exists = prev.savedQuestions.includes(id);
      return { ...prev, savedQuestions: exists ? prev.savedQuestions.filter(s => s !== id) : [...prev.savedQuestions, id] };
    });
  }, []);

  const isSaved = useCallback((id: string) => progress.savedQuestions.includes(id), [progress.savedQuestions]);

  const finishQuiz = useCallback((score: number, total: number, mode: string) => {
    setProgress(prev => ({
      ...updateStreak(prev),
      quizScores: [...prev.quizScores, { mode, score, total, date: new Date().toLocaleDateString() }],
    }));
    setQuizResult({ score, total, mode });
    setPage('results');
  }, []);

  const overallPct = progress.totalAttempted > 0 ? Math.round((progress.totalCorrect / progress.totalAttempted) * 100) : 0;

  const navItems: { key: Page; icon: React.ReactNode; label: string }[] = [
    { key: 'home', icon: <Home size={18} />, label: 'Home' },
    { key: 'learn', icon: <BookOpen size={18} />, label: 'Learn' },
    { key: 'simulate', icon: <Zap size={18} />, label: 'Simulate' },
    { key: 'saved', icon: <Bookmark size={18} />, label: 'Saved' },
    { key: 'progress', icon: <BarChart3 size={18} />, label: 'Stats' },
  ];

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <style>{`@keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } } .animate-fadeIn { animation: fadeIn 0.3s ease-out; }`}</style>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-gray-950/90 backdrop-blur-xl border-b border-gray-800/50">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <button onClick={() => { setPage('home'); setQuizResult(null); }} className="flex items-center gap-2">
            <div className="bg-gradient-to-br from-indigo-500 to-purple-500 w-8 h-8 rounded-lg flex items-center justify-center"><Brain size={18} className="text-white" /></div>
            <span className="font-black text-lg hidden sm:inline">YÖS IQ Master</span>
          </button>
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map(item => (
              <button key={item.key} onClick={() => { setPage(item.key); setQuizResult(null); }}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium flex items-center gap-1.5 transition-all ${page === item.key ? 'bg-indigo-500/20 text-indigo-400' : 'text-gray-400 hover:text-white hover:bg-gray-800'}`}>
                {item.icon}{item.label}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            {progress.streak > 0 && <span className="flex items-center gap-1 text-orange-400 text-sm font-bold bg-orange-500/10 px-2 py-1 rounded-lg"><Flame size={14} />{progress.streak}</span>}
            <button onClick={() => setShowMobileMenu(!showMobileMenu)} className="md:hidden p-2 rounded-lg bg-gray-800 hover:bg-gray-700">
              {showMobileMenu ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
        {showMobileMenu && (
          <div className="md:hidden border-t border-gray-800/50 bg-gray-950/95 backdrop-blur-xl animate-fadeIn">
            <div className="max-w-4xl mx-auto px-4 py-2">
              {navItems.map(item => (
                <button key={item.key} onClick={() => { setPage(item.key); setQuizResult(null); setShowMobileMenu(false); }}
                  className={`w-full px-3 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2 ${page === item.key ? 'bg-indigo-500/20 text-indigo-400' : 'text-gray-400 hover:text-white'}`}>
                  {item.icon}{item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Results Page */}
      {page === 'results' && quizResult ? (
        <main className="max-w-4xl mx-auto px-4 py-6 pb-20">
          <div className="text-center py-8">
            <div className="text-6xl mb-4">{quizResult.score / quizResult.total >= 0.9 ? '🏆' : quizResult.score / quizResult.total >= 0.7 ? '⭐' : quizResult.score / quizResult.total >= 0.5 ? '👍' : '💪'}</div>
            <h2 className="text-3xl font-black text-white mb-2">
              {quizResult.score / quizResult.total >= 0.9 ? 'Excellent!' : quizResult.score / quizResult.total >= 0.7 ? 'Great Job!' : quizResult.score / quizResult.total >= 0.5 ? 'Good Effort!' : 'Keep Practicing!'}
            </h2>
            <p className="text-gray-400">{quizResult.mode.replace('sim-', '').replace(/-/g, ' ')} Results</p>
          </div>
          <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-8 text-center">
            <div className="relative w-40 h-40 mx-auto mb-6">
              <svg className="w-40 h-40 transform -rotate-90" viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="54" stroke="currentColor" strokeWidth="8" fill="none" className="text-gray-700" />
                <circle cx="60" cy="60" r="54" stroke="currentColor" strokeWidth="8" fill="none"
                  className={(quizResult.score / quizResult.total) >= 0.7 ? 'text-green-500' : (quizResult.score / quizResult.total) >= 0.5 ? 'text-yellow-500' : 'text-red-500'}
                  strokeDasharray={`${((quizResult.score / quizResult.total) * 339.292)} 339.292`} strokeLinecap="round" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-black text-white">{Math.round((quizResult.score / quizResult.total) * 100)}%</span>
                <span className="text-sm text-gray-400">{quizResult.score}/{quizResult.total}</span>
              </div>
            </div>
            <div className="flex gap-3 justify-center">
              <button onClick={() => { setPage('simulate'); setQuizResult(null); }} className="px-6 py-3 rounded-xl bg-indigo-500 text-white font-bold flex items-center gap-2 hover:bg-indigo-600"><RotateCcw size={16} /> Retry</button>
              <button onClick={() => { setPage('home'); setQuizResult(null); }} className="px-6 py-3 rounded-xl bg-gray-700 text-white font-bold flex items-center gap-2 hover:bg-gray-600"><Home size={16} /> Home</button>
            </div>
          </div>
        </main>
      ) : (
        <main className="max-w-4xl mx-auto px-4 py-6 pb-20 md:pb-8">
          {/* HOME */}
          {page === 'home' && (
            <div className="space-y-8 animate-fadeIn">
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 p-8 md:p-10">
                <div className="absolute inset-0 bg-black/20" />
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-3"><GraduationCap size={28} className="text-yellow-300" /><span className="text-yellow-300 font-bold text-xs tracking-widest uppercase">YÖS IQ MASTER 2026</span></div>
                  <h1 className="text-3xl md:text-4xl font-black text-white mb-3">Master Every<br /><span className="text-yellow-300">IQ Question Type</span></h1>
                  <p className="text-white/80 max-w-lg mb-5">Number Series • Number Relations • Shape Relations — 4 difficulty levels, save & review system, real YÖS simulation.</p>
                  <div className="flex flex-wrap gap-3">
                    <button onClick={() => setPage('simulate')} className="bg-white text-gray-900 px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 hover:bg-gray-100"><Play size={16} /> Start Simulation</button>
                    <button onClick={() => setPage('learn')} className="bg-white/20 text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 hover:bg-white/30 border border-white/30"><BookOpen size={16} /> Learn</button>
                  </div>
                </div>
                <div className="absolute -right-8 -bottom-8 text-white/5"><Brain size={200} /></div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  { icon: <Flame className="text-orange-400" size={20} />, label: 'Day Streak', value: progress.streak },
                  { icon: <Target className="text-blue-400" size={20} />, label: 'Accuracy', value: `${overallPct}%` },
                  { icon: <Award className="text-purple-400" size={20} />, label: 'Questions', value: progress.totalAttempted },
                  { icon: <Bookmark className="text-yellow-400" size={20} />, label: 'Saved', value: progress.savedQuestions.length },
                ].map((s, i) => (
                  <div key={i} className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-4 text-center">
                    <div className="flex justify-center mb-1">{s.icon}</div>
                    <div className="text-xl font-black text-white">{s.value}</div>
                    <div className="text-xs text-gray-400">{s.label}</div>
                  </div>
                ))}
              </div>

              {/* Question Types */}
              <div>
                <h3 className="text-white font-bold text-lg mb-3 flex items-center gap-2"><Layers size={18} className="text-indigo-400" /> Question Types</h3>
                <div className="grid md:grid-cols-3 gap-3">
                  <div className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/20 rounded-xl p-5">
                    <span className="text-3xl">🔢</span>
                    <h4 className="text-white font-bold mt-2">Number Series</h4>
                    <p className="text-gray-400 text-xs mt-1">Arithmetic, geometric, Fibonacci, power-based, cross operations, and more patterns.</p>
                    <div className="text-blue-400 text-xs mt-2">{questions.filter(q => q.type === 'series').length} questions</div>
                  </div>
                  <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/20 rounded-xl p-5">
                    <span className="text-3xl">🔗</span>
                    <h4 className="text-white font-bold mt-2">Number Relations</h4>
                    <p className="text-gray-400 text-xs mt-1">Analogies: find the relationship between pairs like 3:9 :: 5:?</p>
                    <div className="text-purple-400 text-xs mt-2">{questions.filter(q => q.type === 'number-relation').length} questions</div>
                  </div>
                  <div className="bg-gradient-to-br from-cyan-500/10 to-teal-500/10 border border-cyan-500/20 rounded-xl p-5">
                    <span className="text-3xl">🔷</span>
                    <h4 className="text-white font-bold mt-2">Shape Relations</h4>
                    <p className="text-gray-400 text-xs mt-1">Numbers in triangles, circles, squares with hidden operations at vertices.</p>
                    <div className="text-cyan-400 text-xs mt-2">{questions.filter(q => q.type === 'shape').length} questions</div>
                  </div>
                </div>
              </div>

              {/* Difficulty Levels */}
              <div>
                <h3 className="text-white font-bold text-lg mb-3 flex items-center gap-2"><Sparkles size={18} className="text-yellow-400" /> Difficulty Levels</h3>
                <div className="grid md:grid-cols-4 gap-3">
                  {DIFF_ORDER.map(diff => (
                    <button key={diff} onClick={() => setPage('simulate')}
                      className={`bg-gradient-to-br ${DIFF_GRADIENT[diff]} border rounded-xl p-4 text-left hover:scale-[1.02] transition-all`}>
                      <h4 className="text-white font-bold text-sm">{DIFF_LABELS[diff]}</h4>
                      <p className="text-gray-400 text-xs mt-1">{questions.filter(q => q.difficulty === diff).length} questions</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Tips */}
              <div className="bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20 rounded-xl p-5">
                <div className="flex items-center gap-2 mb-3"><Lightbulb className="text-amber-400" size={18} /><h3 className="text-amber-400 font-bold">YÖS Exam Strategy</h3></div>
                <div className="grid md:grid-cols-2 gap-2 text-sm text-gray-300">
                  {['Always check differences first in number series', 'For analogies, find f(a)=b then compute f(c)', 'In shapes, try sum/product/squares of corners', 'Memorize squares 1-20, cubes 1-10, primes to 50', 'Separate odd/even positions for alternating series', 'When standard patterns fail, try digit operations', 'Bookmark good questions to review later', 'Practice under time pressure for real exam prep'].map((tip, i) => (
                    <div key={i} className="flex gap-2 items-start"><span className="text-amber-400 mt-0.5">{i + 1}.</span>{tip}</div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* LEARN */}
          {page === 'learn' && <LearnPage onBack={() => setPage('home')} />}

          {/* SIMULATE */}
          {page === 'simulate' && (
            <SimulationPage
              onBack={() => setPage('home')}
              onUpdateProgress={updateProgress}
              onFinish={(score, total, mode) => finishQuiz(score, total, mode)}
              isSaved={isSaved}
              onToggleSave={toggleSave}
            />
          )}

          {/* SAVED */}
          {page === 'saved' && (
            <SavedQuestionsPage
              onBack={() => setPage('home')}
              savedIds={progress.savedQuestions}
              onRemove={(id) => setProgress(p => ({ ...p, savedQuestions: p.savedQuestions.filter(s => s !== id) }))}
              onUpdateProgress={updateProgress}
            />
          )}

          {/* PROGRESS */}
          {page === 'progress' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex items-center gap-4">
                <button onClick={() => setPage('home')} className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700"><ChevronLeft size={20} className="text-white" /></button>
                <div>
                  <h2 className="text-2xl font-black text-white">Your Progress</h2>
                  <p className="text-gray-400 text-sm">Track your learning journey</p>
                </div>
              </div>

              <div className="bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 rounded-xl p-6">
                <div className="flex items-center gap-2 mb-4"><BarChart3 size={20} className="text-indigo-400" /><h3 className="text-white font-bold">Overall Performance</h3></div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div><div className="text-2xl font-black text-white">{overallPct}%</div><div className="text-gray-400 text-xs">Accuracy</div></div>
                  <div><div className="text-2xl font-black text-white">{progress.totalAttempted}</div><div className="text-gray-400 text-xs">Attempted</div></div>
                  <div><div className="text-2xl font-black text-white">{progress.totalCorrect}</div><div className="text-gray-400 text-xs">Correct</div></div>
                  <div><div className="text-2xl font-black text-white">{progress.streak}🔥</div><div className="text-gray-400 text-xs">Streak</div></div>
                </div>
              </div>

              {/* Stats by Type */}
              <div>
                <h3 className="text-white font-bold mb-3 flex items-center gap-2"><Layers size={16} className="text-blue-400" /> By Question Type</h3>
                {(['series', 'number-relation', 'shape'] as QuestionType[]).map(type => {
                  const tq = questions.filter(q => q.type === type);
                  const done = tq.filter(q => progress.questionResults[q.id] !== undefined);
                  const correct = tq.filter(q => progress.questionResults[q.id] === true);
                  const tc = TYPE_CONFIG[type];
                  const pct = done.length > 0 ? Math.round((correct.length / done.length) * 100) : 0;
                  return (
                    <div key={type} className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-4 mb-2">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2"><span>{tc.icon}</span><span className="text-white font-medium text-sm">{tc.label}</span></div>
                        <span className={`text-sm font-bold ${pct >= 70 ? 'text-green-400' : pct > 0 ? 'text-yellow-400' : 'text-gray-500'}`}>{done.length > 0 ? `${pct}%` : '—'}</span>
                      </div>
                      <ProgressBar value={correct.length} max={tq.length} color={pct >= 70 ? 'bg-green-500' : pct > 0 ? 'bg-yellow-500' : 'bg-gray-600'} />
                      <div className="flex justify-between text-xs text-gray-500 mt-1"><span>{correct.length}/{tq.length} correct</span><span>{done.length}/{tq.length} attempted</span></div>
                    </div>
                  );
                })}
              </div>

              {/* Stats by Difficulty */}
              <div>
                <h3 className="text-white font-bold mb-3 flex items-center gap-2"><Target size={16} className="text-orange-400" /> By Difficulty</h3>
                {DIFF_ORDER.map(diff => {
                  const tq = questions.filter(q => q.difficulty === diff);
                  const done = tq.filter(q => progress.questionResults[q.id] !== undefined);
                  const correct = tq.filter(q => progress.questionResults[q.id] === true);
                  const pct = done.length > 0 ? Math.round((correct.length / done.length) * 100) : 0;
                  return (
                    <div key={diff} className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-4 mb-2">
                      <div className="flex items-center justify-between mb-2">
                        <span className={`text-xs px-2 py-0.5 rounded-full border ${DIFF_COLORS[diff]}`}>{DIFF_LABELS[diff]}</span>
                        <span className={`text-sm font-bold ${pct >= 70 ? 'text-green-400' : pct > 0 ? 'text-yellow-400' : 'text-gray-500'}`}>{done.length > 0 ? `${pct}%` : '—'}</span>
                      </div>
                      <ProgressBar value={correct.length} max={tq.length} color={pct >= 70 ? 'bg-green-500' : pct > 0 ? 'bg-yellow-500' : 'bg-gray-600'} />
                      <div className="flex justify-between text-xs text-gray-500 mt-1"><span>{correct.length}/{tq.length} correct</span><span>{done.length}/{tq.length} attempted</span></div>
                    </div>
                  );
                })}
              </div>

              {/* Quiz History */}
              {progress.quizScores.length > 0 && (
                <div>
                  <h3 className="text-white font-bold mb-3 flex items-center gap-2"><Award size={16} className="text-purple-400" /> Quiz History</h3>
                  {progress.quizScores.slice(-10).reverse().map((qs, i) => (
                    <div key={i} className="bg-gray-800/30 border border-gray-700/30 rounded-lg p-3 flex items-center justify-between mb-1">
                      <div className="flex items-center gap-3">
                        <span className="text-gray-400 text-xs capitalize">{qs.mode.replace('sim-', '')}</span>
                        <span className="text-gray-500 text-xs">{qs.date}</span>
                      </div>
                      <span className={`font-bold text-sm ${(qs.score / qs.total) >= 0.7 ? 'text-green-400' : 'text-yellow-400'}`}>{qs.score}/{qs.total}</span>
                    </div>
                  ))}
                </div>
              )}

              <button onClick={() => { localStorage.removeItem('yos-progress-v2'); setProgress({ completedLessons: [], questionResults: {}, quizScores: [], streak: 0, lastStudyDate: '', totalCorrect: 0, totalAttempted: 0, savedQuestions: [] }); }}
                className="text-xs text-red-400 hover:text-red-300 underline">Reset All Progress</button>
            </div>
          )}
        </main>
      )}

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-gray-950/95 backdrop-blur-xl border-t border-gray-800/50 z-50">
        <div className="flex items-center justify-around py-2">
          {navItems.map(item => (
            <button key={item.key} onClick={() => { setPage(item.key); setQuizResult(null); }}
              className={`flex flex-col items-center gap-0.5 px-2 py-1 rounded-lg text-xs transition-all min-w-[56px] ${page === item.key ? 'text-indigo-400' : 'text-gray-500'}`}>
              {item.icon}<span>{item.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}
