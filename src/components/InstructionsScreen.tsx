import { ArrowLeft, ArrowRight, BookOpen, BrainCircuit, Volume2 } from 'lucide-react';
import { APP_BRAND, RECOMMENDED_MINUTES, STIMULUS_GROUPS, TOTAL_QUESTIONS } from '../data/questions';

interface InstructionsScreenProps {
  onBack: () => void;
  onBeginExam: () => void;
}

export function InstructionsScreen({ onBack, onBeginExam }: InstructionsScreenProps) {
  return (
    <div className="min-h-dvh flex flex-col bg-[#050914]">
      <header className="flex items-center justify-between gap-4 px-6 md:px-10 py-4 border-b border-slate-800/80">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-cyan-300 transition-colors cursor-pointer whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Sampul</span>
        </button>
        <span className="font-display text-xs sm:text-sm font-semibold text-slate-200 whitespace-nowrap">
          {APP_BRAND}
        </span>
      </header>

      <main className="flex-1 flex items-center justify-center px-6 py-10 md:py-14">
        <div className="w-full max-w-4xl space-y-8">
          <div className="space-y-2">
            <p className="text-xs font-medium text-cyan-300 tracking-wide">
              Petunjuk Pengerjaan · Try Out SNBT 2027
            </p>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-white tracking-tight">
              Siap Menaklukkan {TOTAL_QUESTIONS} Soal HOTS?
            </h1>
            <p className="text-sm md:text-base text-slate-400 max-w-2xl leading-relaxed">
              Seluruh urutan nomor soal, bentuk stimulus, dan pengelompokan bacaan mempertahankan
              struktur paket sumber dengan rekonstruksi substansi baru yang lebih menantang.
            </p>
          </div>

          {/* 3 concise guide pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-y border-slate-800/80 py-7">
            <div className="space-y-2">
              <BookOpen className="w-5 h-5 text-cyan-300" />
              <h2 className="font-display text-base font-semibold text-white">
                Stimulus Bersama Tetap Utuh
              </h2>
              <p className="text-sm text-slate-400 leading-relaxed">
                Satu wacana ditampilkan berdampingan bersama seluruh soal yang bergantung padanya
                sehingga kamu tidak perlu berpindah halaman saat membaca.
              </p>
            </div>
            <div className="space-y-2">
              <Volume2 className="w-5 h-5 text-violet-300" />
              <h2 className="font-display text-base font-semibold text-white">
                Narator & Pembahasan Ganda
              </h2>
              <p className="text-sm text-slate-400 leading-relaxed">
                Tersedia tombol <strong className="text-slate-200">Buka Pembahasan</strong> pada
                tiap soal dengan versi Formal & Cara Cepat beserta narator suara otomatis.
              </p>
            </div>
            <div className="space-y-2">
              <BrainCircuit className="w-5 h-5 text-sky-300" />
              <h2 className="font-display text-base font-semibold text-white">
                Simulasi Skor IRT 2PL (200–800)
              </h2>
              <p className="text-sm text-slate-400 leading-relaxed">
                Setiap butir memiliki parameter daya pembeda dan kesulitan simulasi. Estimasi
                menggunakan metode EAP Bayesian—transparan sebagai skor latihan.
              </p>
            </div>
          </div>

          {/* Group Blueprint Table */}
          <div className="space-y-3">
            <h2 className="font-display text-lg font-semibold text-white">
              Peta Kelompok Stimulus
            </h2>
            <div className="overflow-x-auto rounded-xl border border-slate-800/90 bg-slate-950/60">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-slate-800/80 text-xs text-slate-400">
                    <th className="py-3 px-4 font-medium">Kelompok</th>
                    <th className="py-3 px-4 font-medium">Nomor Soal</th>
                    <th className="py-3 px-4 font-medium">Bentuk Stimulus</th>
                    <th className="py-3 px-4 font-medium text-right">Jumlah</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {STIMULUS_GROUPS.map((group) => (
                    <tr key={group.id} className="hover:bg-slate-900/50 transition-colors">
                      <td className="py-3 px-4 font-medium text-slate-100">{group.label}</td>
                      <td className="py-3 px-4 font-mono text-xs text-cyan-300 tabular-nums">
                        {group.questionNumbers.length > 1
                          ? `${group.questionNumbers[0]}–${group.questionNumbers[group.questionNumbers.length - 1]}`
                          : `${group.questionNumbers[0]}`}
                      </td>
                      <td className="py-3 px-4 text-slate-300">
                        {group.stimulusType === 'wacana'
                          ? 'Wacana / Paragraf Bernomor'
                          : 'Korpus Kalimat Bahasa Hipotetis'}
                      </td>
                      <td className="py-3 px-4 text-right font-mono text-slate-200 tabular-nums">
                        {group.questionNumbers.length}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Transparent IRT Note */}
          <p className="text-xs text-slate-400 leading-relaxed border border-slate-800/80 bg-slate-900/40 rounded-xl p-4">
            <strong className="text-slate-200">Catatan Transparansi Skor:</strong> Skor akhir
            200–800 dihasilkan oleh model simulasi Item Response Theory (IRT) 2PL berbasis
            parameter kesulitan dan daya pembeda ilustratif untuk latihan mandiri. Skor ini bukan
            skor resmi SNBT maupun hasil kalibrasi IRT resmi SNPMB. Target waktu latihan yang
            disarankan adalah {RECOMMENDED_MINUTES} menit tanpa pengurangan nilai untuk jawaban salah.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-2">
            <button
              type="button"
              onClick={onBack}
              className="px-5 py-3 text-sm font-medium text-slate-300 hover:text-white border border-slate-700/80 rounded-xl transition-colors cursor-pointer"
            >
              Kembali
            </button>
            <button
              type="button"
              onClick={onBeginExam}
              className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm md:text-base font-semibold text-slate-950 bg-gradient-to-r from-cyan-300 via-sky-300 to-violet-300 hover:from-cyan-200 hover:to-violet-200 rounded-xl shadow-[0_0_24px_-6px_rgba(34,211,238,0.45)] transition-all cursor-pointer"
            >
              <span>MULAI MENGERJAKAN</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
