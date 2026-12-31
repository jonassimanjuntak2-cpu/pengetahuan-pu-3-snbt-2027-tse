import type { ReactNode } from 'react';
import { BookOpenCheck, Check, Flag, X } from 'lucide-react';
import type { QuestionItem, QuestionOption } from '../types/quiz';
import type { SpeechStatus } from '../utils/speech';
import { NarratorBar } from './NarratorBar';

interface QuestionCardProps {
  question: QuestionItem;
  selectedOption?: number;
  isFlagged: boolean;
  reviewMode: boolean;
  speechStatus: SpeechStatus;
  activeSpeechKey: string | null;
  onSelectOption: (optionIndex: number) => void;
  onToggleFlag: () => void;
  onOpenExplanation: () => void;
  onPlayQuestion: () => void;
  onPauseSpeech: () => void;
  onResumeSpeech: () => void;
  onRepeatSpeech: () => void;
  onStopSpeech: () => void;
}

function renderOptionText(option: QuestionOption): ReactNode {
  if (!option.italicPhrase) return option.text;
  const idx = option.text.indexOf(option.italicPhrase);
  if (idx === -1) return option.text;
  return (
    <>
      {option.text.slice(0, idx)}
      <em className="italic font-semibold text-cyan-200 underline decoration-cyan-400/50 underline-offset-2">
        {option.italicPhrase}
      </em>
      {option.text.slice(idx + option.italicPhrase.length)}
    </>
  );
}

function renderPrompt(prompt: string, stemHighlight?: string): ReactNode {
  if (!stemHighlight) return prompt;
  const idx = prompt.indexOf(stemHighlight);
  if (idx === -1) return prompt;
  return (
    <>
      {prompt.slice(0, idx)}
      <span className="font-semibold text-cyan-200 underline decoration-violet-400/60 underline-offset-4">
        {stemHighlight}
      </span>
      {prompt.slice(idx + stemHighlight.length)}
    </>
  );
}

export function QuestionCard({
  question,
  selectedOption,
  isFlagged,
  reviewMode,
  speechStatus,
  activeSpeechKey,
  onSelectOption,
  onToggleFlag,
  onOpenExplanation,
  onPlayQuestion,
  onPauseSpeech,
  onResumeSpeech,
  onRepeatSpeech,
  onStopSpeech,
}: QuestionCardProps) {
  const isAnswered = selectedOption !== undefined;
  const controlKey = `question-${question.id}`;

  return (
    <article
      id={`soal-${question.id}`}
      aria-label={`Soal nomor ${question.id}`}
      className={`question-wave-frame ${isAnswered ? 'is-answered' : ''}`}
    >
      <div className="question-wave-inner p-5 sm:p-6 space-y-5">
        {/* Top metadata row (zero pills!) */}
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-mono font-semibold text-cyan-300 tabular-nums">
                Soal {String(question.id).padStart(2, '0')}
              </span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="text-slate-300">{question.subSkill}</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="text-violet-300/90">{question.difficultyLabel}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <NarratorBar
              label={`Soal ${question.id}`}
              controlKey={controlKey}
              status={speechStatus}
              activeKey={activeSpeechKey}
              onPlay={onPlayQuestion}
              onPause={onPauseSpeech}
              onResume={onResumeSpeech}
              onRepeat={onRepeatSpeech}
              onStop={onStopSpeech}
              compact
            />
            <button
              type="button"
              onClick={onToggleFlag}
              aria-pressed={isFlagged}
              aria-label={
                isFlagged
                  ? `Hapus tanda ragu pada soal ${question.id}`
                  : `Tandai ragu soal ${question.id}`
              }
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                isFlagged
                  ? 'border-amber-400/70 bg-amber-500/15 text-amber-200'
                  : 'border-slate-700/80 bg-slate-900/60 text-slate-400 hover:text-amber-200 hover:border-amber-400/40'
              }`}
            >
              <Flag className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{isFlagged ? 'Ditandai' : 'Tandai'}</span>
            </button>
          </div>
        </div>

        {/* Question Stem */}
        <h3 className="text-[15px] sm:text-[16.5px] font-medium text-slate-50 leading-[1.68]">
          {renderPrompt(question.prompt, question.stemHighlight)}
        </h3>

        {/* Options A–E */}
        <div
          role="radiogroup"
          aria-label={`Pilihan jawaban soal ${question.id}`}
          className="space-y-2.5"
        >
          {question.options.map((option, idx) => {
            const isSelected = selectedOption === idx;
            const isCorrect = question.correctIndex === idx;

            let optionClasses =
              'border-slate-800 bg-slate-900/55 text-slate-200 hover:border-cyan-500/50 hover:bg-slate-800/70';

            if (reviewMode) {
              if (isCorrect) {
                optionClasses =
                  'border-emerald-400/75 bg-emerald-500/12 text-emerald-100';
              } else if (isSelected && !isCorrect) {
                optionClasses =
                  'border-rose-400/75 bg-rose-500/12 text-rose-100';
              } else {
                optionClasses =
                  'border-slate-800/80 bg-slate-900/35 text-slate-400';
              }
            } else if (isSelected) {
              optionClasses =
                'border-cyan-400 bg-cyan-500/14 text-white shadow-[0_0_16px_-6px_rgba(34,211,238,0.45)]';
            }

            return (
              <button
                key={option.label}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onSelectOption(idx)}
                className={`w-full text-left flex items-start gap-3.5 px-4 py-3.5 rounded-xl border transition-all duration-150 cursor-pointer min-h-[48px] ${optionClasses}`}
              >
                <span
                  className={`mt-0.5 flex items-center justify-center w-6 h-6 rounded-md font-mono text-xs font-semibold shrink-0 transition-colors ${
                    reviewMode && isCorrect
                      ? 'bg-emerald-400 text-slate-950'
                      : reviewMode && isSelected && !isCorrect
                      ? 'bg-rose-400 text-slate-950'
                      : isSelected
                      ? 'bg-cyan-300 text-slate-950'
                      : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  {option.label}
                </span>
                <span className="flex-1 text-sm sm:text-[15px] leading-relaxed">
                  {renderOptionText(option)}
                </span>
                {reviewMode && isCorrect && (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-300 shrink-0 mt-0.5">
                    <Check className="w-4 h-4" />
                    <span className="hidden sm:inline">Benar</span>
                  </span>
                )}
                {reviewMode && isSelected && !isCorrect && (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-rose-300 shrink-0 mt-0.5">
                    <X className="w-4 h-4" />
                    <span className="hidden sm:inline">Pilihanmu</span>
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Bottom action row */}
        <div className="pt-3 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-slate-400">
            {isAnswered ? (
              <span className="text-cyan-300/90 font-medium">
                Jawaban tersimpan: {question.options[selectedOption].label}
              </span>
            ) : (
              <span>Belum dijawab</span>
            )}
          </div>

          <button
            type="button"
            onClick={onOpenExplanation}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-cyan-200 border border-cyan-500/45 bg-cyan-500/10 hover:bg-cyan-500/20 hover:border-cyan-300 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            <BookOpenCheck className="w-4 h-4" />
            <span>BUKA PEMBAHASAN</span>
          </button>
        </div>
      </div>
    </article>
  );
}
