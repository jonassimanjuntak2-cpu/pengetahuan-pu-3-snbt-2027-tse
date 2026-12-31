import { ArrowRight, Maximize2, Minimize2, RotateCcw } from 'lucide-react';
import { APP_BRAND, APP_SUBTITLE, RECOMMENDED_MINUTES, TOTAL_QUESTIONS } from '../data/questions';

interface CoverScreenProps {
  hasSavedProgress: boolean;
  answeredCount: number;
  isFullscreen: boolean;
  onStart: () => void;
  onResume: () => void;
  onToggleFullscreen: () => void;
  onRequestReset: () => void;
}

export function CoverScreen({
  hasSavedProgress,
  answeredCount,
  isFullscreen,
  onStart,
  onResume,
  onToggleFullscreen,
  onRequestReset,
}: CoverScreenProps) {
  return (
    <div className="relative min-h-dvh flex flex-col overflow-hidden academic-grid">
      {/* Ambient subtle radial illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div className="absolute -top-32 left-1/4 h-[460px] w-[560px] rounded-full bg-cyan-500/10 blur-[110px]" />
        <div className="absolute top-1/3 -right-24 h-[520px] w-[520px] rounded-full bg-violet-600/12 blur-[120px]" />
        <div className="absolute -bottom-36 left-1/3 h-[380px] w-[480px] rounded-full bg-blue-600/10 blur-[110px]" />
      </div>

      {/* Top utility bar — minimal single row */}
      <header className="relative z-10 flex items-center justify-between gap-6 px-6 md:px-10 py-5 border-b border-slate-800/70">
        <span className="font-display text-sm md:text-base font-bold tracking-wide text-slate-100 whitespace-nowrap shrink-0">
          {APP_BRAND}
        </span>
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleFullscreen}
            aria-label={isFullscreen ? 'Keluar dari layar penuh' : 'Masuk layar penuh'}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-slate-300 hover:text-cyan-200 border border-slate-700/80 hover:border-cyan-500/50 rounded-lg bg-slate-900/60 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{isFullscreen ? 'Keluar Penuh' : 'Layar Penuh'}</span>
          </button>
        </div>
      </header>

      {/* Main Split Hero */}
      <main className="relative z-10 flex-1 flex items-center px-6 md:px-10 lg:px-16 py-10 md:py-14">
        <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Typographic Anchor */}
          <div className="lg:col-span-7 space-y-7">
            <div className="animate-fade-up flex items-center gap-3 text-xs md:text-sm font-medium text-cyan-300/90 tracking-wide">
              <span>Simulasi SNBT 2027</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>20 Soal HOTS</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>Skala IRT 2PL</span>
            </div>

            <div className="animate-fade-up-delay-1 space-y-3">
              <h1
                className="font-display font-extrabold tracking-tight text-white leading-[1.05]"
                style={{ fontSize: 'clamp(2.15rem, 4.4vw, 3.85rem)', textWrap: 'balance' }}
              >
                PENGETAHUAN DAN PEMAHAMAN UMUM
                <span className="block mt-2 bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">
                  GACOR MISTER JONAS 3
                </span>
              </h1>
              <p className="text-base md:text-lg font-medium text-slate-300 tracking-wide max-w-2xl">
                {APP_SUBTITLE}
              </p>
            </div>

            <p className="animate-fade-up-delay-1 text-sm md:text-base text-slate-400 leading-relaxed max-w-xl">
              Paket latihan terstruktur berisi {TOTAL_QUESTIONS} soal penalaran bahasa tingkat tinggi
              dalam 5 kelompok stimulus asli, dilengkapi pembahasan formal, cara cepat, narator suara
              otomatis, dan estimasi skor simulasi IRT 2PL.
            </p>

            {/* Primary CTA Cluster */}
            <div className="animate-fade-up-delay-2 flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onStart}
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 text-sm md:text-base font-semibold text-slate-950 bg-gradient-to-r from-cyan-300 via-sky-300 to-violet-300 hover:from-cyan-200 hover:to-violet-200 rounded-xl shadow-[0_0_28px_-6px_rgba(34,211,238,0.5)] transition-all duration-200 cursor-pointer whitespace-nowrap"
              >
                <span>MULAI LATIHAN</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              {hasSavedProgress && (
                <button
                  type="button"
                  onClick={onResume}
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-cyan-200 border border-cyan-500/40 hover:border-cyan-400 bg-slate-900/75 hover:bg-slate-800/80 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Lanjutkan ({answeredCount}/{TOTAL_QUESTIONS})</span>
                </button>
              )}

              {hasSavedProgress && (
                <button
                  type="button"
                  onClick={onRequestReset}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-400 hover:text-rose-300 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Progres</span>
                </button>
              )}
            </div>

            {/* Quiet Unboxed Specifications Row */}
            <div className="animate-fade-up-delay-2 pt-6 border-t border-slate-800/80 grid grid-cols-3 gap-6 max-w-lg">
              <div>
                <div className="font-mono text-2xl font-semibold text-white tabular-nums">
                  {TOTAL_QUESTIONS}
                </div>
                <div className="text-xs text-slate-400 mt-0.5">Butir Soal HOTS</div>
              </div>
              <div>
                <div className="font-mono text-2xl font-semibold text-white tabular-nums">
                  {RECOMMENDED_MINUTES} mnt
                </div>
                <div className="text-xs text-slate-400 mt-0.5">Target Simulasi</div>
              </div>
              <div>
                <div className="font-mono text-2xl font-semibold text-white tabular-nums">
                  200–800
                </div>
                <div className="text-xs text-slate-400 mt-0.5">Skala IRT 2PL</div>
              </div>
            </div>
          </div>

          {/* Right Bespoke Futuristic Academic Constellation Artwork (SVG) */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <div className="relative w-full max-w-md aspect-square animate-float-slow">
              <svg
                viewBox="0 0 420 420"
                className="w-full h-full drop-shadow-[0_0_40px_rgba(56,189,248,0.16)]"
                role="img"
                aria-label="Ilustrasi jaringan pengetahuan, buku terbuka, dan simbol penalaran akademik"
              >
                <defs>
                  <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.28" />
                    <stop offset="55%" stopColor="#6366f1" stopOpacity="0.14" />
                    <stop offset="100%" stopColor="#050914" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.7" />
                    <stop offset="50%" stopColor="#6366f1" stopOpacity="0.55" />
                    <stop offset="100%" stopColor="#d946ef" stopOpacity="0.65" />
                  </linearGradient>
                  <linearGradient id="bookGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#38bdf8" />
                    <stop offset="100%" stopColor="#a78bfa" />
                  </linearGradient>
                </defs>

                {/* Ambient halo */}
                <circle cx="210" cy="210" r="195" fill="url(#coreGlow)" />

                {/* Orbital academic rings */}
                <circle
                  cx="210"
                  cy="210"
                  r="168"
                  fill="none"
                  stroke="rgba(148,163,184,0.16)"
                  strokeWidth="1"
                  strokeDasharray="4 8"
                />
                <circle
                  cx="210"
                  cy="210"
                  r="134"
                  fill="none"
                  stroke="url(#ringGrad)"
                  strokeWidth="1.25"
                  opacity="0.75"
                />
                <ellipse
                  cx="210"
                  cy="210"
                  rx="176"
                  ry="74"
                  fill="none"
                  stroke="rgba(56,189,248,0.28)"
                  strokeWidth="1"
                  transform="rotate(-24 210 210)"
                />
                <ellipse
                  cx="210"
                  cy="210"
                  rx="176"
                  ry="74"
                  fill="none"
                  stroke="rgba(167,139,250,0.24)"
                  strokeWidth="1"
                  transform="rotate(28 210 210)"
                />

                {/* Knowledge network edges */}
                <g stroke="rgba(125,211,252,0.34)" strokeWidth="1.1">
                  <line x1="92" y1="118" x2="210" y2="96" />
                  <line x1="210" y1="96" x2="328" y2="132" />
                  <line x1="328" y1="132" x2="314" y2="278" />
                  <line x1="314" y1="278" x2="210" y2="326" />
                  <line x1="210" y1="326" x2="104" y2="282" />
                  <line x1="104" y1="282" x2="92" y2="118" />
                  <line x1="92" y1="118" x2="162" y2="178" />
                  <line x1="328" y1="132" x2="258" y2="178" />
                  <line x1="210" y1="96" x2="210" y2="152" />
                  <line x1="210" y1="326" x2="210" y2="262" />
                </g>

                {/* Central Open Book + Reasoning Prism */}
                <g transform="translate(210,210)">
                  {/* Hexagon inner frame */}
                  <polygon
                    points="0,-78 68,-39 68,39 0,78 -68,39 -68,-39"
                    fill="rgba(15,23,42,0.82)"
                    stroke="url(#ringGrad)"
                    strokeWidth="1.6"
                  />
                  {/* Stylized Open Book */}
                  <path
                    d="M -42 -12 C -26 -22, -10 -18, 0 -8 C 10 -18, 26 -22, 42 -12 L 42 26 C 26 18, 10 20, 0 30 C -10 20, -26 18, -42 26 Z"
                    fill="rgba(30,41,59,0.9)"
                    stroke="url(#bookGrad)"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <line x1="0" y1="-8" x2="0" y2="30" stroke="#38bdf8" strokeWidth="1.5" opacity="0.9" />
                  {/* Book page lines */}
                  <g stroke="rgba(148,163,184,0.45)" strokeWidth="1.4" strokeLinecap="round">
                    <line x1="-30" y1="-2" x2="-10" y2="2" />
                    <line x1="-30" y1="7" x2="-10" y2="11" />
                    <line x1="-30" y1="16" x2="-14" y2="19" />
                    <line x1="10" y1="2" x2="30" y2="-2" />
                    <line x1="10" y1="11" x2="30" y2="7" />
                    <line x1="14" y1="19" x2="30" y2="16" />
                  </g>
                  {/* Logic Node Above Book */}
                  <circle cx="0" cy="-40" r="5" fill="#22d3ee" />
                  <circle cx="0" cy="-40" r="11" fill="none" stroke="#22d3ee" strokeWidth="1" opacity="0.55" />
                  <text
                    x="0"
                    y="56"
                    textAnchor="middle"
                    fill="#cbd5e1"
                    fontFamily="JetBrains Mono, monospace"
                    fontSize="11"
                    letterSpacing="2.2"
                  >
                    SNBT · 2027
                  </text>
                </g>

                {/* Glowing network nodes */}
                <g>
                  <circle className="animate-node-breathe" cx="92" cy="118" r="5.5" fill="#22d3ee" />
                  <circle className="animate-node-breathe" style={{ animationDelay: '0.6s' }} cx="210" cy="96" r="4.5" fill="#818cf8" />
                  <circle className="animate-node-breathe" style={{ animationDelay: '1.2s' }} cx="328" cy="132" r="6" fill="#d946ef" />
                  <circle className="animate-node-breathe" style={{ animationDelay: '1.8s' }} cx="314" cy="278" r="5" fill="#38bdf8" />
                  <circle className="animate-node-breathe" style={{ animationDelay: '2.4s' }} cx="210" cy="326" r="4.5" fill="#a78bfa" />
                  <circle className="animate-node-breathe" style={{ animationDelay: '0.9s' }} cx="104" cy="282" r="5.5" fill="#22d3ee" />
                </g>
              </svg>
            </div>
          </div>
        </div>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="relative z-10 px-6 md:px-10 py-4 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
        <span>{APP_BRAND} · Edisi Penalaran Umum SNBT 2027</span>
        <span>Disimpan otomatis di peramban · Pendekatan simulasi IRT 2PL</span>
      </footer>
    </div>
  );
}
