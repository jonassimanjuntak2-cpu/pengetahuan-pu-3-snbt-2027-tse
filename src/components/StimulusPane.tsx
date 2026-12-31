import type { ReactNode } from 'react';
import { BookText, Languages } from 'lucide-react';
import type { StimulusGroup } from '../types/quiz';
import type { SpeechStatus } from '../utils/speech';
import { NarratorBar } from './NarratorBar';

interface StimulusPaneProps {
  group: StimulusGroup;
  speechStatus: SpeechStatus;
  activeSpeechKey: string | null;
  onPlayStimulus: () => void;
  onPauseSpeech: () => void;
  onResumeSpeech: () => void;
  onRepeatSpeech: () => void;
  onStopSpeech: () => void;
}

function renderSentenceText(text: string, highlightPhrase?: string, isBlank?: boolean): ReactNode {
  if (isBlank) {
    const parts = text.split('[...]');
    return parts.map((part, idx) => (
      <span key={idx}>
        {part}
        {idx < parts.length - 1 && (
          <span
            className="inline-block mx-1 px-2.5 py-0.5 rounded bg-cyan-500/15 border border-cyan-400/50 text-cyan-200 font-mono text-xs align-baseline"
            aria-label="bagian rumpang"
          >
            [...]
          </span>
        )}
      </span>
    ));
  }

  if (!highlightPhrase) return text;
  const idx = text.indexOf(highlightPhrase);
  if (idx === -1) return text;

  return (
    <>
      {text.slice(0, idx)}
      <mark className="bg-violet-500/20 text-cyan-100 rounded px-0.5 underline decoration-cyan-400/60 underline-offset-4">
        {highlightPhrase}
      </mark>
      {text.slice(idx + highlightPhrase.length)}
    </>
  );
}

export function StimulusPane({
  group,
  speechStatus,
  activeSpeechKey,
  onPlayStimulus,
  onPauseSpeech,
  onResumeSpeech,
  onRepeatSpeech,
  onStopSpeech,
}: StimulusPaneProps) {
  const controlKey = `stimulus-${group.id}`;

  return (
    <section
      aria-label={`Stimulus ${group.label}`}
      className="rounded-2xl border border-slate-800/90 bg-[#0a1122]/95 overflow-hidden"
    >
      {/* Header strip */}
      <div className="px-5 py-4 border-b border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-0.5 min-w-0">
          <div className="flex items-center gap-2 text-cyan-300 text-xs font-medium tracking-wide">
            {group.stimulusType === 'wacana' ? (
              <BookText className="w-3.5 h-3.5 shrink-0" />
            ) : (
              <Languages className="w-3.5 h-3.5 shrink-0" />
            )}
            <span>
              {group.stimulusType === 'wacana' ? 'Stimulus Wacana' : 'Stimulus Korpus Bahasa'}
            </span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span className="text-slate-300">{group.label}</span>
          </div>
          <p className="text-xs sm:text-sm font-medium text-slate-200">{group.instruction}</p>
        </div>

        <NarratorBar
          label="Bacakan Stimulus"
          controlKey={controlKey}
          status={speechStatus}
          activeKey={activeSpeechKey}
          onPlay={onPlayStimulus}
          onPause={onPauseSpeech}
          onResume={onResumeSpeech}
          onRepeat={onRepeatSpeech}
          onStop={onStopSpeech}
          compact
        />
      </div>

      {/* Body content */}
      <div className="px-5 sm:px-6 py-5 sm:py-6 space-y-5">
        {group.stimulusType === 'wacana' && group.paragraphs && (
          <div className="space-y-4 text-[15px] sm:text-[16px] leading-[1.82] text-slate-200 max-w-[68ch]">
            {group.paragraphs.map((paragraph, pIdx) => (
              <p key={paragraph.id} className="text-justify hyphens-auto">
                <span className="sr-only">Paragraf {pIdx + 1}. </span>
                {paragraph.sentences.map((s) => (
                  <span key={s.number} className="inline">
                    <sup className="font-mono text-[10px] font-semibold text-cyan-400/90 mr-0.5 select-none">
                      {s.number}
                    </sup>
                    {renderSentenceText(s.text, s.highlightPhrase, s.isBlank)}{' '}
                  </span>
                ))}
              </p>
            ))}
          </div>
        )}

        {group.stimulusType === 'korpus_bahasa' && group.corpus && (
          <div className="space-y-4">
            {group.corpusIntro && (
              <p className="text-sm sm:text-[15px] text-slate-200 leading-relaxed">
                {group.corpusIntro}
              </p>
            )}
            <div className="overflow-x-auto rounded-xl border border-slate-700/80 bg-slate-950/70">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 text-xs text-slate-400">
                    <th className="py-2.5 px-4 font-medium w-10">#</th>
                    <th className="py-2.5 px-4 font-medium">Kalimat Bahasa Hipotetis</th>
                    <th className="py-2.5 px-4 font-medium">Arti Bahasa Indonesia</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {group.corpus.map((entry, idx) => (
                    <tr key={entry.source} className="hover:bg-slate-900/60 transition-colors">
                      <td className="py-3.5 px-4 font-mono text-xs text-slate-400 tabular-nums">
                        ({idx + 1})
                      </td>
                      <td className="py-3.5 px-4 font-mono text-sm sm:text-[15px] font-semibold text-cyan-200 whitespace-nowrap">
                        {entry.source}
                      </td>
                      <td className="py-3.5 px-4 text-sm sm:text-[15px] text-slate-100">
                        “{entry.translation}”
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Tip penalaran: bandingkan irisan kosakata, posisi partikel negasi, perubahan imbuhan
              aktif–pasif, serta arah urutan subjek dan objek antarbaris.
            </p>
          </div>
        )}

        <p className="pt-3 border-t border-slate-800/70 text-[11px] text-slate-500">
          {group.sourceNote}
        </p>
      </div>
    </section>
  );
}
