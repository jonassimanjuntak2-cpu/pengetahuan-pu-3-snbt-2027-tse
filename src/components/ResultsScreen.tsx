import { ArrowLeft, BookOpenCheck, Check, RotateCcw, X } from 'lucide-react';
import { APP_BRAND } from '../data/questions';
import type { IrtSimulationResult, QuestionItem } from '../types/quiz';
import { formatTimer } from '../utils/storage';

interface ResultsScreenProps {
  result: IrtSimulationResult;
  questions: QuestionItem[];
  answers: Record<number, number>;
  elapsedSeconds: number;
  onReviewQuestion: (questionId: number) => void;
  onBackToExam: () => void;
  onRequestReset: () => void;
}

export function ResultsScreen({
  result,
  questions,
  answers,
  elapsedSeconds,
  onReviewQuestion,
  onBackToExam,
  onRequestReset,
}: ResultsScreenProps) {
  // Semi-circular SVG gauge math (200 to 800 mapped to 0..1)
  const ratio = Math.max(0, Math.min(1, (result.score - 200) / 600));
  const arcLength = Math.PI * 105; // r = 105
  const dashOffset = arcLength * (1 - ratio);

  const toneAccent =
    result.performanceBand.colorTone === 'cyan'
      ? 'text-cyan-300 border-cyan-500/40 bg-cyan-500/10'
      : result.performanceBand.colorTone === 'emerald'
      ? 'text-emerald-300 border-emerald-500/40 bg-emerald-500/10'
      : result.performanceBand.colorTone === 'amber'
      ? 'text-amber-300 border-amber-500/40 bg-amber-500/10'
      : 'text-rose-300 border-rose-500/40 bg-rose-500/10';

  return (
    <div className="min-h-dvh flex flex-col bg-[#050914]">
      <header className="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 md:px-10 py-3.5 border-b border-slate-800/85 bg-[#050914]/92 backdrop-blur-md">
        <button
          type="button"
          onClick={onBackToExam}
          className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-cyan-300 transition-colors cursor-pointer whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Soal</span>
        </button>

        <span className="hidden sm:inline font-display text-sm font-semibold text-white whitespace-nowrap">
          Hasil Simulasi · {APP_BRAND}
        </span>

        <button
          type="button"
          onClick={onRequestReset}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-rose-200 border border-rose-500/40 hover:bg-rose-500/15 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>RESET PROGRES</span>
        </button>
      </header>

      <main className="flex-1 w-full max-w-6xl mx-auto px-5 md:px-10 py-8 md:py-12 space-y-10">
        {/* Hero Score Card */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 rounded-2xl border border-slate-800/90 bg-[#0a1122]/95 p-6 md:p-8 items-center">
          {/* Gauge */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <svg viewBox="0 0 260 155" className="w-full max-w-[290px]" role="img" aria-label={`Skor simulasi IRT ${result.score} dari skala 200 sampai 800`}>
              <defs>
                <linearGradient id="scoreGaugeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#38bdf8" />
                  <stop offset="50%" stopColor="#818cf8" />
                  <stop offset="100%" stopColor="#d946ef" />
                </linearGradient>
              </defs>
              <path
                d="M 25 130 A 105 105 0 0 1 235 130"
                fill="none"
                stroke="#1e293b"
                strokeWidth="16"
                strokeLinecap="round"
              />
              <path
                d="M 25 130 A 105 105 0 0 1 235 130"
                fill="none"
                stroke="url(#scoreGaugeGrad)"
                strokeWidth="16"
                strokeLinecap="round"
                strokeDasharray={arcLength}
                strokeDashoffset={dashOffset}
                className="transition-all duration-700 ease-out"
              />
              <text
                x="130"
                y="102"
                textAnchor="middle"
                fill="#f8fafc"
                fontFamily="JetBrains Mono, monospace"
                fontSize="44"
                fontWeight="700"
              >
                {result.score}
              </text>
              <text
                x="130"
                y="126"
                textAnchor="middle"
                fill="#94a3b8"
                fontFamily="Plus Jakarta Sans, sans-serif"
                fontSize="12"
              >
                Skor Simulasi IRT 2PL (200–800)
              </text>
              <text x="25" y="149" textAnchor="middle" fill="#64748b" fontFamily="JetBrains Mono, monospace" fontSize="10">
                200
              </text>
              <text x="235" y="149" textAnchor="middle" fill="#64748b" fontFamily="JetBrains Mono, monospace" fontSize="10">
                800
              </text>
            </svg>
            <div className="mt-2 flex items-center gap-3 text-xs font-mono text-slate-400 tabular-nums">
              <span>θ = {result.theta.toFixed(2)}</span>
              <span aria-hidden="true">·</span>
              <span>SE = ±{result.standardError.toFixed(2)}</span>
              <span aria-hidden="true">·</span>
              <span>Waktu {formatTimer(elapsedSeconds)}</span>
            </div>
          </div>

          {/* Summary Stats & Band Interpretation */}
          <div className="lg:col-span-7 space-y-6">
            <div className={`rounded-xl border p-4 space-y-1.5 ${toneAccent}`}>
              <p className="font-display text-lg font-bold text-white">
                {result.performanceBand.title}
              </p>
              <p className="text-sm text-slate-200 leading-relaxed">
                {result.performanceBand.summary}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-slate-800/80 pt-5">
              <div>
                <div className="font-mono text-2xl font-bold text-emerald-300 tabular-nums">
                  {result.correctCount}
                </div>
                <div className="text-xs text-slate-400 mt-0.5">Benar</div>
              </div>
              <div>
                <div className="font-mono text-2xl font-bold text-rose-300 tabular-nums">
                  {result.wrongCount}
                </div>
                <div className="text-xs text-slate-400 mt-0.5">Salah</div>
              </div>
              <div>
                <div className="font-mono text-2xl font-bold text-slate-300 tabular-nums">
                  {result.unansweredCount}
                </div>
                <div className="text-xs text-slate-400 mt-0.5">Kosong</div>
              </div>
              <div>
                <div className="font-mono text-2xl font-bold text-cyan-300 tabular-nums">
                  {result.accuracyPercent}%
                </div>
                <div className="text-xs text-slate-400 mt-0.5">Akurasi</div>
              </div>
            </div>

            <p className="text-sm text-cyan-200/90 italic leading-relaxed">
              “{result.performanceBand.motivation}”
            </p>
          </div>
        </section>

        {/* Transparent Disclaimer */}
        <p className="text-xs text-slate-400 leading-relaxed border border-slate-800/80 bg-slate-900/40 rounded-xl px-5 py-3.5">
          <strong className="text-slate-200">Catatan Penting Transparansi IRT:</strong> Nilai{' '}
          <span className="font-mono text-slate-200 tabular-nums">{result.score}</span> merupakan
          estimasi simulasi latihan menggunakan model 2PL IRT (Expected A Posteriori, prior{' '}
          <span className="font-mono">N(0,1)</span>) berbasis parameter tingkat kesulitan (<em>b</em>)
          dan daya pembeda (<em>a</em>) ilustratif per butir—bukan skor resmi SNBT maupun hasil
          kalibrasi resmi SNPMB.
        </p>

        {/* Competency Analysis & Recommendations */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-display text-xl font-bold text-white">
              Analisis Penguasaan Kompetensi
            </h2>
            <div className="rounded-2xl border border-slate-800/90 bg-[#0a1122]/90 divide-y divide-slate-800/70">
              {result.competencies.map((comp) => (
                <div key={comp.domain} className="p-4 sm:p-5 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-slate-100">{comp.domain}</span>
                    <div className="flex items-center gap-2 text-xs tabular-nums">
                      <span
                        className={
                          comp.status === 'Kuat'
                            ? 'text-emerald-300 font-medium'
                            : comp.status === 'Perlu Penguatan'
                            ? 'text-amber-300 font-medium'
                            : 'text-rose-300 font-medium'
                        }
                      >
                        {comp.status}
                      </span>
                      <span aria-hidden="true" className="text-slate-600">·</span>
                      <span className="font-mono text-slate-200">
                        {comp.correct}/{comp.total} ({comp.accuracy}%)
                      </span>
                    </div>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        comp.status === 'Kuat'
                          ? 'bg-gradient-to-r from-emerald-400 to-cyan-400'
                          : comp.status === 'Perlu Penguatan'
                          ? 'bg-gradient-to-r from-amber-400 to-sky-400'
                          : 'bg-gradient-to-r from-rose-400 to-violet-400'
                      }`}
                      style={{ width: `${comp.accuracy}%` }}
                    />
                  </div>
                  <p className="text-[11px] text-slate-400 font-mono tabular-nums">
                    Rata-rata tingkat kesulitan simulasi (b) = {comp.avgDifficulty.toFixed(2)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <h2 className="font-display text-xl font-bold text-white">
              Rekomendasi Belajar Terarah
            </h2>
            <div className="rounded-2xl border border-slate-800/90 bg-[#0a1122]/90 p-5 space-y-4">
              {result.recommendations.map((rec, i) => (
                <div
                  key={i}
                  className={`flex items-start gap-3 ${
                    i < result.recommendations.length - 1 ? 'pb-4 border-b border-slate-800/70' : ''
                  }`}
                >
                  <span className="font-mono text-xs font-semibold text-cyan-300 mt-0.5 tabular-nums">
                    0{i + 1}.
                  </span>
                  <p className="text-sm text-slate-300 leading-relaxed">{rec}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Per-Question Review Table */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-xl font-bold text-white">
              Tinjau Jawaban & Pembahasan Per Soal
            </h2>
            <span className="text-xs text-slate-400">
              Klik tombol pada setiap nomor untuk membuka pembahasan lengkap
            </span>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-800/90 bg-[#0a1122]/90">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-xs text-slate-400">
                  <th className="py-3 px-4 font-medium">No</th>
                  <th className="py-3 px-4 font-medium">Kompetensi & Subketerampilan</th>
                  <th className="py-3 px-4 font-medium text-center">Jawabanmu</th>
                  <th className="py-3 px-4 font-medium text-center">Kunci</th>
                  <th className="py-3 px-4 font-medium text-right">IRT (a / b)</th>
                  <th className="py-3 px-4 font-medium text-right">Status</th>
                  <th className="py-3 px-4 font-medium text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {questions.map((q) => {
                  const chosen = answers[q.id];
                  const isAnswered = chosen !== undefined;
                  const isRight = isAnswered && chosen === q.correctIndex;
                  return (
                    <tr key={q.id} className="hover:bg-slate-900/55 transition-colors">
                      <td className="py-3 px-4 font-mono text-xs font-semibold text-cyan-300 tabular-nums">
                        {String(q.id).padStart(2, '0')}
                      </td>
                      <td className="py-3 px-4">
                        <div className="text-slate-100 font-medium">{q.subSkill}</div>
                        <div className="text-xs text-slate-400">{q.competency}</div>
                      </td>
                      <td className="py-3 px-4 text-center font-mono text-xs text-slate-200">
                        {isAnswered ? q.options[chosen].label : '—'}
                      </td>
                      <td className="py-3 px-4 text-center font-mono text-xs font-semibold text-emerald-300">
                        {q.options[q.correctIndex].label}
                      </td>
                      <td className="py-3 px-4 text-right font-mono text-xs text-slate-400 tabular-nums whitespace-nowrap">
                        {q.irtA.toFixed(2)} / {q.irtB.toFixed(2)}
                      </td>
                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        {!isAnswered ? (
                          <span className="text-xs text-slate-400">Kosong</span>
                        ) : isRight ? (
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-300">
                            <Check className="w-3.5 h-3.5" /> Benar
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-rose-300">
                            <X className="w-3.5 h-3.5" /> Salah
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => onReviewQuestion(q.id)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-cyan-200 border border-cyan-500/40 hover:bg-cyan-500/15 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <BookOpenCheck className="w-3.5 h-3.5" />
                          <span>Pembahasan</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Bottom Actions */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-800/80">
          <button
            type="button"
            onClick={onBackToExam}
            className="px-5 py-3 text-sm font-medium text-slate-200 border border-slate-700 hover:border-cyan-400 rounded-xl transition-colors cursor-pointer"
          >
            Tinjau Kembali Lembar Soal
          </button>
          <button
            type="button"
            onClick={onRequestReset}
            className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-rose-200 border border-rose-500/50 bg-rose-500/10 hover:bg-rose-500/20 rounded-xl transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>RESET PROGRES & ULANGI</span>
          </button>
        </div>
      </main>
    </div>
  );
}
