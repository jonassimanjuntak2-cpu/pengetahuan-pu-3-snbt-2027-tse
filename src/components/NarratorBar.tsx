import { Pause, Play, RotateCcw, Square, Volume2 } from 'lucide-react';
import type { SpeechStatus } from '../utils/speech';

interface NarratorBarProps {
  label: string;
  controlKey: string;
  status: SpeechStatus;
  activeKey: string | null;
  onPlay: () => void;
  onPause: () => void;
  onResume: () => void;
  onRepeat: () => void;
  onStop: () => void;
  compact?: boolean;
}

export function NarratorBar({
  label,
  controlKey,
  status,
  activeKey,
  onPlay,
  onPause,
  onResume,
  onRepeat,
  onStop,
  compact = false,
}: NarratorBarProps) {
  const isCurrent = activeKey === controlKey;
  const isPlaying = isCurrent && status === 'playing';
  const isPaused = isCurrent && status === 'paused';

  if (status === 'unsupported') {
    return (
      <span className="text-xs text-slate-500">
        Narator suara tidak tersedia pada peramban ini.
      </span>
    );
  }

  return (
    <div
      className={`inline-flex flex-wrap items-center gap-1.5 rounded-lg border border-slate-700/70 bg-slate-900/75 ${
        compact ? 'px-2 py-1' : 'px-2.5 py-1.5'
      }`}
      role="group"
      aria-label={`Kontrol narator ${label}`}
    >
      <span className="inline-flex items-center gap-1.5 text-xs text-cyan-300/90 pr-1 font-medium whitespace-nowrap">
        <Volume2 className="w-3.5 h-3.5 shrink-0" />
        <span className={compact ? 'hidden sm:inline' : ''}>{label}</span>
      </span>

      {!isPlaying && !isPaused && (
        <button
          type="button"
          onClick={onPlay}
          aria-label={`Putar narator ${label}`}
          className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-slate-100 bg-slate-800 hover:bg-cyan-500/20 hover:text-cyan-200 rounded transition-colors cursor-pointer whitespace-nowrap"
        >
          <Play className="w-3 h-3" />
          <span>Putar</span>
        </button>
      )}

      {isPlaying && (
        <button
          type="button"
          onClick={onPause}
          aria-label={`Jeda narator ${label}`}
          className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-amber-200 bg-amber-500/15 hover:bg-amber-500/25 rounded transition-colors cursor-pointer whitespace-nowrap"
        >
          <Pause className="w-3 h-3" />
          <span>Jeda</span>
        </button>
      )}

      {isPaused && (
        <button
          type="button"
          onClick={onResume}
          aria-label={`Lanjutkan narator ${label}`}
          className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-emerald-200 bg-emerald-500/15 hover:bg-emerald-500/25 rounded transition-colors cursor-pointer whitespace-nowrap"
        >
          <Play className="w-3 h-3" />
          <span>Lanjut</span>
        </button>
      )}

      {(isPlaying || isPaused) && (
        <>
          <button
            type="button"
            onClick={onRepeat}
            aria-label={`Ulangi narator ${label}`}
            className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 rounded transition-colors cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3 h-3" />
            <span className="hidden sm:inline">Ulangi</span>
          </button>
          <button
            type="button"
            onClick={onStop}
            aria-label={`Hentikan narator ${label}`}
            className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-rose-200 bg-rose-500/15 hover:bg-rose-500/25 rounded transition-colors cursor-pointer whitespace-nowrap"
          >
            <Square className="w-3 h-3" />
            <span className="hidden sm:inline">Berhenti</span>
          </button>
        </>
      )}
    </div>
  );
}
