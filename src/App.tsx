/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  Flag,
  Grid2x2,
  Maximize2,
  Minimize2,
  RotateCcw,
} from 'lucide-react';
import { ConfirmDialog } from './components/ConfirmDialog';
import { CoverScreen } from './components/CoverScreen';
import { ExplanationModal } from './components/ExplanationModal';
import { InstructionsScreen } from './components/InstructionsScreen';
import { QuestionCard } from './components/QuestionCard';
import { ResultsScreen } from './components/ResultsScreen';
import { StimulusPane } from './components/StimulusPane';
import { QUESTIONS, STIMULUS_GROUPS, TOTAL_QUESTIONS } from './data/questions';
import type { AppScreen, QuestionItem, StimulusGroup, StoredProgress } from './types/quiz';
import { evaluateTryOut } from './utils/irt';
import { SpeechController, type SpeechSegment, type SpeechStatus } from './utils/speech';
import {
  clearProgress,
  createInitialProgress,
  formatTimer,
  loadProgress,
  saveProgress,
} from './utils/storage';

const SHORT_APP_NAME = 'PPU GACOR MISTER JONAS 3';

function buildStimulusSegments(group: StimulusGroup): SpeechSegment[] {
  const segments: SpeechSegment[] = [
    { text: `${group.label}. ${group.instruction}`, lang: 'id-ID' },
  ];

  if (group.stimulusType === 'wacana' && group.paragraphs) {
    group.paragraphs.forEach((p, idx) => {
      const joined = p.sentences
        .map((s) =>
          s.isBlank
            ? `Kalimat ${s.number}: ${s.text.replace(/\[\.\.\.\]/g, 'titik-titik')}`
            : `Kalimat ${s.number}: ${s.text}`
        )
        .join(' ');
      segments.push({ text: `Paragraf ${idx + 1}. ${joined}`, lang: 'id-ID' });
    });
  }

  if (group.stimulusType === 'korpus_bahasa' && group.corpus) {
    if (group.corpusIntro) {
      segments.push({ text: group.corpusIntro, lang: 'id-ID' });
    }
    group.corpus.forEach((entry, idx) => {
      segments.push({
        text: `Baris ${idx + 1}: ${entry.source}, artinya ${entry.translation}.`,
        lang: 'id-ID',
      });
    });
  }

  return segments;
}

function buildQuestionSegments(question: QuestionItem): SpeechSegment[] {
  const optionsText = question.options
    .map((o) => `Pilihan ${o.label}: ${o.text}.`)
    .join(' ');
  const lang = question.language === 'en' ? 'en-US' : 'id-ID';
  return [
    {
      text: `Soal nomor ${question.id}. ${question.prompt}`,
      lang,
    },
    {
      text: optionsText,
      lang,
    },
  ];
}

function buildExplanationSegments(question: QuestionItem, mode: 'formal' | 'fast'): SpeechSegment[] {
  const correctOpt = question.options[question.correctIndex];
  const lang = question.language === 'en' ? 'en-US' : 'id-ID';
  if (mode === 'formal') {
    return [
      {
        text: `Pembahasan formal soal ${question.id}. Jawaban yang benar adalah ${correctOpt.label}, ${correctOpt.text}.`,
        lang,
      },
      { text: `Analisis stimulus: ${question.stimulusAnalysis}`, lang },
      { text: question.formalExplanation, lang },
      { text: question.conclusion, lang },
    ];
  }
  return [
    {
      text: `Pembahasan cara cepat soal ${question.id}. Jawaban yang benar adalah ${correctOpt.label}, ${correctOpt.text}.`,
      lang,
    },
    { text: question.fastExplanation, lang },
    { text: `Kata kunci: ${question.fastKeywords.join(', ')}. ${question.conclusion}`, lang },
  ];
}

export default function App() {
  const [progress, setProgress] = useState<StoredProgress>(() => {
    const saved = loadProgress(STIMULUS_GROUPS.length - 1);
    const params =
      typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
    if (params?.get('autostart') === '1') {
      return saved ? { ...saved, screen: 'exam' } : createInitialProgress('exam');
    }
    return saved ?? createInitialProgress('cover');
  });

  const [isFullscreen, setIsFullscreen] = useState(false);
  const [navigatorOpen, setNavigatorOpen] = useState(false);
  const [explanationOpen, setExplanationOpen] = useState(false);
  const [explanationQuestionId, setExplanationQuestionId] = useState<number>(1);
  const [explanationScope, setExplanationScope] = useState<'group' | 'all'>('group');
  const [confirmFinishOpen, setConfirmFinishOpen] = useState(false);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const [speechStatus, setSpeechStatus] = useState<SpeechStatus>('idle');
  const [activeSpeechKey, setActiveSpeechKey] = useState<string | null>(null);
  const speechRef = useRef<SpeechController | null>(null);

  // Initialize SpeechController once
  useEffect(() => {
    const controller = new SpeechController((status, key) => {
      setSpeechStatus(status);
      setActiveSpeechKey(key);
    });
    speechRef.current = controller;
    return () => {
      controller.stop();
      speechRef.current = null;
    };
  }, []);

  // Persist progress automatically to localStorage
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Track elapsed timer while actively working in exam mode (not yet submitted)
  useEffect(() => {
    if (progress.screen !== 'exam' || progress.submittedAt !== null) return;
    const interval = window.setInterval(() => {
      setProgress((prev) =>
        prev.screen === 'exam' && prev.submittedAt === null
          ? { ...prev, elapsedSeconds: prev.elapsedSeconds + 1 }
          : prev
      );
    }, 1000);
    return () => window.clearInterval(interval);
  }, [progress.screen, progress.submittedAt]);

  // Sync browser Fullscreen API state
  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  const stopSpeech = useCallback(() => {
    speechRef.current?.stop();
  }, []);

  const pauseSpeech = useCallback(() => {
    speechRef.current?.pause();
  }, []);

  const resumeSpeech = useCallback(() => {
    speechRef.current?.resume();
  }, []);

  const repeatSpeech = useCallback(() => {
    speechRef.current?.repeat();
  }, []);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen denial in restricted iframes gracefully
    }
  }, []);

  const setScreen = useCallback(
    (screen: AppScreen) => {
      stopSpeech();
      setNavigatorOpen(false);
      setExplanationOpen(false);
      setProgress((prev) => ({ ...prev, screen }));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [stopSpeech]
  );

  const activeGroup = STIMULUS_GROUPS[progress.activeGroupIndex] ?? STIMULUS_GROUPS[0];
  const groupQuestions = useMemo(
    () => QUESTIONS.filter((q) => q.groupId === activeGroup.id),
    [activeGroup.id]
  );

  const answeredCount = useMemo(
    () => Object.keys(progress.answers).length,
    [progress.answers]
  );
  const unansweredCount = TOTAL_QUESTIONS - answeredCount;
  const progressPercent = Math.round((answeredCount / TOTAL_QUESTIONS) * 100);
  const hasSavedProgress =
    answeredCount > 0 || progress.elapsedSeconds > 0 || progress.submittedAt !== null;

  const irtResult = useMemo(
    () => evaluateTryOut(QUESTIONS, progress.answers),
    [progress.answers]
  );

  const reviewMode = progress.submittedAt !== null;

  const handleSelectOption = useCallback((questionId: number, optionIndex: number) => {
    setProgress((prev) => ({
      ...prev,
      answers: {
        ...prev.answers,
        [questionId]: optionIndex,
      },
    }));
  }, []);

  const handleToggleFlag = useCallback((questionId: number) => {
    setProgress((prev) => {
      const exists = prev.flagged.includes(questionId);
      return {
        ...prev,
        flagged: exists
          ? prev.flagged.filter((id) => id !== questionId)
          : [...prev.flagged, questionId],
      };
    });
  }, []);

  const goToGroup = useCallback(
    (groupIndex: number) => {
      if (groupIndex < 0 || groupIndex >= STIMULUS_GROUPS.length) return;
      stopSpeech();
      setNavigatorOpen(false);
      setProgress((prev) => ({ ...prev, activeGroupIndex: groupIndex }));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [stopSpeech]
  );

  const jumpToQuestion = useCallback(
    (questionId: number) => {
      const targetQuestion = QUESTIONS.find((q) => q.id === questionId);
      if (!targetQuestion) return;
      const gIdx = STIMULUS_GROUPS.findIndex((g) => g.id === targetQuestion.groupId);
      if (gIdx === -1) return;
      stopSpeech();
      setNavigatorOpen(false);
      setProgress((prev) => ({ ...prev, screen: 'exam', activeGroupIndex: gIdx }));
      window.setTimeout(() => {
        const el = document.getElementById(`soal-${questionId}`);
        el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 60);
    },
    [stopSpeech]
  );

  const openGroupExplanation = useCallback(
    (questionId: number, scope: 'group' | 'all' = 'group') => {
      stopSpeech();
      setExplanationQuestionId(questionId);
      setExplanationScope(scope);
      setExplanationOpen(true);
    },
    [stopSpeech]
  );

  const handleConfirmFinish = useCallback(() => {
    stopSpeech();
    setConfirmFinishOpen(false);
    setProgress((prev) => ({
      ...prev,
      screen: 'results',
      submittedAt: new Date().toISOString(),
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [stopSpeech]);

  const handleConfirmReset = useCallback(() => {
    stopSpeech();
    clearProgress();
    setConfirmResetOpen(false);
    setNavigatorOpen(false);
    setExplanationOpen(false);
    setConfirmFinishOpen(false);
    setProgress(createInitialProgress('cover'));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [stopSpeech]);

  const modalQuestions =
    explanationScope === 'all' ? QUESTIONS : groupQuestions;

  const activeRangeLabel =
    activeGroup.questionNumbers.length > 1
      ? `Soal ${activeGroup.questionNumbers[0]}–${activeGroup.questionNumbers[activeGroup.questionNumbers.length - 1]}`
      : `Soal ${activeGroup.questionNumbers[0]}`;

  return (
    <>
      {progress.screen === 'cover' && (
        <CoverScreen
          hasSavedProgress={hasSavedProgress}
          answeredCount={answeredCount}
          isFullscreen={isFullscreen}
          onStart={() => setScreen('instructions')}
          onResume={() =>
            setScreen(progress.submittedAt !== null ? 'results' : 'exam')
          }
          onToggleFullscreen={toggleFullscreen}
          onRequestReset={() => setConfirmResetOpen(true)}
        />
      )}

      {progress.screen === 'instructions' && (
        <InstructionsScreen
          onBack={() => setScreen('cover')}
          onBeginExam={() => setScreen('exam')}
        />
      )}

      {progress.screen === 'results' && (
        <ResultsScreen
          result={irtResult}
          questions={QUESTIONS}
          answers={progress.answers}
          elapsedSeconds={progress.elapsedSeconds}
          onReviewQuestion={(qId) => openGroupExplanation(qId, 'all')}
          onBackToExam={() => setScreen('exam')}
          onRequestReset={() => setConfirmResetOpen(true)}
        />
      )}

      {progress.screen === 'exam' && (
        <div className="min-h-dvh flex flex-col bg-[#050914]">
          {/* Compact Single-Row Exam Header */}
          <header className="sticky top-0 z-30 border-b border-slate-800/90 bg-[#050914]/92 backdrop-blur-md">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-3">
              {/* Brand + Active Group */}
              <div className="flex items-center gap-3 min-w-0">
                <button
                  type="button"
                  onClick={() => setScreen('cover')}
                  className="font-display text-xs sm:text-sm font-bold text-white hover:text-cyan-300 transition-colors cursor-pointer whitespace-nowrap truncate"
                  title="Kembali ke halaman sampul"
                >
                  {SHORT_APP_NAME}
                </button>
                <span aria-hidden="true" className="hidden md:inline text-slate-700">|</span>
                <span className="hidden md:inline text-xs font-medium text-cyan-300 whitespace-nowrap tabular-nums">
                  {activeGroup.label} · {activeRangeLabel}
                </span>
              </div>

              {/* Right Utility Controls */}
              <div className="flex items-center gap-2 shrink-0">
                <span
                  className="hidden sm:inline font-mono text-xs text-slate-300 px-2.5 py-1.5 rounded-lg bg-slate-900/75 border border-slate-800 tabular-nums whitespace-nowrap"
                  aria-label="Waktu berjalan"
                >
                  {formatTimer(progress.elapsedSeconds)}
                </span>

                <button
                  type="button"
                  onClick={() => setNavigatorOpen((o) => !o)}
                  aria-expanded={navigatorOpen}
                  aria-label="Buka atau tutup navigasi nomor soal"
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                    navigatorOpen
                      ? 'border-cyan-400 bg-cyan-500/20 text-cyan-100'
                      : 'border-slate-700/80 bg-slate-900/70 text-slate-200 hover:border-cyan-500/50'
                  }`}
                >
                  <Grid2x2 className="w-3.5 h-3.5" />
                  <span className="font-mono tabular-nums">
                    {answeredCount}/{TOTAL_QUESTIONS}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={toggleFullscreen}
                  aria-label={isFullscreen ? 'Keluar dari layar penuh' : 'Masuk layar penuh'}
                  className="inline-flex items-center justify-center p-2 text-slate-300 hover:text-cyan-200 border border-slate-700/80 rounded-lg bg-slate-900/70 hover:border-cyan-500/50 transition-colors cursor-pointer"
                >
                  {isFullscreen ? (
                    <Minimize2 className="w-3.5 h-3.5" />
                  ) : (
                    <Maximize2 className="w-3.5 h-3.5" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setConfirmResetOpen(true)}
                  aria-label="Reset progres try out"
                  title="Reset Progres"
                  className="inline-flex items-center justify-center p-2 text-slate-400 hover:text-rose-300 border border-slate-700/80 rounded-lg bg-slate-900/70 hover:border-rose-500/50 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Thin Progress Rail */}
            <div className="h-[2px] w-full bg-slate-900" aria-hidden="true">
              <div
                className="h-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </header>

          {/* Collapsible Question Navigator Panel */}
          {navigatorOpen && (
            <div
              className="border-b border-slate-800 bg-[#080f1f] px-4 sm:px-6 lg:px-8 py-4"
              aria-label="Panel peta nomor soal"
            >
              <div className="max-w-[1440px] mx-auto space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
                  <div className="flex flex-wrap items-center gap-4">
                    <span className="font-semibold text-slate-200">Navigasi Nomor Soal</span>
                    <span>Terjawab: {answeredCount}</span>
                    <span aria-hidden="true">·</span>
                    <span>Belum dijawab: {unansweredCount}</span>
                    <span aria-hidden="true">·</span>
                    <span>Ditandai: {progress.flagged.length}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setConfirmResetOpen(true)}
                    className="text-rose-300 hover:text-rose-200 font-medium cursor-pointer"
                  >
                    Reset Progres
                  </button>
                </div>

                {/* Group quick tabs */}
                <div className="flex flex-wrap items-center gap-2">
                  {STIMULUS_GROUPS.map((g, idx) => {
                    const isCurrent = idx === progress.activeGroupIndex;
                    return (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => goToGroup(idx)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                          isCurrent
                            ? 'border-cyan-400 bg-cyan-500/20 text-cyan-100'
                            : 'border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-600'
                        }`}
                      >
                        {g.label}
                      </button>
                    );
                  })}
                </div>

                {/* 1..20 Grid */}
                <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
                  {QUESTIONS.map((q) => {
                    const isAnswered = progress.answers[q.id] !== undefined;
                    const isFlagged = progress.flagged.includes(q.id);
                    const isInCurrentGroup = q.groupId === activeGroup.id;
                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => jumpToQuestion(q.id)}
                        aria-label={`Lompat ke soal ${q.id} (${
                          isAnswered ? 'sudah dijawab' : 'belum dijawab'
                        }${isFlagged ? ', ditandai' : ''})`}
                        className={`relative h-10 rounded-lg font-mono text-xs font-semibold border flex items-center justify-center transition-colors cursor-pointer tabular-nums ${
                          isAnswered
                            ? 'bg-cyan-500/20 border-cyan-400/70 text-cyan-100'
                            : 'bg-slate-900/75 border-slate-800 text-slate-400 hover:border-slate-600 hover:text-slate-200'
                        } ${isInCurrentGroup ? 'ring-1 ring-violet-400/70' : ''}`}
                      >
                        <span>{q.id}</span>
                        {isFlagged && (
                          <Flag className="w-2.5 h-2.5 text-amber-300 absolute top-1 right-1" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Main Content Workspace */}
          <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8 space-y-6">
            {/* Compact Group Breadcrumb / Mobile Label */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold text-slate-200">{activeGroup.shortTitle}</span>
                <span aria-hidden="true">·</span>
                <span>
                  Kelompok {progress.activeGroupIndex + 1} dari {STIMULUS_GROUPS.length}
                </span>
                {reviewMode && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-emerald-300 font-medium">Mode Tinjauan</span>
                  </>
                )}
              </div>
              <span className="font-mono sm:hidden tabular-nums text-slate-300">
                {formatTimer(progress.elapsedSeconds)}
              </span>
            </div>

            {/* Split Layout: Stimulus pinned on left, Neon Wave Questions on right */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-start">
              <div className="lg:col-span-5 lg:sticky lg:top-20">
                <StimulusPane
                  group={activeGroup}
                  speechStatus={speechStatus}
                  activeSpeechKey={activeSpeechKey}
                  onPlayStimulus={() =>
                    speechRef.current?.speak(
                      buildStimulusSegments(activeGroup),
                      `stimulus-${activeGroup.id}`
                    )
                  }
                  onPauseSpeech={pauseSpeech}
                  onResumeSpeech={resumeSpeech}
                  onRepeatSpeech={repeatSpeech}
                  onStopSpeech={stopSpeech}
                />
              </div>

              <div className="lg:col-span-7 space-y-6">
                {groupQuestions.map((question) => (
                  <QuestionCard
                    key={question.id}
                    question={question}
                    selectedOption={progress.answers[question.id]}
                    isFlagged={progress.flagged.includes(question.id)}
                    reviewMode={reviewMode}
                    speechStatus={speechStatus}
                    activeSpeechKey={activeSpeechKey}
                    onSelectOption={(idx) => handleSelectOption(question.id, idx)}
                    onToggleFlag={() => handleToggleFlag(question.id)}
                    onOpenExplanation={() => openGroupExplanation(question.id, 'group')}
                    onPlayQuestion={() =>
                      speechRef.current?.speak(
                        buildQuestionSegments(question),
                        `question-${question.id}`
                      )
                    }
                    onPauseSpeech={pauseSpeech}
                    onResumeSpeech={resumeSpeech}
                    onRepeatSpeech={repeatSpeech}
                    onStopSpeech={stopSpeech}
                  />
                ))}

                {/* Group-end Explanation & Navigation Bar */}
                <div className="pt-4 border-t border-slate-800/80 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => openGroupExplanation(groupQuestions[0].id, 'group')}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-cyan-100 border border-cyan-400/55 bg-cyan-500/12 hover:bg-cyan-500/22 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <BookOpenCheck className="w-4 h-4" />
                      <span>BUKA PEMBAHASAN KELOMPOK</span>
                    </button>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        disabled={progress.activeGroupIndex === 0}
                        onClick={() => goToGroup(progress.activeGroupIndex - 1)}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-slate-200 border border-slate-700 hover:border-cyan-400/60 disabled:opacity-35 disabled:cursor-not-allowed rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Sebelumnya</span>
                      </button>

                      {progress.activeGroupIndex < STIMULUS_GROUPS.length - 1 ? (
                        <button
                          type="button"
                          onClick={() => goToGroup(progress.activeGroupIndex + 1)}
                          className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-slate-950 bg-gradient-to-r from-cyan-300 to-violet-300 hover:from-cyan-200 hover:to-violet-200 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <span>Kelompok Berikutnya</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            reviewMode ? setScreen('results') : setConfirmFinishOpen(true)
                          }
                          className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-slate-950 bg-gradient-to-r from-emerald-300 to-cyan-300 hover:from-emerald-200 hover:to-cyan-200 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                          <span>{reviewMode ? 'Lihat Skor Hasil' : 'Selesaikan Try Out'}</span>
                        </button>
                      )}
                    </div>
                  </div>
                  {!reviewMode && progress.activeGroupIndex < STIMULUS_GROUPS.length - 1 && (
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() => setConfirmFinishOpen(true)}
                        className="text-xs font-medium text-slate-400 hover:text-emerald-300 transition-colors cursor-pointer"
                      >
                        Akhiri sesi & hitung skor sekarang ({answeredCount}/{TOTAL_QUESTIONS} terjawab)
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </main>

          {/* Unique Witty Motivational Footer per Slide */}
          <footer className="mt-8 border-t border-slate-800/80 bg-[#070d1b]/95 px-4 sm:px-6 lg:px-8 py-4">
            <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
              <p className="text-xs sm:text-sm font-medium text-cyan-200/90 leading-snug">
                “{activeGroup.footerMotivation}”
              </p>
              <span className="text-[11px] text-slate-500 whitespace-nowrap shrink-0">
                {SHORT_APP_NAME} · {activeRangeLabel}
              </span>
            </div>
          </footer>
        </div>
      )}

      {/* Explanation Modal */}
      <ExplanationModal
        open={explanationOpen}
        questions={modalQuestions}
        activeQuestionId={explanationQuestionId}
        answers={progress.answers}
        speechStatus={speechStatus}
        activeSpeechKey={activeSpeechKey}
        onSelectQuestionId={(id) => setExplanationQuestionId(id)}
        onClose={() => {
          stopSpeech();
          setExplanationOpen(false);
        }}
        onPlayExplanation={(q, mode) =>
          speechRef.current?.speak(
            buildExplanationSegments(q, mode),
            `explanation-${q.id}-${mode}`
          )
        }
        onPauseSpeech={pauseSpeech}
        onResumeSpeech={resumeSpeech}
        onRepeatSpeech={repeatSpeech}
        onStopSpeech={stopSpeech}
      />

      {/* Finish Try Out Confirmation */}
      <ConfirmDialog
        open={confirmFinishOpen}
        title="Akhiri Sesi Try Out?"
        description={
          unansweredCount > 0
            ? `Kamu telah menjawab ${answeredCount} dari ${TOTAL_QUESTIONS} soal (${unansweredCount} soal masih kosong). Soal kosong akan dihitung tidak memperoleh skor pada simulasi IRT 2PL. Lanjutkan untuk melihat hasil?`
            : `Seluruh ${TOTAL_QUESTIONS} soal telah terjawab! Selesaikan sesi untuk menghitung estimasi skor simulasi IRT 2PL (200–800) dan melihat analisis kompetensi.`
        }
        confirmLabel="Ya, Lihat Hasil"
        cancelLabel="Lanjutkan Mengerjakan"
        tone="primary"
        onConfirm={handleConfirmFinish}
        onCancel={() => setConfirmFinishOpen(false)}
      />

      {/* Reset Progress Confirmation */}
      <ConfirmDialog
        open={confirmResetOpen}
        title="Reset Seluruh Progres?"
        description="Tindakan ini akan menghapus seluruh jawaban yang tersimpan, tanda ragu, catatan waktu, serta hasil skor simulasi, lalu mengembalikan aplikasi ke halaman sampul awal."
        confirmLabel="Ya, Reset Progres"
        cancelLabel="Batal"
        tone="danger"
        onConfirm={handleConfirmReset}
        onCancel={() => setConfirmResetOpen(false)}
      />
    </>
  );
}
