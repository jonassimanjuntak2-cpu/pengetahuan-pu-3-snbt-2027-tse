import type {
  CompetencyBreakdown,
  CompetencyDomain,
  IrtSimulationResult,
  QuestionItem,
} from '../types/quiz';

/**
 * 2-Parameter Logistic (2PL) Item Response Theory probability function:
 * P(correct | theta, a, b) = 1 / (1 + exp(-D * a * (theta - b)))
 * We use the standard logistic metric (D = 1.0).
 */
export function irt2plProbability(theta: number, a: number, b: number): number {
  const z = a * (theta - b);
  if (z > 35) return 1;
  if (z < -35) return 0;
  return 1 / (1 + Math.exp(-z));
}

/**
 * Fisher Information of a 2PL item at ability level theta:
 * I(theta) = a^2 * P(theta) * (1 - P(theta))
 */
export function irt2plInformation(theta: number, a: number, b: number): number {
  const p = irt2plProbability(theta, a, b);
  return a * a * p * (1 - p);
}

/**
 * Standard normal prior log density (up to an additive constant).
 */
function standardNormalDensity(theta: number): number {
  return Math.exp(-0.5 * theta * theta) / Math.sqrt(2 * Math.PI);
}

/**
 * Converts latent ability theta to the 200-800 simulation reporting scale.
 * Linear transformation: score = 500 + 100 * theta, clamped strictly to [200, 800].
 */
export function thetaToScaleScore(theta: number): number {
  const raw = Math.round(500 + 100 * theta);
  return Math.max(200, Math.min(800, raw));
}

/**
 * Estimates latent ability (theta) using Expected A Posteriori (EAP) under a
 * 2PL IRT model with a standard normal prior N(0, 1) over [-4, 4].
 *
 * Unanswered items are scored as incorrect in this try-out simulation (standard
 * SNBT no-penalty convention where blank items receive no credit), while also
 * being tracked separately in counts.
 */
export function estimateIrt2plEap(
  questions: QuestionItem[],
  answers: Record<number, number>
): { theta: number; standardError: number } {
  const minTheta = -4.0;
  const maxTheta = 4.0;
  const steps = 160; // delta = 0.05
  const stepSize = (maxTheta - minTheta) / steps;

  const grid: number[] = [];
  const logWeights: number[] = [];

  for (let i = 0; i <= steps; i++) {
    const theta = minTheta + i * stepSize;
    grid.push(theta);

    let logLikelihood = Math.log(standardNormalDensity(theta));
    for (const q of questions) {
      const selected = answers[q.id];
      const isCorrect = selected !== undefined && selected === q.correctIndex;
      const p = Math.min(1 - 1e-12, Math.max(1e-12, irt2plProbability(theta, q.irtA, q.irtB)));
      logLikelihood += isCorrect ? Math.log(p) : Math.log(1 - p);
    }
    logWeights.push(logLikelihood);
  }

  // Numerical stability: shift by max log weight before exponentiating
  const maxLog = Math.max(...logWeights);
  let sumWeight = 0;
  let weightedMean = 0;

  const weights = logWeights.map((lw) => {
    const w = Math.exp(lw - maxLog);
    sumWeight += w;
    return w;
  });

  if (sumWeight === 0 || !Number.isFinite(sumWeight)) {
    return { theta: 0, standardError: 1 };
  }

  for (let i = 0; i <= steps; i++) {
    weightedMean += (weights[i] / sumWeight) * grid[i];
  }

  let variance = 0;
  for (let i = 0; i <= steps; i++) {
    const diff = grid[i] - weightedMean;
    variance += (weights[i] / sumWeight) * diff * diff;
  }

  return {
    theta: Number(weightedMean.toFixed(4)),
    standardError: Number(Math.sqrt(Math.max(0.01, variance)).toFixed(4)),
  };
}

function getPerformanceBand(score: number): IrtSimulationResult['performanceBand'] {
  if (score >= 700) {
    return {
      title: 'Penguasaan Penalaran Sangat Tinggi',
      summary:
        'Estimasi simulasi menunjukkan kamu konsisten menaklukkan soal-soal HOTS berdaya pembeda tinggi, termasuk sintaksis inversi, morfologi kompleks, dan kode bahasa.',
      motivation:
        'Luar biasa! Pertahankan ketajaman analisis ini dengan latihan simulasi berbatas waktu agar stabil saat hari-H SNBT 2027.',
      colorTone: 'cyan',
    };
  }
  if (score >= 580) {
    return {
      title: 'Penguasaan Penalaran Kuat',
      summary:
        'Kamu sudah menguasai sebagian besar konsep inti Pengetahuan dan Pemahaman Umum, serta cukup tangguh menghadapi distraktor jebakan tingkat menengah hingga tinggi.',
      motivation:
        'Tinggal selangkah lagi menembus zona elite! Fokus bedah soal-soal berstatus "Prioritas Utama" menggunakan pembahasan cara cepat.',
      colorTone: 'emerald',
    };
  }
  if (score >= 460) {
    return {
      title: 'Fondasi Berkembang',
      summary:
        'Pemahamanmu terhadap ide dasar bacaan sudah berjalan baik, tetapi masih rentan terhadap pengecoh halus pada kalimat efektif, makna kias, atau penalaran struktural.',
      motivation:
        'Jangan kecil hati! Pola soal SNBT sangat bisa dilatih. Baca ulang pembahasan formal pada soal yang keliru lalu uji kembali strateginya.',
      colorTone: 'amber',
    };
  }
  return {
    title: 'Tahap Penguatan Dasar',
    summary:
      'Hasil simulasi ini menunjukkan perlunya penguatan sistematis pada identifikasi pola kalimat, relasi makna leksikal, dan ketelitian membaca rujukan antarparagraf.',
    motivation:
      'Setiap skor hebat berawal dari titik jujur hari ini. Pelajari satu kelompok teks per sesi sambil menyimak narator agar nalar bahasamu makin peka!',
    colorTone: 'rose',
  };
}

const DOMAIN_ADVICE: Record<CompetencyDomain, string> = {
  'Kohesi & Struktur Paragraf':
    'Latih teknik memetakan rujukan anaforis ("situasi ini", "usulan tersebut") dan konjungsi antar/intrakalimat agar tidak tertipu batas paragraf.',
  'Semantik & Relasi Makna':
    'Perkaya kosakata KBBI (hipernim, antonim, makna kias, asosiasi kata) dan biasakan membuat kalimat jembatan untuk soal analogi.',
  'Sintaksis & Kalimat Efektif':
    'Biasakan mengurai fungsi S–P–O–Pel–K sebelum menilai kesepolaan kalimat inversi, serta waspadai pleonasme dan ragam cakapan.',
  'Morfologi & Pembentukan Kata':
    'Kuasai uji substitusi makna konfiks (seperti peN-an dan ke-an) serta uji sisip kata untuk mengenali pasangan kata tetap.',
  'Penalaran Bahasa Hipotetis':
    'Biasakan mencatat irisan kosakata dalam tabel mini lalu pisahkan pola urutan kata aktif, pasif, dan partikel negasi sebelum menerjemahkan.',
};

export function evaluateTryOut(
  questions: QuestionItem[],
  answers: Record<number, number>
): IrtSimulationResult {
  const totalQuestions = questions.length;
  let correctCount = 0;
  let wrongCount = 0;
  let unansweredCount = 0;

  for (const q of questions) {
    const selected = answers[q.id];
    if (selected === undefined) {
      unansweredCount++;
    } else if (selected === q.correctIndex) {
      correctCount++;
    } else {
      wrongCount++;
    }
  }

  const { theta, standardError } = estimateIrt2plEap(questions, answers);
  const score = thetaToScaleScore(theta);
  const rawRatio = totalQuestions > 0 ? correctCount / totalQuestions : 0;
  const accuracyPercent = Math.round(rawRatio * 100);

  // Competency breakdown
  const domainOrder: CompetencyDomain[] = [
    'Kohesi & Struktur Paragraf',
    'Semantik & Relasi Makna',
    'Sintaksis & Kalimat Efektif',
    'Morfologi & Pembentukan Kata',
    'Penalaran Bahasa Hipotetis',
  ];

  const competencies: CompetencyBreakdown[] = domainOrder
    .map((domain) => {
      const items = questions.filter((q) => q.competency === domain);
      const total = items.length;
      if (total === 0) return null;
      const correct = items.filter((q) => answers[q.id] === q.correctIndex).length;
      const accuracy = Math.round((correct / total) * 100);
      const avgDifficulty = Number(
        (items.reduce((acc, q) => acc + q.irtB, 0) / total).toFixed(2)
      );
      const status: CompetencyBreakdown['status'] =
        accuracy >= 75 ? 'Kuat' : accuracy >= 50 ? 'Perlu Penguatan' : 'Prioritas Utama';
      return { domain, correct, total, accuracy, avgDifficulty, status };
    })
    .filter((entry): entry is CompetencyBreakdown => entry !== null);

  // Prioritize recommendations by weakest accuracy first
  const sortedWeak = [...competencies]
    .sort((a, b) => a.accuracy - b.accuracy || b.avgDifficulty - a.avgDifficulty)
    .filter((c) => c.accuracy < 100);

  const recommendations: string[] =
    sortedWeak.length > 0
      ? sortedWeak.slice(0, 3).map((c) => `${c.domain} (${c.accuracy}%): ${DOMAIN_ADVICE[c.domain]}`)
      : [
          'Seluruh domain kompetensi meraih akurasi 100%. Pertahankan konsistensi dengan menargetkan penyelesaian di bawah 15 menit sambil meninjau kembali pembahasan cara cepat.',
        ];

  const itemDiagnostics = questions.map((q) => {
    const selected = answers[q.id];
    const isAnswered = selected !== undefined;
    const isCorrect = isAnswered && selected === q.correctIndex;
    return {
      questionId: q.id,
      groupId: q.groupId,
      competency: q.competency,
      isCorrect,
      isAnswered,
      irtA: q.irtA,
      irtB: q.irtB,
      expectedProb: Number(irt2plProbability(theta, q.irtA, q.irtB).toFixed(3)),
      information: Number(irt2plInformation(theta, q.irtA, q.irtB).toFixed(3)),
    };
  });

  return {
    theta,
    standardError,
    score,
    correctCount,
    wrongCount,
    unansweredCount,
    totalQuestions,
    accuracyPercent,
    rawRatio,
    performanceBand: getPerformanceBand(score),
    competencies,
    recommendations,
    itemDiagnostics,
  };
}
