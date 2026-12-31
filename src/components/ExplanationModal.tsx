import { useEffect, useState } from 'react';
import { CheckCircle2, Lightbulb, X, Zap } from 'lucide-react';
import type { QuestionItem } from '../types/quiz';
import type { SpeechStatus } from '../utils/speech';
import { NarratorBar } from './NarratorBar';

interface ExplanationModalProps {
  open: boolean;
  questions: QuestionItem[];
  activeQuestionId: number;
  answers: Record<number, number>;
  speechStatus: SpeechStatus;
  activeSpeechKey: string | null;
  onSelectQuestionId: (id: number) => void;
  onClose: () => void;
  onPlayExplanation: (question: QuestionItem, mode: 'formal' | 'fast') => void;
  onPauseSpeech: () => void;
  onResumeSpeech: () => void;
  onRepeatSpeech: () => void;
  onStopSpeech: () => void;
}

export function ExplanationModal({
  open,
  questions,
  activeQuestionId,
  answers,
  speechStatus,
  activeSpeechKey,
  onSelectQuestionId,
  onClose,
  onPlayExplanation,
  onPauseSpeech,
  onResumeSpeech,
  onRepeatSpeech,
  onStopSpeech,
}: ExplanationModalProps) {
  const [tab, setTab] = useState<'formal' | 'fast'>('formal');

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  const question = questions.find((q) => q.id === activeQuestionId) ?? questions[0];
  if (!question) return null;

  const correctOption = question.options[question.correctIndex];
  const userChoice = answers[question.id];
  const userIsCorrect = userChoice === question.correctIndex;
  const controlKey = `explanation-${question.id}-${tab}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/86"
      role="dialog"
      aria-modal="true"
      aria-labelledby="explanation-modal-title"
    >
      <div className="w-full max-w-4xl max-h-[90dvh] flex flex-col rounded-2xl border border-slate-700/80 bg-[#091021] shadow-2xl overflow-hidden">
        {/* Modal Header */}
        <div className="px-5 sm:px-6 py-4 border-b border-slate-800/90 flex items-start justify-between gap-4 shrink-0">
          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
              <span className="font-mono font-semibold text-cyan-300 tabular-nums">
                Pembahasan Soal {String(question.id).padStart(2, '0')}
              </span>
              <span aria-hidden="true">·</span>
              <span>{question.competency}</span>
              <span aria-hidden="true">·</span>
              <span>
                IRT b = {question.irtB.toFixed(2)} / a = {question.irtA.toFixed(2)}
              </span>
            </div>
            <h2
              id="explanation-modal-title"
              className="font-display text-lg sm:text-xl font-bold text-white"
            >
              {question.conceptTested}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal pembahasan"
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Group question switcher (only if multiple questions in modal) */}
        {questions.length > 1 && (
          <div className="px-5 sm:px-6 py-2.5 border-b border-slate-800/70 bg-slate-950/40 flex items-center gap-2 overflow-x-auto shrink-0">
            <span className="text-xs text-slate-400 mr-1 whitespace-nowrap">Pilih soal:</span>
            {questions.map((q) => {
              const isActive = q.id === question.id;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => {
                    onStopSpeech();
                    onSelectQuestionId(q.id);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums ${
                    isActive
                      ? 'bg-cyan-400 text-slate-950'
                      : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
                  }`}
                >
                  #{String(q.id).padStart(2, '0')}
                </button>
              );
            })}
          </div>
        )}

        {/* Mode Tabs + TTS Narrator */}
        <div className="px-5 sm:px-6 py-3 border-b border-slate-800/80 flex flex-wrap items-center justify-between gap-3 shrink-0 bg-slate-900/35">
          <div
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-950/80 border border-slate-800"
            role="tablist"
            aria-label="Model pembahasan"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'formal'}
              onClick={() => {
                onStopSpeech();
                setTab('formal');
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                tab === 'formal'
                  ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-500/40'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Lightbulb className="w-3.5 h-3.5" />
              <span>Pembahasan Formal</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'fast'}
              onClick={() => {
                onStopSpeech();
                setTab('fast');
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                tab === 'fast'
                  ? 'bg-violet-500/20 text-violet-200 border border-violet-500/40'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Cara Cepat</span>
            </button>
          </div>

          <NarratorBar
            label={tab === 'formal' ? 'Bacakan Formal' : 'Bacakan Cara Cepat'}
            controlKey={controlKey}
            status={speechStatus}
            activeKey={activeSpeechKey}
            onPlay={() => onPlayExplanation(question, tab)}
            onPause={onPauseSpeech}
            onResume={onResumeSpeech}
            onRepeat={onRepeatSpeech}
            onStop={onStopSpeech}
            compact
          />
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5 sm:py-6 space-y-6">
          {/* Answer Summary Banner */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-300 mt-0.5 shrink-0" />
              <div className="space-y-0.5">
                <p className="text-xs font-medium text-emerald-200">Kunci Jawaban Benar</p>
                <p className="text-sm sm:text-base font-semibold text-white">
                  {correctOption.label}. {correctOption.text}
                </p>
              </div>
            </div>
            <div className="text-xs font-medium">
              {userChoice === undefined ? (
                <span className="text-slate-300">Statusmu: belum dijawab</span>
              ) : userIsCorrect ? (
                <span className="text-emerald-300">
                  Jawabanmu ({question.options[userChoice].label}) tepat!
                </span>
              ) : (
                <span className="text-rose-300">
                  Jawabanmu ({question.options[userChoice].label}) kurang tepat
                </span>
              )}
            </div>
          </div>

          {tab === 'formal' ? (
            <div className="space-y-6">
              {/* Stimulus Analysis */}
              <section className="space-y-2">
                <h3 className="font-display text-sm font-semibold text-cyan-300 tracking-wide">
                  1. Analisis Informasi dalam Stimulus
                </h3>
                <p className="text-sm sm:text-[15px] text-slate-200 leading-relaxed whitespace-pre-line">
                  {question.stimulusAnalysis}
                </p>
              </section>

              {/* Systematic Reasoning Steps */}
              <section className="space-y-2.5">
                <h3 className="font-display text-sm font-semibold text-cyan-300 tracking-wide">
                  2. Proses Penalaran Sistematis
                </h3>
                <ol className="space-y-2 text-sm sm:text-[15px] text-slate-200 leading-relaxed list-decimal list-inside marker:text-cyan-400 marker:font-mono">
                  {question.reasoningSteps.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ol>
              </section>

              {/* Deep Formal Explanation */}
              <section className="space-y-2">
                <h3 className="font-display text-sm font-semibold text-cyan-300 tracking-wide">
                  3. Penjelasan Lengkap
                </h3>
                <p className="text-sm sm:text-[15px] text-slate-200 leading-[1.78]">
                  {question.formalExplanation}
                </p>
              </section>

              {/* All Options Distractor Critique */}
              <section className="space-y-2.5">
                <h3 className="font-display text-sm font-semibold text-cyan-300 tracking-wide">
                  4. Evaluasi Setiap Pilihan Jawaban
                </h3>
                <div className="divide-y divide-slate-800/80 rounded-xl border border-slate-800 bg-slate-950/50">
                  {question.options.map((opt, idx) => {
                    const isRight = idx === question.correctIndex;
                    return (
                      <div key={opt.label} className="p-3.5 sm:p-4 flex items-start gap-3">
                        <span
                          className={`mt-0.5 flex items-center justify-center w-6 h-6 rounded-md font-mono text-xs font-semibold shrink-0 ${
                            isRight
                              ? 'bg-emerald-400 text-slate-950'
                              : 'bg-slate-800 text-slate-300'
                          }`}
                        >
                          {opt.label}
                        </span>
                        <div className="space-y-1 text-sm leading-relaxed">
                          <p className={isRight ? 'font-semibold text-emerald-200' : 'text-slate-200'}>
                            {opt.text}
                          </p>
                          <p className="text-slate-400">{opt.analysis}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            </div>
          ) : (
            <div className="space-y-6">
              <section className="rounded-xl border border-violet-500/35 bg-violet-500/10 p-5 space-y-3">
                <h3 className="font-display text-base font-bold text-violet-200">
                  Strategi Eksekusi Kilat
                </h3>
                <p className="text-sm sm:text-[16px] text-slate-100 leading-[1.78]">
                  {question.fastExplanation}
                </p>
              </section>

              <section className="space-y-2.5">
                <h3 className="font-display text-sm font-semibold text-violet-300 tracking-wide">
                  Kata Kunci & Pola Pengunci
                </h3>
                <ul className="space-y-2">
                  {question.fastKeywords.map((kw, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-3 text-sm text-slate-200 border-b border-slate-800/70 pb-2"
                    >
                      <span className="font-mono text-xs text-violet-300 tabular-nums">
                        0{idx + 1}.
                      </span>
                      <span>{kw}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          )}

          {/* Final Conclusion */}
          <section className="pt-4 border-t border-slate-800/90 space-y-1">
            <h3 className="text-xs font-medium text-slate-400">Kesimpulan Akhir</h3>
            <p className="text-sm sm:text-base font-semibold text-white">{question.conclusion}</p>
          </section>
        </div>

        {/* Footer */}
        <div className="px-5 sm:px-6 py-3.5 border-t border-slate-800/90 bg-slate-950/60 flex items-center justify-end shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 text-sm font-semibold text-slate-950 bg-cyan-300 hover:bg-cyan-200 rounded-xl transition-colors cursor-pointer"
          >
            Tutup Pembahasan
          </button>
        </div>
      </div>
    </div>
  );
}
