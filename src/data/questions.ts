import type { QuestionItem, StimulusGroup } from '../types/quiz';

export const APP_TITLE = 'PENGETAHUAN DAN PEMAHAMAN UMUM GACOR MISTER JONAS 3';
export const APP_SUBTITLE = 'LATIHAN INTENSIF DAN SIMULASI TRY OUT SNBT 2027';
export const APP_BRAND = 'BY MISTER JONAS';

export const STIMULUS_GROUPS: StimulusGroup[] = [
  {
    id: 'teks-1',
    label: 'Teks 1',
    shortTitle: 'Kelompok 1 · Teks 1 (Soal 1–5)',
    instruction: 'Bacalah tulisan di bawah ini dengan saksama untuk menjawab soal 01 s.d. 05!',
    stimulusType: 'wacana',
    language: 'id',
    sourceNote: 'Naskah rekonstruksi HOTS bertema keamanan siber transportasi publik (setara struktur Teks 1 PDF sumber).',
    questionNumbers: [1, 2, 3, 4, 5],
    paragraphs: [
      {
        id: 't1-p1',
        sentences: [
          {
            number: 1,
            text: 'Gangguan peretasan terhadap sistem penjadwalan transportasi laut dan udara kembali terjadi pada kuartal terakhir.',
          },
          {
            number: 2,
            text: 'Dalam rentang dua pekan, tercatat tiga serangan siber terkoordinasi yang melumpuhkan portal pemesanan tiket feri antarpulau serta papan navigasi bandara perintis.',
            highlightPhrase: 'feri',
          },
          {
            number: 3,
            text: 'Akibatnya, ribuan penumpang telantar di dermaga hingga berjam-jam tanpa kepastian jadwal keberangkatan.',
          },
          {
            number: 4,
            text: 'Situasi ini memicu kerentanan logistik sekaligus mengikis rasa aman masyarakat terhadap infrastruktur layanan publik berbasis digital.',
          },
          {
            number: 5,
            text: 'Menanggapi krisis tersebut, sejumlah pakar keamanan siber mendesak agar penanganan kasus tidak berhenti pada pemidanaan pelaku semata.',
          },
          {
            number: 6,
            text: 'Dalam usulan tersebut, tercakup kombinasi antara denda perdata maksimal, audit forensik terbuka, dan pembatasan akses perangkat digital.',
          },
          {
            number: 7,
            text: 'Mekanisme ini mewajibkan pelaku mengikuti rehabilitasi etika teknologi selama masa pengawasan.',
          },
          {
            number: 8,
            text: 'Pendekatan berlapis tersebut diyakini mampu menutup celah residivisme sekaligus memulihkan kepercayaan publik.',
          },
        ],
      },
      {
        id: 't1-p2',
        sentences: [
          {
            number: 9,
            text: 'Dampak teknis yang paling mencolok adalah rusaknya basis data jadwal kapal lintas selat sehingga dua armada penumpang tidak dapat berlayar selama empat hari.',
          },
          {
            number: 10,
            text: 'Otoritas pelabuhan menegaskan bahwa gangguan semacam itu bukan sekadar pelanggaran administratif, melainkan ancaman terhadap mobilitas nasional.',
          },
          {
            number: 11,
            text: 'Selama proses pemulihan berlangsung, regulator mengoperasikan pencatatan manual guna menekan laju penumpukan logistik.',
            highlightPhrase: 'pencatatan',
          },
          {
            number: 12,
            text: 'Selain menghambat distribusi pangan pokok ke wilayah kepulauan, kelumpuhan sistem tersebut juga mendongkrak biaya operasional perusahaan pelayaran.',
            highlightPhrase: 'Selain',
          },
        ],
      },
    ],
    footerMotivation:
      'Otak boleh berasap dikit, asal jangan sampai kalah fokus dari distraktor yang sok pintar!',
  },
  {
    id: 'teks-2',
    label: 'Teks 2',
    shortTitle: 'Kelompok 2 · Teks 2 (Soal 6–10)',
    instruction: 'Bacalah tulisan di bawah ini dengan saksama untuk menjawab soal 06 s.d. 10!',
    stimulusType: 'wacana',
    language: 'id',
    sourceNote: 'Naskah rekonstruksi HOTS bertema sejarah maritim dan tragedi ekspedisi (setara struktur Teks 2 PDF sumber; Soal 10 ikut merujuk paragraf dua Teks 2).',
    questionNumbers: [6, 7, 8, 9, 10],
    paragraphs: [
      {
        id: 't2-p1',
        sentences: [
          {
            number: 1,
            text: 'Kapal riset Nusantara Bahari IX kerap dianggap sekadar kisah legenda maritim, padahal kapal ini benar-benar tercatat dalam arsip hidrografi nasional.',
          },
          {
            number: 2,
            text: 'Dibangun di galangan kapal Surabaya pada tahun 1939, kapal kayu berlambung baja tersebut awalnya dirancang untuk memetakan terumbu karang di perairan timur.',
          },
          {
            number: 3,
            text: 'Nama kapal itu menghormati tradisi pelaut Nusantara yang terkenal dalam navigasi berbasis rasi bintang.',
          },
          {
            number: 4,
            text: 'Sebelum mengalami tragedi, kapal ini pernah mengangkut tim geofisika saat meneliti palung terpencil di Laut Banda.',
          },
          {
            number: 5,
            text: 'Sebagai embrio jaringan survei kelautan modern di Indonesia, kapal ini secara rutin menempuh jalur Makassar–Ambon–Ternate.',
            highlightPhrase: 'embrio',
          },
          {
            number: 6,
            text: 'Pada pelayaran terakhirnya dari Ambon menuju Kupang, badai muson memaksa kru mengubah haluan.',
          },
        ],
      },
      {
        id: 't2-p2',
        sentences: [
          {
            number: 7,
            text: 'Kapal yang saat itu dipimpin oleh Kapten H. Sitorus karam pada Maret 1954 setelah mengalami kerusakan kemudi di perairan selatan Flores.',
          },
          {
            number: 8,
            text: 'Lokasi tenggelamnya berada sekitar 18 mil laut sebelah barat daya Pulau Alor, di zona arus deras yang menyulitkan operasi penyelamatan.',
          },
          {
            number: 9,
            text: 'Secara teknis, usia kapal baru menginjak 15 tahun sehingga kondisinya masih dinilai layak berlayar untuk misi jarak menengah.',
            highlightPhrase: 'menginjak',
          },
          {
            number: 10,
            text: 'Karamnya kapal tersebut [...] muatan instrumen geofisika yang melampaui ambang batas [...] lambung bawah retak dan air laut masuk ke ruang mesin.',
            isBlank: true,
          },
          {
            number: 11,
            text: 'Dokumen muatan mencatat kapal itu membawa 118 ton peralatan baja serta empat kapsul sonar yang masing-masing berbobot 2,5 ton.',
          },
          {
            number: 12,
            text: 'Dari manifest pelayaran, terdapat 180 orang di atas kapal yang terdiri atas kru, peneliti, serta teknisi lapangan.',
          },
          {
            number: 13,
            text: 'Berdasarkan laporan evakuasi resmi, 109 orang berhasil diselamatkan, 47 orang dinyatakan meninggal dunia, sedangkan 24 lainnya tidak pernah ditemukan.',
          },
        ],
      },
    ],
    footerMotivation:
      'Kapal saja bisa karam kalau kelebihan beban; pikiranmu jangan diisi panik sebelum membaca pelan-pelan!',
  },
  {
    id: 'teks-3',
    label: 'Teks 3',
    shortTitle: 'Kelompok 3 · Teks 3 (Soal 11–15)',
    instruction: 'Bacalah tulisan di bawah ini dengan saksama untuk menjawab soal 11 s.d. 15!',
    stimulusType: 'wacana',
    language: 'id',
    sourceNote: 'Naskah rekonstruksi HOTS bertema fisiologi tidur dan kesehatan remaja (setara struktur Teks 3 PDF sumber).',
    questionNumbers: [11, 12, 13, 14, 15],
    paragraphs: [
      {
        id: 't3-p1',
        sentences: [
          {
            number: 1,
            text: 'Beberapa faktor biologis membuat seseorang tetap merasa letih meskipun telah beristirahat sepanjang malam.',
            highlightPhrase: 'letih',
          },
          {
            number: 2,
            text: 'Salah satu pemicu utamanya adalah gangguan ritme sirkadian yang mengacaukan produksi hormon melatonin.',
          },
          {
            number: 3,
            text: 'Pada kondisi ini, otak gagal menafsirkan sinyal gelap dari lingkungan sehingga tubuh kesulitan memasuki fase tidur dalam.',
            highlightPhrase: 'dari lingkungan',
          },
          {
            number: 4,
            text: 'Akibatnya, proses regenerasi sel otot serta pemulihan jaringan saraf berlangsung lambat dan tidak tuntas.',
            highlightPhrase: 'tidak tuntas',
          },
          {
            number: 5,
            text: 'Alhasil, penderita akan bangun dengan tubuh terasa berat karena kebutuhan istirahat biologisnya belum terpenuhi.',
            highlightPhrase: 'belum terpenuhi',
          },
          {
            number: 6,
            text: 'Selain gangguan ritme tubuh, rasa lelah berkepanjangan juga dapat dipicu oleh konsumsi kafein berlebih pada sore hari.',
          },
          {
            number: 7,
            text: 'Konsumsi tersebut sering bikin seseorang terjaga lebih lama dan merusak kualitas tidur tanpa disadari.',
          },
        ],
      },
      {
        id: 't3-p2',
        sentences: [
          {
            number: 8,
            text: 'Perubahan metabolisme selama masa pertumbuhan remaja pun turut memengaruhi pola tidur harian.',
          },
          {
            number: 9,
            text: 'Kebutuhan tidur remaja meningkat karena hormon pertumbuhan diproduksi secara optimal pada fase istirahat malam.',
          },
          {
            number: 10,
            text: 'Mekanisme ini berperan dalam memperkuat kepadatan tulang sekaligus menjaga kestabilan emosi ke tahap dewasa.',
          },
          {
            number: 11,
            text: 'Tambahan pula, tidur teratur membantu mengatur keseimbangan emosi guna mendukung konsentrasi belajar jangka panjang.',
          },
          {
            number: 12,
            text: 'Di sisi lain, kelelahan ekstrem yang tidak kunjung mereda tetap perlu diwaspadai sebagai indikasi anemia atau gangguan tiroid.',
            highlightPhrase: 'kelelahan',
          },
        ],
      },
    ],
    footerMotivation:
      'Jangan begadang meratapi soal sulit—tidur cukup bikin otak tajam, latihan rutin bikin skor meroket!',
  },
  {
    id: 'teks-4',
    label: 'Teks 4',
    shortTitle: 'Kelompok 4 · Teks 4 (Soal 16–19)',
    instruction: 'Bacalah tulisan di bawah ini dengan saksama untuk menjawab soal 16 s.d. 19!',
    stimulusType: 'wacana',
    language: 'id',
    sourceNote: 'Naskah rekonstruksi HOTS bertema krisis air perkotaan dan mitigasi berbasis sensor (setara struktur Teks 4 PDF sumber).',
    questionNumbers: [16, 17, 18, 19],
    paragraphs: [
      {
        id: 't4-p1',
        sentences: [
          {
            number: 1,
            text: 'Meskipun sering disebut krisis iklim, perubahan cuaca ekstrem bukan satu-satunya pemicu alami kekeringan perkotaan.',
          },
          {
            number: 2,
            text: 'Aktivitas manusia justru menjadi faktor paling menentukan di balik menyusutnya cadangan air tanah.',
          },
          {
            number: 3,
            text: 'Raka Pratama selaku Kepala Dinas Sumber Daya Air—diamini Nadia Kusuma sebagai peneliti hidrologi nasional—mengungkapkan bahwa 62 persen wilayah resapan kota telah beralih fungsi yang disinyalir adanya proyek reklamasi oleh pengembang lokal.',
            highlightPhrase: 'diamini',
          },
          {
            number: 4,
            text: 'Selain alih fungsi lahan, penurunan debit sungai juga diperparah oleh tingginya kepadatan hunian di kawasan bantaran.',
          },
          {
            number: 5,
            text: 'Wilayah dengan laju urbanisasi tidak terkendali secara signifikan akan menekan daya dukung ekosistem air.',
            highlightPhrase: 'daya dukung',
          },
          {
            number: 6,
            text: 'Kondisi tersebut kian rumit ketika muncul persoalan sistemik, seperti penyedotan sumur bor ilegal, limbah domestik, hingga kebocoran jaringan pipa.',
          },
        ],
      },
      {
        id: 't4-p2',
        sentences: [
          {
            number: 7,
            text: 'Mengantisipasi kemarau panjang pada 2027, pemerintah kota meluncurkan sistem peringatan dini berbasis sensor tekanan pipa.',
          },
          {
            number: 8,
            text: 'Data anomali dari sensor tersebut disiarkan langsung melalui aplikasi layanan warga dalam hitungan menit.',
          },
          {
            number: 9,
            text: 'Langkah ini bertujuan memangkas jeda waktu tanggap sehingga perbaikan dapat dilakukan sebelum pasokan air terhenti total.',
          },
          {
            number: 10,
            text: 'Dalam manajemen krisis air, terdapat masa kritis untuk menentukan prioritas distribusi ke rumah sakit dan fasilitas umum.',
          },
          {
            number: 11,
            text: 'Warga juga diminta memantau jadwal penggiliran pasokan agar tidak terjadi kepanikan pembelian air kemasan.',
          },
          {
            number: 12,
            text: 'Pemerintah setempat menekankan pentingnya kepatuhan bersama terhadap pembatasan penggunaan air untuk keperluan nonesensial.',
          },
          {
            number: 13,
            text: 'Ketika notifikasi penghematan muncul, jangan sampai masyarakat justru bersikap bias dalam menilai ancaman kekeringan.',
          },
          {
            number: 14,
            text: 'Seolah persediaan air tetap melimpah hanya karena keran di rumah masih mengalir lancar pada hari peringatan itu.',
          },
        ],
      },
    ],
    footerMotivation:
      'SNBT tidak menguji siapa yang paling hafal kamus, melainkan siapa yang paling jernih bernalar di tengah jebakan!',
  },
  {
    id: 'bahasa-hipotetis',
    label: 'Bahasa Hipotetis',
    shortTitle: 'Kelompok 5 · Penalaran Bahasa (Soal 20)',
    instruction: 'Cermati korpus kalimat bahasa buatan beserta terjemahannya berikut untuk menjawab soal 20!',
    stimulusType: 'korpus_bahasa',
    language: 'id',
    sourceNote: 'Korpus rekonstruksi HOTS bertema morfologi aktif–pasif, negasi, dan inversi urutan kata (setara tipe Soal 20 PDF sumber).',
    questionNumbers: [20],
    corpusIntro:
      'Diketahui empat kalimat dalam suatu bahasa hipotetis beserta terjemahan bahasa Indonesianya yang akurat:',
    corpus: [
      { source: 'Lemi sariki Kora', translation: 'Guru membimbing Murid' },
      { source: 'Kora sarine Lemi', translation: 'Murid dibimbing Guru' },
      { source: 'Kora nopaki Tavu', translation: 'Pustakawan mengkritik Guru' },
      { source: 'tu Lemi nopane Kora', translation: 'Guru tidak dikritik Murid' },
    ],
    footerMotivation:
      'Satu kode bahasa berhasil kamu pecahkan hari ini, satu langkah lebih dekat menuju kampus impian 2027!',
  },
];

export const QUESTIONS: QuestionItem[] = [
  // ==================== GROUP 1: TEKS 1 (Q1–Q5) ====================
  {
    id: 1,
    groupId: 'teks-1',
    competency: 'Kohesi & Struktur Paragraf',
    subSkill: 'Pemisahan Paragraf Padu',
    prompt:
      'Apabila gagasan dalam paragraf satu Teks 1 dipisahkan menjadi dua paragraf yang paling padu dan utuh, pengelompokan kalimat yang tepat adalah ....',
    options: [
      {
        label: 'A',
        text: '(1-2) dan (3-4-5-6-7-8)',
        analysis:
          'Kurang tepat karena kalimat (3) dan (4) masih menguraikan akibat langsung dan evaluasi atas insiden pada kalimat (1–2), bukan bagian dari usulan solusi pakar.',
      },
      {
        label: 'B',
        text: '(1-2-3) dan (4-5-6-7-8)',
        analysis:
          'Kurang tepat karena pronomina "Situasi ini" pada kalimat (4) merujuk langsung ke insiden penelantaran di kalimat (3), sehingga kalimat (4) tidak boleh dipisah dari blok insiden.',
      },
      {
        label: 'C',
        text: '(1-2-3-4) dan (5-6-7-8)',
        analysis:
          'Tepat! Kalimat (1–4) membangun kesatuan gagasan tentang terjadinya serangan siber beserta dampaknya. Kalimat (5) menandai pergeseran fokus ke respons dan usulan sanksi berlapis hingga kalimat (8).',
      },
      {
        label: 'D',
        text: '(1-2-3-4-5) dan (6-7-8)',
        analysis:
          'Kurang tepat karena kalimat (5) merupakan kalimat topik bagi rekomendasi pakar yang langsung dirinci oleh kalimat (6), (7), dan (8).',
      },
      {
        label: 'E',
        text: '(1-2-3-4-5-6) dan (7-8)',
        analysis:
          'Kurang tepat karena "Mekanisme ini" pada kalimat (7) merujuk langsung kepada rincian kombinasi sanksi di kalimat (6), sehingga memecah keutuhan gagasan solusi.',
      },
    ],
    correctIndex: 2,
    irtA: 1.32,
    irtB: 0.45,
    difficultyLabel: 'Tinggi-HOTS',
    conceptTested: 'Kesatuan Gagasan (Unity) dan Kepaduan (Coherence) Antarparagraf',
    stimulusAnalysis:
      'Paragraf 1 memuat 8 kalimat. Kalimat (1) memperkenalkan peretasan; (2) memerinci 3 serangan; (3) akibat langsung bagi penumpang; (4) evaluasi "Situasi ini" terhadap logistik & rasa aman. Kalimat (5) memakai transisi "Menanggapi krisis tersebut" untuk membuka gagasan baru tentang rekomendasi pakar; (6–8) seluruhnya memerinci dan menutup usulan sanksi berlapis itu.',
    reasoningSteps: [
      'Identifikasi titik perubahan topik utama (topic shift) dalam paragraf 1.',
      'Uji rujukan anaforis: "Situasi ini" (kal. 4) mengunci kal. 4 ke kal. 1–3; "Dalam usulan tersebut" (kal. 6) mengunci kal. 6 ke kal. 5; "Mekanisme ini" (kal. 7) mengunci kal. 7 ke kal. 6.',
      'Batas paling bersih tanpa memutus rujukan maupun gagasan utama berada di antara kalimat (4) dan kalimat (5).',
    ],
    formalExplanation:
      'Pemisahan paragraf yang ideal harus memenuhi prinsip kesatuan ide pokok dan tidak memutus kohesi anaforis. Kalimat (1) hingga (4) berfokus pada paparan masalah aktual dan dampaknya (fenomena peretasan, bukti tiga insiden, penumpang telantar, dan kerentanan logistik). Mulai kalimat (5), frasa transisi "Menanggapi krisis tersebut" menggeser poros pembicaraan menuju gagasan baru, yaitu usulan solusi dan penindakan berlapis dari para pakar keamanan siber. Rincian pada kalimat (6–8) bertumpu langsung pada kalimat (5). Oleh karena itu, pembagian (1-2-3-4) dan (5-6-7-8) adalah satu-satunya struktur yang padu dan utuh.',
    fastExplanation:
      'Cari frasa transisi pembalik arah pembahasan! Kalimat (5) membuka topik baru dengan "Menanggapi krisis tersebut..." yang otomatis menutup blok masalah (1–4) dan memulai blok solusi (5–8). Langsung cek opsi yang membelah di antara 4 dan 5.',
    fastKeywords: ['Situasi ini (kal. 4)', 'Menanggapi krisis tersebut (kal. 5)', 'Dalam usulan tersebut (kal. 6)'],
    conclusion: 'Jawaban paling tepat adalah C: (1-2-3-4) dan (5-6-7-8).',
    language: 'id',
  },
  {
    id: 2,
    groupId: 'teks-1',
    competency: 'Semantik & Relasi Makna',
    subSkill: 'Hipernim (Makna Lebih Luas)',
    prompt:
      'Kata yang secara taksonomi makna memiliki cakupan lebih luas (hipernim) daripada kata feri dalam kalimat (2) adalah ....',
    stemHighlight: 'feri',
    options: [
      {
        label: 'A',
        text: 'armada',
        analysis:
          'Kurang tepat karena "armada" bermakna himpunan/rombongan kapal (relasi kolektif/meronimi), bukan kelas induk jenis objek bagi satu unit feri.',
      },
      {
        label: 'B',
        text: 'dermaga',
        analysis:
          'Kurang tepat karena "dermaga" adalah tempat bersandar kapal (relasi spasial/asosiasi), bukan kategori superordinat dari feri.',
      },
      {
        label: 'C',
        text: 'infrastruktur',
        analysis:
          'Kurang tepat karena "infrastruktur" merujuk pada prasarana fisik/jaringan penunjang (seperti pelabuhan atau jalan), bukan kategori alat angkut bergerak seperti feri.',
      },
      {
        label: 'D',
        text: 'logistik',
        analysis:
          'Kurang tepat karena "logistik" merupakan konsep fungsi pengadaan, penyimpanan, dan distribusi barang, bukan hipernim benda kendaraan.',
      },
      {
        label: 'E',
        text: 'wahana',
        analysis:
          'Tepat! Menurut KBBI, "wahana" berarti kendaraan atau alat pengangkut. Dengan demikian, feri adalah salah satu hiponim di bawah kelas makna wahana.',
      },
    ],
    correctIndex: 4,
    irtA: 1.25,
    irtB: 0.72,
    difficultyLabel: 'Tinggi-HOTS',
    conceptTested: 'Relasi Hipernimi–Hiponimi (Superordinat vs Relasi Kolektif/Asosiatif)',
    stimulusAnalysis:
      'Kalimat (2) menyebut "tiket feri antarpulau". Di sini, feri merujuk pada jenis kapal penyeberangan (alat pengangkut penumpang/kendaraan di air).',
    reasoningSteps: [
      'Uji kalimat penyertaan definisi "X adalah jenis/salah satu Y".',
      'Feri adalah salah satu armada? Tidak tepat secara taksonomi (satu feri ≠ himpunan kapal).',
      'Feri adalah salah satu infrastruktur? Salah (infrastruktur = prasarana tetap).',
      'Feri adalah salah satu wahana (alat pengangkut)? Tepat secara leksikal KBBI!',
    ],
    formalExplanation:
      'Hipernim adalah kata yang cakupannya meliputi makna kata lain (hiponim) dalam relasi "adalah jenis dari". Dalam kalimat (2), kata "feri" merujuk pada kendaraan penyeberangan laut. Uji taksonomi membuktikan bahwa kata "armada" menyatakan relasi kolektif (kumpulan banyak kapal), "dermaga" menyatakan relasi lokasi, "infrastruktur" menyatakan prasarana penunjang tetap, dan "logistik" menyatakan aktivitas distribusi. Hanya "wahana" (dalam KBBI berarti kendaraan atau alat pengangkut) yang menjadi kelas superordinat sejati bagi "feri".',
    fastExplanation:
      'Pakai tes sakti: "[feri] adalah salah satu [opsi]". Buang opsi yang berupa tempat (dermaga), kumpulan (armada), prasarana (infrastruktur), dan aktivitas (logistik). Tersisa satu induk alat angkut: wahana!',
    fastKeywords: ['adalah salah satu ...', 'wahana = alat pengangkut', 'bukan kolektif/armada'],
    conclusion: 'Jawaban paling tepat adalah E: wahana.',
    language: 'id',
  },
  {
    id: 3,
    groupId: 'teks-1',
    competency: 'Kohesi & Struktur Paragraf',
    subSkill: 'Fungsi Konjungsi Intrakalimat',
    prompt:
      'Fungsi kata penghubung Selain pada kalimat (12) dalam membangun logika wacana Teks 1 adalah ....',
    stemHighlight: 'Selain',
    options: [
      {
        label: 'A',
        text: 'mempertentangkan dua akibat ekonomi yang saling berlawanan.',
        analysis:
          'Kurang tepat karena terhambatnya distribusi pangan dan naiknya biaya operasional justru dua kerugian yang searah, bukan bertentangan.',
      },
      {
        label: 'B',
        text: 'menegaskan hubungan sebab-akibat antara dua peristiwa teknis.',
        analysis:
          'Kurang tepat karena menghambat distribusi pangan bukanlah penyebab naiknya biaya operasional pelayaran dalam kalimat itu; keduanya sama-sama akibat kelumpuhan sistem.',
      },
      {
        label: 'C',
        text: 'memperluas informasi dengan menambahkan aspek dampak lain yang sejajar.',
        analysis:
          'Tepat! Struktur "Selain [A], ... juga [B]" menyatakan penjumlahan/penambahan informasi yang setara, yaitu menambahkan kerugian finansial perusahaan pelayaran di samping hambatan distribusi pangan.',
      },
      {
        label: 'D',
        text: 'merinci contoh konkret dari istilah penumpukan logistik di kalimat sebelumnya.',
        analysis:
          'Kurang tepat karena kenaikan biaya operasional perusahaan pelayaran bukan bagian/contoh dari penumpukan logistik fisik, melainkan dampak keuangan tambahan.',
      },
      {
        label: 'E',
        text: 'memperjelas alasan mengapa regulator beralih ke pencatatan manual.',
        analysis:
          'Kurang tepat karena kalimat (12) membahas dampak lanjutan kelumpuhan sistem, bukan alasan prosedural pencatatan manual di kalimat (11).',
      },
    ],
    correctIndex: 2,
    irtA: 1.18,
    irtB: 0.28,
    difficultyLabel: 'Menengah-HOTS',
    conceptTested: 'Fungsi Konjungsi Korelatif Penambahan (Selain ..., ... juga ...)',
    stimulusAnalysis:
      'Kalimat (12): "Selain menghambat distribusi pangan pokok ke wilayah kepulauan, kelumpuhan sistem tersebut juga mendongkrak biaya operasional perusahaan pelayaran." Subjek "kelumpuhan sistem tersebut" menghasilkan dua dampak paralel: [1] menghambat distribusi pangan pokok dan [2] mendongkrak biaya operasional.',
    reasoningSteps: [
      'Amati pasangan konjungsi "Selain ... juga ...".',
      'Evaluasi apakah kedua klausa bertentangan, sebab-akibat, perincian, atau penambahan sejajar.',
      'Keduanya merupakan dampak negatif setara dari penyebab yang sama (kelumpuhan sistem), sehingga fungsinya adalah penambahan informasi sejajar.',
    ],
    formalExplanation:
      'Dalam sintaksis dan wacana bahasa Indonesia, konjungsi "selain" yang berpasangan dengan "juga" menandai relasi aditif (penambahan). Klausa pertama memaparkan dampak distribusi ("menghambat distribusi pangan pokok"), sementara klausa kedua menambahkan dampak finansial ("mendongkrak biaya operasional perusahaan pelayaran") yang bersumber dari penyebab yang sama, yakni kelumpuhan sistem. Keduanya bersifat sejajar dan saling melengkapi argumen kerugian, bukan kontradiktif ataupun kausal satu sama lain.',
    fastExplanation:
      'Rumus cepat: "Selain X, ... juga Y" = relasi TAMBAH sejajar (X + Y). Eliminasi opsi "mempertentangkan", "sebab-akibat", dan "alasan". Pilih opsi penambahan aspek dampak lain yang sejajar.',
    fastKeywords: ['Selain ..., juga ...', 'relasi aditif / tambah', 'dua dampak sejajar'],
    conclusion: 'Jawaban paling tepat adalah C.',
    language: 'id',
  },
  {
    id: 4,
    groupId: 'teks-1',
    competency: 'Sintaksis & Kalimat Efektif',
    subSkill: 'Kesepolaan Struktur Kalimat',
    prompt:
      'Kalimat dalam Teks 1 yang memiliki pola dasar sintaksis paling sepola dengan kalimat (2) adalah ....',
    options: [
      {
        label: 'A',
        text: 'kalimat (1)',
        analysis:
          'Salah. Kalimat (1) berpola S ("Gangguan peretasan...") – P ("kembali terjadi") – K ("pada kuartal terakhir").',
      },
      {
        label: 'B',
        text: 'kalimat (3)',
        analysis:
          'Salah. Kalimat (3) diawali konjungsi antarkalimat "Akibatnya", lalu S ("ribuan penumpang") – P ("telantar") – K ("di dermaga...").',
      },
      {
        label: 'C',
        text: 'kalimat (5)',
        analysis:
          'Salah. Kalimat (5) berpola K ("Menanggapi krisis tersebut") – S ("sejumlah pakar keamanan siber") – P ("mendesak") – O ("agar penanganan kasus...").',
      },
      {
        label: 'D',
        text: 'kalimat (6)',
        analysis:
          'Tepat! Sama persis dengan kalimat (2), kalimat (6) berpola inversi K ("Dalam usulan tersebut") – P ("tercakup") – S ("kombinasi antara denda perdata maksimal, audit forensik terbuka, dan pembatasan akses perangkat digital").',
      },
      {
        label: 'E',
        text: 'kalimat (7)',
        analysis:
          'Salah. Kalimat (7) berpola S ("Mekanisme ini") – P ("mewajibkan") – O ("pelaku") – Pel ("mengikuti rehabilitasi etika teknologi") – K ("selama masa pengawasan").',
      },
    ],
    correctIndex: 3,
    irtA: 1.56,
    irtB: 1.12,
    difficultyLabel: 'Ekstrem-HOTS',
    conceptTested: 'Analisis Pola Kalimat Inversi (K–P–S)',
    stimulusAnalysis:
      'Kalimat (2): "Dalam rentang dua pekan" [Keterangan waktu] + "tercatat" [Predikat pasif berafiks ter-] + "tiga serangan siber terkoordinasi yang melumpuhkan portal..." [Subjek majemuk panjang]. Polanya adalah inversi K–P–S.',
    reasoningSteps: [
      'Urai kalimat (2): Frasa preposisional "Dalam rentang dua pekan" adalah K; verba "tercatat" adalah P; klausa nomina "tiga serangan siber..." adalah S (bukan O, karena "tercatat" adalah verba pasif/intransitif!).',
      'Cari kalimat lain yang diawali Keterangan diikuti langsung oleh Predikat verba ter-, lalu Subjek.',
      'Uji kalimat (6): "Dalam usulan tersebut" [K] + "tercakup" [P] + "kombinasi antara denda..." [S]. Cocok 100%!',
    ],
    formalExplanation:
      'Banyak peserta terjebak menganggap kalimat (2) dan (6) memiliki Objek, padahal verba pasif/statif berprefiks "ter-" (tercatat, tercakup) tidak menuntut Objek. Pada kalimat (2), "Dalam rentang dua pekan" berfungsi sebagai Keterangan (K), "tercatat" sebagai Predikat (P), dan "tiga serangan siber terkoordinasi..." sebagai Subjek (S) sehingga membentuk pola inversi K–P–S. Pada kalimat (6), "Dalam usulan tersebut" adalah Keterangan (K), "tercakup" adalah Predikat (P), dan "kombinasi antara denda perdata maksimal..." adalah Subjek (S) — membentuk pola inversi K–P–S yang identik. Kalimat (1) berpola S–P–K, (3) K–S–P–K, (5) K–S–P–O, dan (7) S–P–O–Pel–K.',
    fastExplanation:
      'Lirik awal kalimat + jenis predikat! Kal. (2) = "[K waktu], ter-V [S]". Cukup cari kalimat berpola "[K], ter-V [S]". Langsung ketemu kalimat (6): "Dalam usulan tersebut, tercakup [S]"!',
    fastKeywords: ['Inversi K–P–S', 'tercatat ≈ tercakup', 'Verba ter- tidak berobjek'],
    conclusion: 'Jawaban paling tepat adalah D: kalimat (6).',
    language: 'id',
  },
  {
    id: 5,
    groupId: 'teks-1',
    competency: 'Morfologi & Pembentukan Kata',
    subSkill: 'Produktivitas Pola Bentukan Kata',
    prompt:
      'Kata pada Teks 1 yang memiliki pola pembentukan (afiksasi) produktif sehingga polanya dapat digunakan untuk membentuk kata-kata baru sejenis adalah ....',
    options: [
      {
        label: 'A',
        text: 'logistik',
        analysis:
          'Kurang tepat karena "logistik" merupakan kata dasar serapan utuh tanpa afiksasi produktif bahasa Indonesia.',
      },
      {
        label: 'B',
        text: 'nasional',
        analysis:
          'Kurang tepat karena "nasional" merupakan kata serapan asing yang sudah diserap utuh (bukan hasil pembentukan pola imbuhan asli Indonesia yang produktif diterapkan ke dasar lain).',
      },
      {
        label: 'C',
        text: 'otoritas',
        analysis:
          'Kurang tepat karena "otoritas" adalah kata dasar serapan tunggal dalam bahasa Indonesia.',
      },
      {
        label: 'D',
        text: 'dermaga',
        analysis:
          'Kurang tepat karena "dermaga" adalah kata monomorfemis (kata dasar tunggal) tanpa proses pembubuhan imbuhan.',
      },
      {
        label: 'E',
        text: 'pencatatan',
        analysis:
          'Tepat! "pencatatan" dibentuk melalui konfiks nominal produktif peN-an pada kata dasar "catat". Pola ini sangat produktif membentuk nomina proses lain, seperti pemantauan, penutupan, dan pemulihan.',
      },
    ],
    correctIndex: 4,
    irtA: 1.28,
    irtB: 0.35,
    difficultyLabel: 'Menengah-HOTS',
    conceptTested: 'Morfologi Derivasi Produktif (Konfiks peN-an vs Kata Dasar Serapan)',
    stimulusAnalysis:
      'Kalimat (11) memuat kata "pencatatan". Di sisi lain, kata "logistik", "nasional", "otoritas", dan "dermaga" hadir dalam teks sebagai kata tunggal atau kata serapan yang tidak mengalami afiksasi bahasa Indonesia.',
    reasoningSteps: [
      'Pisahkan tiap kata menjadi kemungkinan morfem dasar + imbuhan bahasa Indonesia.',
      'logistik, nasional, otoritas, dan dermaga tidak dapat dipreteli menjadi [imbuhan Indonesia + kata dasar Indonesia].',
      'pencatatan = peN- + catat + -an (bermakna proses/hasil mencatat), pola yang bisa diterapkan ke banyak verba lain.',
    ],
    formalExplanation:
      'Suatu pola bentukan kata disebut produktif apabila imbuhannya secara aktif digunakan untuk melahirkan leksem-leksem baru dalam bahasa Indonesia. Kata "pencatatan" pada kalimat (11) terbentuk dari kata dasar "catat" yang mengalami konfiksasi peN-an (pencatatan: proses/perbuatan mencatat). Pola peN-an ini dapat diterapkan pada berbagai kata kerja lain (mis. catat → pencatatan, pantau → pemantauan, pulih → pemulihan). Sebaliknya, "logistik", "nasional", "otoritas", dan "dermaga" merupakan kata dasar tunggal/serapan yang tidak mengandung afiksasi produktif bahasa Indonesia.',
    fastExplanation:
      'Mana yang bisa dikupas jadi "imbuhan + kata dasar asli Indonesia"? Cuma pencatatan (peN-an + catat). Yang lain kata dasar/serapan utuh!',
    fastKeywords: ['konfiks peN-an', 'catat → pencatatan', 'bukan kata serapan utuh'],
    conclusion: 'Jawaban paling tepat adalah E: pencatatan.',
    language: 'id',
  },

  // ==================== GROUP 2: TEKS 2 (Q6–Q10) ====================
  {
    id: 6,
    groupId: 'teks-2',
    competency: 'Semantik & Relasi Makna',
    subSkill: 'Makna Kias / Tidak Sebenarnya',
    prompt:
      'Kata dalam Teks 2 yang digunakan dengan makna tidak sebenarnya (konotatif/kias) adalah ....',
    options: [
      {
        label: 'A',
        text: 'memetakan pada kalimat (2)',
        analysis:
          'Kurang tepat karena "memetakan" bermakna denotatif, yakni membuat peta terumbu karang secara harfiah.',
      },
      {
        label: 'B',
        text: 'mengangkut pada kalimat (4)',
        analysis:
          'Kurang tepat karena kapal secara harfiah membawa/memuat tim geofisika.',
      },
      {
        label: 'C',
        text: 'mengubah pada kalimat (6)',
        analysis:
          'Kurang tepat karena "mengubah haluan" merujuk secara harfiah pada tindakan membelokkan arah gerak kapal akibat badai.',
      },
      {
        label: 'D',
        text: 'menginjak pada kalimat (9)',
        analysis:
          'Tepat! Makna harfiah "menginjak" adalah meletakkan kaki pada suatu permukaan. Pada frasa "usia kapal baru menginjak 15 tahun", kata ini bermakna kias, yakni memasuki atau mencapai.',
      },
      {
        label: 'E',
        text: 'membawa pada kalimat (11)',
        analysis:
          'Kurang tepat karena "membawa muatan 118 ton" bermakna lugas/denotatif.',
      },
    ],
    correctIndex: 3,
    irtA: 1.41,
    irtB: 0.92,
    difficultyLabel: 'Tinggi-HOTS',
    conceptTested: 'Pembedaan Makna Denotatif vs Metaforis/Konotatif Kontekstual',
    stimulusAnalysis:
      'Kalimat (9): "Secara teknis, usia kapal baru menginjak 15 tahun sehingga kondisinya masih dinilai layak berlayar untuk misi jarak menengah." "Usia" adalah konsep abstrak yang tidak memiliki kaki untuk melakukan tindakan fisik "menginjak".',
    reasoningSteps: [
      'Cek makna leksikal dasar (pertama di KBBI) untuk masing-masing verba.',
      'Uji apakah pelaku/subjek kalimat benar-benar melakukan gerak fisik sesuai makna dasar tersebut.',
      '"Usia kapal" tidak mungkin menginjak dengan kaki → makna kias (= mencapai/memasuki).',
    ],
    formalExplanation:
      'Makna kias atau tidak sebenarnya terjadi ketika suatu kata bergeser dari makna leksikal primernya untuk mengekspresikan makna metaforis sesuai konteks kalimat. Verba "menginjak" secara denotatif merujuk pada gerak fisik menumpukan kaki ke suatu benda/permukaan. Dalam kalimat (9), subjeknya adalah konsep abstrak "usia kapal" dan objeknya angka waktu "15 tahun", sehingga "menginjak" berfungsi secara kias dengan makna "memasuki/mencapai". Keempat opsi lain (memetakan, mengangkut, mengubah, membawa) tetap digunakan dalam makna lugas sesuai aktivitas pelayaran kapal riset.',
    fastExplanation:
      'Cari verba yang "mustahil dilakukan secara fisik" oleh subjeknya! Usia kapal tidak punya kaki, jadi tidak mungkin benar-benar "menginjak". Langsung pilih D!',
    fastKeywords: ['usia + menginjak', 'makna kias = memasuki', 'subjek abstrak'],
    conclusion: 'Jawaban paling tepat adalah D: menginjak pada kalimat (9).',
    language: 'id',
  },
  {
    id: 7,
    groupId: 'teks-2',
    competency: 'Semantik & Relasi Makna',
    subSkill: 'Asosiasi Makna Istilah',
    prompt:
      'Kata embrio dalam kalimat (5) Teks 2 berasosiasi paling erat dengan makna ....',
    stemHighlight: 'embrio',
    options: [
      {
        label: 'A',
        text: 'pionir',
        analysis:
          'Kurang tepat karena "pionir" cenderung merujuk pada pelaku atau pihak perintis yang aktif membuka jalan, bukan benih/asal mula terbentuknya sebuah sistem atau jaringan.',
      },
      {
        label: 'B',
        text: 'pendiri',
        analysis:
          'Kurang tepat karena "pendiri" berkonotasi pada individu atau tokoh yang mendirikan suatu organisasi, bukan fase awal sistem.',
      },
      {
        label: 'C',
        text: 'awal mula',
        analysis:
          'Tepat! "Embrio" secara kias dalam konteks lembaga/program berarti cikal bakal atau awal mula terbentuknya jaringan survei kelautan modern.',
      },
      {
        label: 'D',
        text: 'pelopor',
        analysis:
          'Kurang tepat karena "pelopor" menekankan peran subjek/tokoh yang berjalan di depan memberi contoh, bukan wujud benih permulaan.',
      },
      {
        label: 'E',
        text: 'pendahulu',
        analysis:
          'Kurang tepat karena "pendahulu" hanya menandai urutan kronologis (yang lebih dulu ada), tanpa menekankan peran sebagai bibit perkembangan lanjutan.',
      },
    ],
    correctIndex: 2,
    irtA: 1.48,
    irtB: 1.05,
    difficultyLabel: 'Tinggi-HOTS',
    conceptTested: 'Asosiasi Makna Metaforis (Entitas Benih vs Pelaku/Agen)',
    stimulusAnalysis:
      'Kalimat (5): "Sebagai embrio jaringan survei kelautan modern di Indonesia, kapal ini secara rutin menempuh jalur Makassar–Ambon–Ternate." Di sini embrio tidak bermakna biologis, melainkan cikal bakal/benih permulaan dari jaringan survei kelautan modern.',
    reasoningSteps: [
      'Identifikasi inti makna metafora "embrio" = bakal / benih yang kemudian tumbuh menjadi sistem besar.',
      'Bedakan fitur semantik opsi: [pionir, pendiri, pelopor] memiliki ciri [+agensi/pelaku manusiawi], [pendahulu] hanya [+kronologis lebih dulu].',
      '[awal mula] paling tepat menangkap makna [+asal/benih permulaan] dari suatu sistem atau program.',
    ],
    formalExplanation:
      'Dalam pemakaian kias, kata "embrio" sejajar dengan ungkapan "cikal bakal" atau "benih permulaan" yang kemudian berkembang menjadi entitas yang lebih besar dan mapan (dalam teks: jaringan survei kelautan modern). Pengecoh "pionir", "pendiri", dan "pelopor" tampak mirip karena sama-sama bernuansa "pertama", tetapi ketiganya menekankan sifat keagenan pelaku/tokoh. Sementara itu, "pendahulu" hanya menyatakan urutan waktu yang lebih awal tanpa jaminan keterkaitan evolutif sebagai asal mula sistem berikutnya. Oleh sebab itu, "awal mula" adalah asosiasi paling akurat.',
    fastExplanation:
      'Kelompokkan pengecoh yang sama: pionir, pendiri, pelopor → semuanya cenderung merujuk ke TOKOH/PELAKU. Embrio = benih/cikal bakal → paling dekat ke "awal mula"!',
    fastKeywords: ['embrio ≈ cikal bakal', 'bukan tokoh/agen', 'benih = awal mula'],
    conclusion: 'Jawaban paling tepat adalah C: awal mula.',
    language: 'id',
  },
  {
    id: 8,
    groupId: 'teks-2',
    competency: 'Sintaksis & Kalimat Efektif',
    subSkill: 'Melengkapi Kalimat Rumpang',
    prompt:
      'Kalimat (10) dalam Teks 2 akan menjadi efektif, baku, dan bermakna logis apabila bagian rumpang [...] secara berurutan dilengkapi dengan kata-kata ....',
    options: [
      {
        label: 'A',
        text: 'karena; akhirnya',
        analysis:
          'Kurang tepat karena klausa "Karamnya kapal tersebut karena muatan..." kehilangan predikat verbal utama, dan "akhirnya" bukan konjungsi intrakalimat akibat yang presisi.',
      },
      {
        label: 'B',
        text: 'diduga akibat; sehingga',
        analysis:
          'Tepat! "diduga" berperan sebagai predikat verbal yang jelas, diikuti keterangan sebab "akibat muatan...", lalu konjungsi intrakalimat akibat "sehingga" yang menghubungkan dengan klausa hasil.',
      },
      {
        label: 'C',
        text: 'disebabkan oleh; akibatnya',
        analysis:
          'Kurang tepat karena "akibatnya" adalah konjungsi antarkalimat yang wajib didahului tanda titik (.), bukan disisipkan langsung di tengah satu kalimat majemuk.',
      },
      {
        label: 'D',
        text: 'diakibatkan karena; menjadikan',
        analysis:
          'Kurang tepat karena "diakibatkan karena" adalah pleonasme/bentuk tidak baku (seharusnya "diakibatkan oleh").',
      },
      {
        label: 'E',
        text: 'terjadi karena; maka',
        analysis:
          'Kurang tepat karena pemakaian "maka" di tengah klausa ini tanpa pasangan "jika/apabila" tidak baku dalam kalimat efektif bahasa Indonesia.',
      },
    ],
    correctIndex: 1,
    irtA: 1.52,
    irtB: 1.18,
    difficultyLabel: 'Ekstrem-HOTS',
    conceptTested: 'Kelengkapan Predikat, Anti-Pleonasme, & Konjungsi Intrakalimat vs Antarkalimat',
    stimulusAnalysis:
      'Kalimat (10): "Karamnya kapal tersebut [...] muatan instrumen geofisika yang melampaui ambang batas [...] lambung bawah retak dan air laut masuk ke ruang mesin."',
    reasoningSteps: [
      'Bagian pertama wajib menghadirkan Predikat agar subjek nomina "Karamnya kapal tersebut" tidak menggantung, serta menghubungkan dengan frasa nomina "muatan instrumen...".',
      'Bagian kedua memisahkan dua klausa di dalam SATU kalimat, sehingga wajib menggunakan konjungsi intrakalimat akibat ("sehingga"), bukan antarkalimat ("akibatnya").',
      'Uji hasil substitusi B: "Karamnya kapal tersebut diduga akibat muatan instrumen geofisika yang melampaui ambang batas sehingga lambung bawah retak dan air laut masuk ke ruang mesin." → Baku, logis, dan utuh!',
    ],
    formalExplanation:
      'Untuk melengkapi kalimat majemuk bertingkat ini secara baku, dua syarat sintaksis harus dipenuhi. Pertama, frasa "Karamnya kapal tersebut" adalah subjek nominal yang memerlukan predikat logis sebelum diikuti frasa penyebab "muatan instrumen geofisika..."; bentuk "diakibatkan karena" bersifat pleonastis, sedangkan "karena" saja melemahkan struktur predikat kalimat. Kedua, hubungan antara klausa penyebab dan klausa dampak ("lambung bawah retak...") berlangsung dalam satu kalimat, sehingga harus memakai konjungsi intrakalimat "sehingga" (bukan konjungsi antarkalimat "akibatnya" atau "maka" yang tidak berpasangan). Kombinasi "diduga akibat; sehingga" memenuhi seluruh kaidah kalimat efektif.',
    fastExplanation:
      'Tembak rumpang kedua dulu! Di tengah satu kalimat (tanpa titik), buang "akibatnya" (antarkalimat), "maka" (tanpa jika), dan "akhirnya". Cek "diakibatkan karena" → pleonasme! Langsung tersisa B!',
    fastKeywords: ['akibatnya = antarkalimat', 'diakibatkan karena = pleonasme', 'sehingga = intrakalimat'],
    conclusion: 'Jawaban paling tepat adalah B: diduga akibat; sehingga.',
    language: 'id',
  },
  {
    id: 9,
    groupId: 'teks-2',
    competency: 'Kohesi & Struktur Paragraf',
    subSkill: 'Hubungan Antar Kalimat',
    prompt:
      'Ditinjau dari isi dan angka yang dipaparkan, kalimat (13) merupakan ... dari kalimat (12) dalam Teks 2.',
    options: [
      {
        label: 'A',
        text: 'penguatan',
        analysis:
          'Kurang tepat karena penguatan bertujuan menegaskan kembali opini/argumen dengan pernyataan senada, bukan menguraikan total 180 menjadi komponen bagian.',
      },
      {
        label: 'B',
        text: 'penambahan',
        analysis:
          'Kurang tepat karena 109 + 47 + 24 = 180; angka tersebut tidak menambah orang baru di luar himpunan kalimat (12).',
      },
      {
        label: 'C',
        text: 'penjelasan',
        analysis:
          'Kurang tepat karena kalimat (13) tidak menjelaskan alasan mengapa terdapat 180 orang di kapal.',
      },
      {
        label: 'D',
        text: 'perincian',
        analysis:
          'Tepat! Kalimat (12) menyatakan total keseluruhan 180 orang di atas kapal, lalu kalimat (13) memerinci nasib seluruh 180 orang tersebut secara eksak: 109 selamat + 47 meninggal + 24 hilang = 180.',
      },
      {
        label: 'E',
        text: 'perluasan',
        analysis:
          'Kurang tepat karena cakupan pembicaraan justru mengerucut pada pembagian subkategori dari 180 orang yang sama, bukan meluas ke dampak eksternal baru.',
      },
    ],
    correctIndex: 3,
    irtA: 1.15,
    irtB: 0.15,
    difficultyLabel: 'Menengah-HOTS',
    conceptTested: 'Relasi Kohesi Kuantitatif Umum-ke-Rinci',
    stimulusAnalysis:
      'Kalimat (12): total 180 orang di atas kapal. Kalimat (13): 109 diselamatkan, 47 meninggal dunia, 24 tidak pernah ditemukan. Hitung: 109 + 47 + 24 = 180 orang.',
    reasoningSteps: [
      'Jumlahkan seluruh angka dalam kalimat (13): 109 + 47 = 156; 156 + 24 = 180.',
      'Bandingkan dengan kalimat (12): tepat 180 orang.',
      'Karena seluruh elemen di kalimat (13) merupakan pecahan lengkap dari keseluruhan di kalimat (12), relasinya adalah perincian.',
    ],
    formalExplanation:
      'Kalimat (12) memberikan gambaran umum mengenai jumlah keseluruhan penumpang berdasarkan manifest pelayaran, yaitu 180 orang. Kalimat (13) kemudian memecah angka total itu ke dalam tiga kategori status evakuasi: 109 selamat, 47 meninggal dunia, dan 24 hilang. Penjumlahan ketiganya tepat menghasilkan 180 (109 + 47 + 24 = 180). Relasi penguraian satu kesatuan menjadi bagian-bagian komponennya disebut perincian—bukan penambahan (tidak ada entitas baru) maupun perluasan (tidak memperlebar cakupan topik).',
    fastExplanation:
      'Hitung cepat! 109 + 47 + 24 = 180 = persis angka kalimat (12). Kalau totalnya pas memecah satu angka umum menjadi bagian-bagian, hubungannya pasti PERINCIAN!',
    fastKeywords: ['109 + 47 + 24 = 180', 'umum → bagian', 'perincian'],
    conclusion: 'Jawaban paling tepat adalah D: perincian.',
    language: 'id',
  },
  {
    id: 10,
    groupId: 'teks-2',
    competency: 'Semantik & Relasi Makna',
    subSkill: 'Penyimpulan Situasi/Sikap Paragraf',
    prompt:
      'Kata yang paling tepat untuk menyimpulkan situasi yang tergambar dalam paragraf dua Teks 2 adalah ....',
    options: [
      {
        label: 'A',
        text: 'kecewa',
        analysis:
          'Kurang tepat karena "kecewa" menggambarkan perasaan emosional subjek/manusia, bukan sifat objektif dari kontradiksi situasi pada paragraf tersebut.',
      },
      {
        label: 'B',
        text: 'pragmatis',
        analysis:
          'Kurang tepat karena "pragmatis" berarti bersikap praktis berdasarkan kegunaan nyata, tidak sesuai dengan konteks tragedi karamnya kapal akibat kelebihan beban.',
      },
      {
        label: 'C',
        text: 'ironi',
        analysis:
          'Tepat! Paragraf dua menampilkan pertentangan tajam antara fakta bahwa kapal masih muda (15 tahun) dan dinilai layak berlayar dengan kenyataan bahwa kapal itu justru karam fatal karena kelebihan beban hingga menewaskan dan menghilangkan 71 orang.',
      },
      {
        label: 'D',
        text: 'frustrasi',
        analysis:
          'Kurang tepat karena "frustrasi" adalah rasa kecewa mendalam akibat kegagalan mencapai keinginan, bukan deskripsi struktur kejadian kontradiktif.',
      },
      {
        label: 'E',
        text: 'geram',
        analysis:
          'Kurang tepat karena paragraf dua ditulis dengan nada laporan faktual-historis, tanpa luapan amarah dari penulis.',
      },
    ],
    correctIndex: 2,
    irtA: 1.38,
    irtB: 0.68,
    difficultyLabel: 'Tinggi-HOTS',
    conceptTested: 'Evaluasi Situasi Ironis vs Emosi Subjektif',
    stimulusAnalysis:
      'Kalimat (9) menegaskan usia kapal relatif muda (15 tahun) dan "masih dinilai layak berlayar". Namun kalimat (10–13) justru melaporkan kapal karam karena kelebihan beban instrumen hingga menewaskan 47 orang dan menghilangkan 24 lainnya.',
    reasoningSteps: [
      'Cari ketidakselarasan utama dalam paragraf dua: ekspektasi aman/layak berlayar vs realitas tenggelam tragis.',
      'Pisahkan kata yang menyatakan emosi penulis/tokoh (kecewa, frustrasi, geram) dari kata yang menggambarkan situasi (ironi, pragmatis).',
      'Kejadian yang bertentangan dengan yang seharusnya/diharapkan disebut ironi.',
    ],
    formalExplanation:
      'Paragraf dua tidak memuat ungkapan emosional dari penulis ataupun narasumber; seluruhnya disajikan dalam gaya deskriptif-faktual. Oleh sebab itu, kata sifat emosi pribadi seperti "kecewa", "frustrasi", dan "geram" tidak tepat. Unsur paling menonjol dalam paragraf tersebut adalah kontras tajam antara kondisi ideal kapal (usia baru 15 tahun dan berstatus layak berlayar) dengan kenyataan pahit (karam akibat kelebihan beban hingga menimbulkan puluhan korban jiwa dan orang hilang). Situasi yang berlawanan dengan harapan wajar inilah yang secara tepat disimpulkan dengan kata "ironi".',
    fastExplanation:
      'Buang semua kata emosi pribadi (kecewa, frustrasi, geram) karena teks bersifat objektif-faktual. Kapal "layak berlayar" tapi justru karam tragis = pertentangan kenyataan → IRONI!',
    fastKeywords: ['layak berlayar vs karam', 'bukan emosi pribadi', 'ironi'],
    conclusion: 'Jawaban paling tepat adalah C: ironi.',
    language: 'id',
  },

  // ==================== GROUP 3: TEKS 3 (Q11–Q15) ====================
  {
    id: 11,
    groupId: 'teks-3',
    competency: 'Semantik & Relasi Makna',
    subSkill: 'Antonim / Makna Berlawanan',
    prompt:
      'Kata letih dalam kalimat (1) Teks 3 memiliki makna yang berlawanan (antonim) dengan kata ....',
    stemHighlight: 'letih',
    options: [
      {
        label: 'A',
        text: 'jerih',
        analysis:
          'Kurang tepat karena dalam KBBI "jerih" justru bersinonim dengan lelah/penat (mis. jerih payah).',
      },
      {
        label: 'B',
        text: 'lunglai',
        analysis:
          'Kurang tepat karena "lunglai" berarti lemah tidak bertenaga, searah dengan makna letih.',
      },
      {
        label: 'C',
        text: 'bugar',
        analysis:
          'Tepat! Menurut KBBI, "bugar" bermakna sehat dan segar serta bertenaga—berlawanan langsung dengan kondisi "letih" (tidak bertenaga/lelah).',
      },
      {
        label: 'D',
        text: 'penat',
        analysis:
          'Kurang tepat karena "penat" merupakan sinonim langsung dari lelah atau letih.',
      },
      {
        label: 'E',
        text: 'lesu',
        analysis:
          'Kurang tepat karena "lesu" menggambarkan keadaan lemah dan tidak bersemangat, sejalur dengan letih.',
      },
    ],
    correctIndex: 2,
    irtA: 1.29,
    irtB: 0.55,
    difficultyLabel: 'Tinggi-HOTS',
    conceptTested: 'Antonimi Leksikal & Penguasaan Kosakata KBBI (jerih)',
    stimulusAnalysis:
      'Kalimat (1): "Beberapa faktor biologis membuat seseorang tetap merasa letih meskipun telah beristirahat sepanjang malam." Konteksnya mengacu pada kondisi fisik kekurangan energi/kelelahan.',
    reasoningSteps: [
      'Identifikasi fitur makna "letih": [−tenaga, +lelah fisik].',
      'Eliminasi sinonim dan kata bernuansa sama: jerih (= lelah/payah), lunglai, penat, lesu.',
      'Tersisa "bugar" [+segar, +sehat bertenaga] sebagai antonim sejati.',
    ],
    formalExplanation:
      'Kata "letih" dalam kalimat (1) menyatakan keadaan tubuh yang kehabisan tenaga atau lelah secara fisiologis. Keempat pengecoh — termasuk kata jarang dipakai "jerih" yang dalam KBBI berarti lelah/payah — seluruhnya berada di medan makna negatif yang searah dengan "letih". Hanya kata "bugar" (sehat, segar, dan penuh tenaga) yang membentuk oposisi biner/antonim secara presisi terhadap "letih".',
    fastExplanation:
      'Trik pengecoh tunggal: 4 opsi punya rasa negatif yang sama (jerih, lunglai, penat, lesu), cuma 1 opsi yang berenergi positif: BUGAR!',
    fastKeywords: ['jerih = lelah (KBBI)', 'bugar = segar bertenaga', 'cari kutub positif'],
    conclusion: 'Jawaban paling tepat adalah C: bugar.',
    language: 'id',
  },
  {
    id: 12,
    groupId: 'teks-3',
    competency: 'Morfologi & Pembentukan Kata',
    subSkill: 'Kesamaan Kelas Kata (Preposisi)',
    prompt:
      'Kata dari dalam kelompok kata dari lingkungan pada kalimat (3) memiliki jenis (kelas) kata yang sama dengan kata pertama dalam kelompok kata ....',
    stemHighlight: 'dari lingkungan',
    options: [
      {
        label: 'A',
        text: 'sinyal gelap (kalimat 3)',
        analysis:
          'Salah. "sinyal" berkelas kata nomina (kata benda), bukan preposisi.',
      },
      {
        label: 'B',
        text: 'terasa berat (kalimat 5)',
        analysis:
          'Salah. "terasa" berkelas kata verba (kata kerja pasif/intransitif).',
      },
      {
        label: 'C',
        text: 'turut memengaruhi (kalimat 8)',
        analysis:
          'Salah. "turut" di sini berfungsi sebagai adverbia/verba penyerta ("ikut"), bukan preposisi.',
      },
      {
        label: 'D',
        text: 'ke tahap dewasa (kalimat 10)',
        analysis:
          'Tepat! Baik "dari" maupun "ke" sama-sama termasuk kelas kata preposisi (kata depan) yang menandai hubungan arah/asal-tujuan.',
      },
      {
        label: 'E',
        text: 'keseimbangan emosi (kalimat 11)',
        analysis:
          'Salah. "keseimbangan" merupakan nomina abstrak hasil konfiks ke-an.',
      },
    ],
    correctIndex: 3,
    irtA: 1.21,
    irtB: 0.22,
    difficultyLabel: 'Menengah-HOTS',
    conceptTested: 'Klasifikasi Kelas Kata (Preposisi vs Nomina, Verba, Adverbia)',
    stimulusAnalysis:
      'Frasa "dari lingkungan" (kalimat 3) diawali "dari" yang berfungsi sebagai kata depan (preposisi) penunjuk asal datangnya sinyal gelap.',
    reasoningSteps: [
      'Tentukan kelas kata "dari": preposisi (kata depan).',
      'Uji kata pertama tiap opsi: sinyal (N), terasa (V), turut (Adv/V), ke (Preposisi), keseimbangan (N).',
      'Pasangan sekelas kata adalah "ke" pada "ke tahap dewasa".',
    ],
    formalExplanation:
      'Kata "dari" adalah preposisi (kata depan) yang merangkai kata/frasa nomina di belakangnya untuk menyatakan hubungan tempat asal atau sumber. Dari kelima opsi, hanya kata "ke" pada kelompok kata "ke tahap dewasa" (kalimat 10) yang juga berkelas kata preposisi (penanda arah tujuan). "sinyal" dan "keseimbangan" adalah nomina, "terasa" adalah verba, sedangkan "turut" adalah kata keterangan/verba penyerta.',
    fastExplanation:
      'Hafalan instan kelas kata: di, ke, dari = trio PREPOSISI (kata depan). Lihat opsi mana yang dimulai dengan di/ke/dari → D ("ke tahap dewasa")!',
    fastKeywords: ['trio di–ke–dari', 'preposisi / kata depan', 'ke tahap dewasa'],
    conclusion: 'Jawaban paling tepat adalah D: ke tahap dewasa (kalimat 10).',
    language: 'id',
  },
  {
    id: 13,
    groupId: 'teks-3',
    competency: 'Sintaksis & Kalimat Efektif',
    subSkill: 'Identifikasi Ragam Bahasa Nonformal',
    prompt: 'Kalimat beragam nonformal (tidak baku) dalam Teks 3 terdapat pada kalimat nomor ....',
    options: [
      {
        label: 'A',
        text: '(4)',
        analysis:
          'Salah. Kalimat (4) menggunakan diksi dan struktur baku sepenuhnya ("regenerasi", "pemulihan", "tidak tuntas").',
      },
      {
        label: 'B',
        text: '(5)',
        analysis:
          'Salah. Kata "Alhasil" tercatat resmi dalam KBBI sebagai ragam baku penghubung simpulan.',
      },
      {
        label: 'C',
        text: '(6)',
        analysis:
          'Salah. Kalimat (6) telah memenuhi kaidah baku ("dipicu oleh konsumsi kafein berlebih pada sore hari").',
      },
      {
        label: 'D',
        text: '(7)',
        analysis:
          'Tepat! Kalimat (7) menggunakan kata cakapan nonformal "bikin", yang dalam ragam ilmiah baku seharusnya diganti menjadi "membuat".',
      },
      {
        label: 'E',
        text: '(8)',
        analysis:
          'Salah. Bentukan "memengaruhi" (peluluhan fonem /p/ pada "pengaruh") justru sudah sesuai EYD dan KBBI baku.',
      },
    ],
    correctIndex: 3,
    irtA: 1.34,
    irtB: 0.42,
    difficultyLabel: 'Tinggi-HOTS',
    conceptTested: 'Analisis Kebakuan Diksi & Morfofonemik (bikin vs memengaruhi)',
    stimulusAnalysis:
      'Pindai ragam kata pada tiap kalimat: kalimat (5) memakai "Alhasil" (baku), kalimat (8) memakai "memengaruhi" (baku, bukan mempengaruhi!). Namun kalimat (7) menyelipkan verba ragam percakapan "bikin".',
    reasoningSteps: [
      'Verifikasi kata yang sering disangka tidak baku: "Alhasil" = baku; "memengaruhi" = baku (hukum K-T-S-P).',
      'Cek kalimat (7): "Konsumsi tersebut sering bikin seseorang terjaga..."',
      'Dalam KBBI, "bikin" ditandai label ragam cakapan (cak/nonformal); padanan bakunya adalah "membuat".',
    ],
    formalExplanation:
      'Sebuah teks ilmiah populer harus konsisten menggunakan ragam baku. Sebagian siswa terkecoh oleh kata "Alhasil" (kal. 5) atau "memengaruhi" (kal. 8), padahal keduanya sudah baku menurut KBBI dan kaidah peluluhan bunyi /p/ pada prefiks meN-. Sebaliknya, kalimat (7) secara jelas menyisipkan kata "bikin" yang berlabel cakapan (nonformal). Bentuk baku yang tepat seharusnya "membuat".',
    fastExplanation:
      'Jangan terkecoh oleh "Alhasil" dan "memengaruhi" (keduanya BAKU!). Cari satu kata bahasa obrolan sehari-hari yang nyelip di artikel medis → "bikin" di kalimat (7)!',
    fastKeywords: ['bikin = cakapan/nonformal', 'Alhasil = baku', 'memengaruhi = baku'],
    conclusion: 'Jawaban paling tepat adalah D: (7).',
    language: 'id',
  },
  {
    id: 14,
    groupId: 'teks-3',
    competency: 'Semantik & Relasi Makna',
    subSkill: 'Kesamaan Makna Kelompok Kata',
    prompt:
      'Kelompok kata pada Teks 3 yang secara kontekstual paling semakna dengan belum terpenuhi pada kalimat (5) adalah ....',
    stemHighlight: 'belum terpenuhi',
    options: [
      {
        label: 'A',
        text: 'tidak tuntas (kalimat 4)',
        analysis:
          'Tepat! Keduanya menggambarkan kondisi suatu proses atau kebutuhan biologis yang belum mencapai penyelesaian/kecukupan sebagaimana mestinya.',
      },
      {
        label: 'B',
        text: 'berlangsung lambat (kalimat 4)',
        analysis:
          'Kurang tepat karena "berlangsung lambat" merujuk pada kecepatan/tempo proses, bukan status belum tercapainya kecukupan.',
      },
      {
        label: 'C',
        text: 'terjaga lebih lama (kalimat 7)',
        analysis:
          'Kurang tepat karena frasa tersebut menyatakan dampak berupa durasi bangun yang memanjang, bukan ketidakcukupannya.',
      },
      {
        label: 'D',
        text: 'pola tidur harian (kalimat 8)',
        analysis:
          'Kurang tepat karena merupakan frasa nominal yang merujuk pada rutinitas biologis, bukan status kecukupan.',
      },
      {
        label: 'E',
        text: 'konsentrasi belajar (kalimat 11)',
        analysis:
          'Kurang tepat karena merujuk pada kemampuan fokus kognitif yang tidak setara dengan kondisi "belum terpenuhi".',
      },
    ],
    correctIndex: 0,
    irtA: 1.31,
    irtB: 0.62,
    difficultyLabel: 'Tinggi-HOTS',
    conceptTested: 'Parafrase Frasa & Ekuivalensi Semantik Kontekstual',
    stimulusAnalysis:
      'Kalimat (4) menyatakan pemulihan jaringan "berlangsung lambat dan tidak tuntas". Kalimat (5) menyimpulkan akibatnya ("Alhasil..."): kebutuhan istirahat biologis "belum terpenuhi".',
    reasoningSteps: [
      'Identifikasi ciri makna "belum terpenuhi": [+keadaan negatif, −mencapai batas selesai/cukup].',
      'Bandingkan dengan "berlangsung lambat" (tempo rendah — masih bisa tuntas meski lama) vs "tidak tuntas" (belum selesai/belum tercukupi).',
      'Hubungan kausal langsung kalimat (4) ke (5) mengonfirmasi ekuivalensi antara "tidak tuntas" dan "belum terpenuhi".',
    ],
    formalExplanation:
      'Kalimat (4) dan (5) terhubung melalui konjungsi simpulan "Alhasil". Kondisi pemulihan sel dan saraf yang "tidak tuntas" pada kalimat (4) secara langsung diparafrasekan sebagai kebutuhan istirahat biologis yang "belum terpenuhi" pada kalimat (5). Pengecoh terdekat, "berlangsung lambat", hanya menjelaskan laju waktu proses, bukan status ketercapaiannya. Jadi, frasa paling semakna adalah "tidak tuntas".',
    fastExplanation:
      'Lihat jembatan kata "Alhasil" antara kalimat (4) dan (5)! "belum terpenuhi" = gema langsung dari "tidak tuntas" (belum selesai/cukup). Bedakan dari "lambat" (soal kecepatan)!',
    fastKeywords: ['Alhasil (kal. 4 → 5)', 'status ≠ kecepatan', 'belum terpenuhi ≈ tidak tuntas'],
    conclusion: 'Jawaban paling tepat adalah A: tidak tuntas (kalimat 4).',
    language: 'id',
  },
  {
    id: 15,
    groupId: 'teks-3',
    competency: 'Morfologi & Pembentukan Kata',
    subSkill: 'Kesamaan Makna Konfiks ke-an',
    prompt:
      'Imbuhan ke-an pada kata kelelahan dalam kalimat (12) mempunyai kesamaan makna dengan imbuhan ke-an pada kata bercetak miring dalam kalimat ....',
    stemHighlight: 'kelelahan',
    options: [
      {
        label: 'A',
        text: 'Akibat lupa membawa jas hujan, pengendara itu kebasahan di tengah jalan.',
        italicPhrase: 'kebasahan',
        analysis:
          'Kurang tepat karena "kebasahan" berfungsi sebagai predikat/adjektiva yang bermakna menderita atau terkena (basah) secara tidak sengaja.',
      },
      {
        label: 'B',
        text: 'Tim ekspedisi mendokumentasikan keindahan gugusan terumbu karang di perairan timur.',
        italicPhrase: 'keindahan',
        analysis:
          'Tepat! Sama seperti "kelelahan" (keadaan/hal lelah), "keindahan" dibentuk dari ke- + adjektiva ("indah") + -an yang menghasilkan nomina abstrak bermakna hal/keadaan.',
      },
      {
        label: 'C',
        text: 'Pemerintah meresmikan gedung kementerian baru di pusat kota provinsi.',
        italicPhrase: 'kementerian',
        analysis:
          'Kurang tepat karena "kementerian" bermakna tempat/lembaga tempat menteri menjalankan tugas.',
      },
      {
        label: 'D',
        text: 'Desain interior ruang baca itu terlihat agak kekinian bagi kalangan mahasiswa.',
        italicPhrase: 'kekinian',
        analysis:
          'Kurang tepat karena "kekinian" menyatakan sifat agak/menyerupai masa kini (adjektiva derajat kemiripan).',
      },
      {
        label: 'E',
        text: 'Indonesia mencakup wilayah kepulauan yang sangat luas dari barat hingga timur.',
        italicPhrase: 'kepulauan',
        analysis:
          'Kurang tepat karena "kepulauan" bermakna kumpulan/kesatuan banyak pulau (kolektif).',
      },
    ],
    correctIndex: 1,
    irtA: 1.54,
    irtB: 1.15,
    difficultyLabel: 'Ekstrem-HOTS',
    conceptTested: 'Polisemi Konfiks ke-an (Nomina Keadaan vs Adversatif vs Tempat vs Kolektif)',
    stimulusAnalysis:
      'Dalam kalimat (12): "Di sisi lain, kelelahan ekstrem yang tidak kunjung mereda..." kata "kelelahan" menduduki fungsi subjek berkelas kata nomina abstrak (hal/keadaan lelah).',
    reasoningSteps: [
      'Uji kelas kata dan makna "kelelahan" dalam kal. 12: nomina abstrak = "hal atau keadaan (yang bersifat) lelah".',
      'Waspadai jebakan A ("kebasahan"): mirip secara bentuk (ke- + adj + -an), tetapi di kalimat A berfungsi sebagai verba/adjektiva pasif adversatif ("terkena basah"), bukan nomina keadaan!',
      'Uji B ("keindahan"): objek nomina abstrak = "hal atau keadaan (yang bersifat) indah". Identik!',
    ],
    formalExplanation:
      'Konfiks ke-an dalam bahasa Indonesia bersifat polisemis (memiliki banyak fungsi makna). Pada kalimat (12), "kelelahan" adalah nomina abstrak yang dibentuk dari dasar adjektiva "lelah" dan bermakna "hal atau keadaan lelah". Opsi A ("kebasahan") adalah jebakan terkuat karena sama-sama memakai dasar adjektiva, namun dalam konteks kalimat A maknanya adalah "terkena/menderita (basah)" (makna adversatif). Opsi C menyatakan lembaga/tempat, D menyatakan kemiripan/sifat agak, dan E menyatakan kumpulan. Hanya opsi B ("keindahan" = hal/keadaan indah) yang identik baik secara kelas kata (nomina abstrak) maupun makna gramatikal.',
    fastExplanation:
      'Awas jebakan "kebasahan"! Cek dengan substitusi: "hal/keadaan [kata dasar]". "kelelahan ekstrem" = "hal/keadaan lelah" (cocok!). "pengendara itu hal/keadaan basah" (aneh!). "mendokumentasikan hal/keadaan indah" (COCOK → B)!',
    fastKeywords: ['substitusi "hal/keadaan ..."', 'jebakan adversatif kebasahan', 'nomina abstrak'],
    conclusion: 'Jawaban paling tepat adalah B: keindahan.',
    language: 'id',
  },

  // ==================== GROUP 4: TEKS 4 (Q16–Q19) ====================
  {
    id: 16,
    groupId: 'teks-4',
    competency: 'Semantik & Relasi Makna',
    subSkill: 'Makna Kontekstual Kata',
    prompt:
      'Kata diamini dalam kalimat (3) Teks 4 secara kontekstual bermakna ....',
    stemHighlight: 'diamini',
    options: [
      {
        label: 'A',
        text: 'disetujui kebenarannya',
        analysis:
          'Tepat! Menurut KBBI, "mengamini" bermakna mengiakan, membenarkan, atau menyetujui suatu pernyataan/pendapat.',
      },
      {
        label: 'B',
        text: 'dikutip tanpa verifikasi',
        analysis:
          'Kurang tepat karena tidak ada indikasi keraguan atau pengutipan sepihak pada frasa tersebut.',
      },
      {
        label: 'C',
        text: 'didengar secara saksama',
        analysis:
          'Kurang tepat karena mendengar saja belum mencakup sikap menyetujui atau membenarkan isi pernyataan.',
      },
      {
        label: 'D',
        text: 'diragukan keabsahannya',
        analysis:
          'Kurang tepat karena justru berlawanan dengan makna mengamini (membenarkan).',
      },
      {
        label: 'E',
        text: 'dibacakan ulang di depan publik',
        analysis:
          'Kurang tepat karena konteks aposisi tersebut menekankan kesepahaman substansi antara dua pejabat/peneliti, bukan tindakan membacakan teks.',
      },
    ],
    correctIndex: 0,
    irtA: 1.12,
    irtB: -0.1,
    difficultyLabel: 'Menengah-HOTS',
    conceptTested: 'Makna Leksikal dan Kontekstual (Verba Pasif Jurnalistik)',
    stimulusAnalysis:
      'Kalimat (3): "Raka Pratama selaku Kepala Dinas Sumber Daya Air—diamini Nadia Kusuma sebagai peneliti hidrologi nasional—mengungkapkan bahwa..." Sisipan di antara tanda pisah menunjukkan Nadia mendukung/membenarkan temuan Raka.',
    reasoningSteps: [
      'Akar kata "diamini" adalah "amin" (mengiakan/menyetujui).',
      'Periksa konteks jurnalistik: peneliti hidrologi nasional dihadirkan sebagai penguat pernyataan Kepala Dinas.',
      'Makna yang paling tepat adalah disetujui kebenarannya.',
    ],
    formalExplanation:
      'Dalam laras jurnalistik bahasa Indonesia, kata "diamini" berasal dari bentuk dasar "amin" dengan konfiks di-i. KBBI mendefinisikan "mengamini" sebagai "mengiakan; membenarkan; menyetujui". Dalam kalimat (3), aposisi yang diapit tanda pisah menandakan bahwa peneliti hidrologi nasional Nadia Kusuma sependapat dan membenarkan pernyataan yang disampaikan Raka Pratama.',
    fastExplanation:
      'Akar katanya "amin" = setuju/benar! Jangan pilih yang pasif-netral seperti "didengar" atau "dibacakan". Pilih "disetujui kebenarannya"!',
    fastKeywords: ['akar kata "amin"', 'mengiakan / membenarkan', 'disetujui kebenarannya'],
    conclusion: 'Jawaban paling tepat adalah A: disetujui kebenarannya.',
    language: 'id',
  },
  {
    id: 17,
    groupId: 'teks-4',
    competency: 'Morfologi & Pembentukan Kata',
    subSkill: 'Kata Berpasangan Tetap (Kolokasi/Idiomatis)',
    prompt:
      'Kelompok kata berpasangan tetap (kata majemuk yang maknanya membentuk satu kesatuan istilah utuh) dalam Teks 4 adalah ....',
    options: [
      {
        label: 'A',
        text: 'penurunan debit (kalimat 4)',
        analysis:
          'Kurang tepat karena merupakan frasa bebas yang dapat diperluas atau disisipi kata lain (mis. "penurunan volume debit").',
      },
      {
        label: 'B',
        text: 'laju urbanisasi (kalimat 5)',
        analysis:
          'Kurang tepat karena hubungan "laju" dan "urbanisasi" bersifat bebas/komposisional biasa (dapat disisipi "tingkat" atau diubah menjadi "laju dan arah urbanisasi").',
      },
      {
        label: 'C',
        text: 'daya dukung (kalimat 5)',
        analysis:
          'Tepat! "daya dukung" merupakan pasangan kata tetap/istilah majemuk mapan (KBBI) yang membentuk satu konsep tunggal (kemampuan lingkungan mendukung kehidupan) dan tidak dapat dipisahkan atau dibalik tanpa merusak maknanya.',
      },
      {
        label: 'D',
        text: 'pasokan air (kalimat 9)',
        analysis:
          'Kurang tepat karena frasa ini bersifat bebas; unsur "air" dapat diganti kata benda lain (pasokan listrik/pangan) atau disisipi kata (pasokan utama air).',
      },
      {
        label: 'E',
        text: 'notifikasi penghematan (kalimat 13)',
        analysis:
          'Kurang tepat karena merupakan frasa nomina biasa yang dapat diuraikan dengan preposisi "notifikasi tentang penghematan".',
      },
    ],
    correctIndex: 2,
    irtA: 1.44,
    irtB: 0.98,
    difficultyLabel: 'Tinggi-HOTS',
    conceptTested: 'Uji Keterikatan Kata Majemuk / Pasangan Tetap (Tidak Dapat Disisipi/Dibalik)',
    stimulusAnalysis:
      'Bandingkan seluruh kandidat dengan uji penyisipan ("yang", "dan", "tentang") dan uji substitusi. Hanya "daya dukung" (kalimat 5) yang mengeras menjadi satu lema istilah lingkungan utuh.',
    reasoningSteps: [
      'Coba sisipi kata "yang" atau "tentang" di antara dua kata.',
      '"notifikasi [tentang] penghematan" (berterima), "pasokan [utama] air" (berterima), "penurunan [tingkat] debit" (berterima), "laju [dari] urbanisasi" (berterima).',
      '"daya [dan] dukung" atau "daya [untuk] dukung" → merusak makna istilah baku "daya dukung" (carrying capacity)!',
    ],
    formalExplanation:
      'Kelompok kata berpasangan tetap (kata majemuk idiomatis/terminologis) memiliki sifat kohesi internal yang erat: tidak dapat disisipi kata lain di tengahnya, tidak dapat dibalik urutannya, dan maknanya menyatu menjadi satu konsep tunggal. "daya dukung" pada kalimat (5) telah dikodifikasi sebagai gabungan kata utuh (padanan istilah Inggris carrying capacity). Keempat opsi lainnya merupakan frasa bebas yang tetap bermakna wajar apabila diperluas atau disisipi preposisi/penjelas.',
    fastExplanation:
      'Tes sisip kata ("untuk/tentang/dan")! Yang langsung terasa aneh/rusak kalau dipisah adalah istilah permanen: DAYA DUKUNG!',
    fastKeywords: ['carrying capacity', 'tak dapat disisipi', 'daya dukung'],
    conclusion: 'Jawaban paling tepat adalah C: daya dukung (kalimat 5).',
    language: 'id',
  },
  {
    id: 18,
    groupId: 'teks-4',
    competency: 'Semantik & Relasi Makna',
    subSkill: 'Analogi Hubungan Makna Antarkata',
    prompt:
      'Berdasarkan konteks Teks 4, hubungan antara kata manusia dan kata kekeringan memiliki kesamaan logis dengan hubungan antara kata monopoli dan kata ....',
    options: [
      {
        label: 'A',
        text: 'efisiensi',
        analysis:
          'Kurang tepat karena efisiensi bukan krisis/dampak negatif yang secara khas dipicu oleh monopoli.',
      },
      {
        label: 'B',
        text: 'transparansi',
        analysis:
          'Kurang tepat karena transparansi justru berlawanan dengan praktik monopoli yang tertutup.',
      },
      {
        label: 'C',
        text: 'pemerataan',
        analysis:
          'Kurang tepat karena monopoli menghambat pemerataan, bukan menghasilkannya.',
      },
      {
        label: 'D',
        text: 'investasi',
        analysis:
          'Kurang tepat karena investasi tidak secara inheren merupakan akibat negatif/kerugian yang ditimbulkan oleh monopoli.',
      },
      {
        label: 'E',
        text: 'ketimpangan',
        analysis:
          'Tepat! Sebagaimana aktivitas manusia menjadi pemicu munculnya krisis kekeringan dalam teks, praktik monopoli menjadi pemicu munculnya masalah ketimpangan.',
      },
    ],
    correctIndex: 4,
    irtA: 1.35,
    irtB: 0.78,
    difficultyLabel: 'Tinggi-HOTS',
    conceptTested: 'Analogi Kausalitas Negatif (Pemicu → Dampak/Krisis Akibatnya)',
    stimulusAnalysis:
      'Kalimat (2): "Aktivitas manusia justru menjadi faktor paling menentukan di balik menyusutnya cadangan air tanah." Hubungan kata manusia : kekeringan dalam teks = [faktor pemicu] → [dampak negatif/krisis].',
    reasoningSteps: [
      'Susun kalimat jembatan relasi: "[Kata 1] memicu terjadinya masalah/krisis [Kata 2]".',
      'Terapkan pada monopoli: "monopoli memicu terjadinya masalah/krisis ___".',
      'Hanya "ketimpangan" yang mengisi hubungan pemicu → dampak negatif secara tepat.',
    ],
    formalExplanation:
      'Dalam Teks 4, pasangan kata "manusia" dan "kekeringan" tidak berhubungan secara sinonimi ataupun kategori benda, melainkan kausalitas negatif: faktor/aktivitas manusia memicu terjadinya krisis kekeringan. Dengan menerapkan jembatan logika yang sama ("[X] memicu krisis [Y]"), praktik "monopoli" secara ekonomi-sosial dikenal memicu "ketimpangan". Pilihan lainnya justru berlawanan (transparansi, pemerataan) atau bersifat netral/positif (efisiensi, investasi).',
    fastExplanation:
      'Buat kalimat jembatan: "MANUSIA memicu terjadinya masalah KEKERINGAN". Maka: "MONOPOLI memicu terjadinya masalah KETIMPANGAN"!',
    fastKeywords: ['pemicu → dampak negatif', 'jembatan logika', 'monopoli → ketimpangan'],
    conclusion: 'Jawaban paling tepat adalah E: ketimpangan.',
    language: 'id',
  },
  {
    id: 19,
    groupId: 'teks-4',
    competency: 'Sintaksis & Kalimat Efektif',
    subSkill: 'Perbaikan Frasa/Klausa Tidak Efektif',
    prompt:
      'Bagian kalimat "yang disinyalir adanya proyek reklamasi oleh pengembang lokal" pada kalimat (3) Teks 4 dapat diperbaiki agar gramatikal dan efektif menjadi ....',
    stemHighlight: 'yang disinyalir adanya proyek reklamasi oleh pengembang lokal',
    options: [
      {
        label: 'A',
        text: 'yang menyinyalir adanya proyek reklamasi oleh pengembang lokal',
        analysis:
          'Salah secara logika semantis karena subjek "wilayah resapan kota" tidak mungkin menjadi pelaku yang aktif "menyinyalir" proyek.',
      },
      {
        label: 'B',
        text: 'yang disinyalir disebabkan oleh proyek reklamasi pengembang lokal',
        analysis:
          'Tepat! Struktur pasif "disinyalir disebabkan oleh" langsung mengaitkan perubahan fungsi wilayah resapan dengan penyebabnya secara logis, hemat kata, dan baku.',
      },
      {
        label: 'C',
        text: 'yang disinyalir karena adanya proyek reklamasi oleh pengembang lokal',
        analysis:
          'Kurang tepat karena rangkaian "karena adanya" bersifat mubazir/tidak efektif bila dibandingkan konstruksi langsung "disebabkan oleh".',
      },
      {
        label: 'D',
        text: 'yang terindikasi bahwa adanya proyek reklamasi dari pengembang lokal',
        analysis:
          'Salah secara sintaksis karena konjungsi "bahwa" harus diikuti klausa berpredikat lengkap, bukan frasa benda "adanya proyek..." semata.',
      },
      {
        label: 'E',
        text: 'yang sinyalemennya akibat proyek reklamasi yang dilakukan pengembang lokal',
        analysis:
          'Kurang tepat karena berbelit-belit dan mengulangi konstruksi "yang" secara bertingkat tanpa kejelasan predikat.',
      },
    ],
    correctIndex: 1,
    irtA: 1.68,
    irtB: 1.42,
    difficultyLabel: 'Ekstrem-HOTS',
    conceptTested: 'Kalimat Efektif, Relasi Pasif-Kausal, & Penghindaran Pleonasme',
    stimulusAnalysis:
      'Kalimat (3): "...62 persen wilayah resapan kota telah beralih fungsi [yang disinyalir adanya proyek reklamasi oleh pengembang lokal]." Subjek anak kalimat "yang" merujuk pada beralih fungsinya wilayah resapan, sehingga hubungan kausal dengan "proyek reklamasi" harus dinyatakan tegas dan tidak ambigu.',
    reasoningSteps: [
      'Uji subjek "yang" (= peralihan fungsi wilayah resapan kota): tidak bisa melakukan verba aktif "menyinyalir" → buang A.',
      'Uji kelengkapan klausa setelah "bahwa": harus ada S + P → buang D.',
      'Bandingkan kehematan B vs C vs E: "karena adanya" (C) mubazir; "sinyalemennya akibat... yang dilakukan" (E) berbelit; B ("disinyalir disebabkan oleh proyek reklamasi pengembang lokal") paling ringkas, baku, dan logis.',
    ],
    formalExplanation:
      'Klausa asal pada kalimat (3) rancu secara struktural karena melompatkan kata "disinyalir" langsung ke "adanya proyek reklamasi" tanpa penanda relasi sebab-akibat. Opsi A salah secara logika karena membuat "wilayah resapan" berperan sebagai pelaku aktif yang menyinyalir. Opsi D melanggar kaidah pemakaian konjungsi "bahwa" (harus diikuti klausa lengkap). Opsi C masih mengandung pemborosan kata ("karena adanya"), dan opsi E berbelit dengan repetisi "yang". Hanya opsi B yang memperbaiki hubungan kausal secara tepat, logis, hemat kata, dan sesuai kaidah bahasa Indonesia baku.',
    fastExplanation:
      'Tiga eliminasi kilat: "wilayah" tak bisa aktif menyinyalir (buang A), "bahwa + adanya" rusak (buang D), "karena adanya" boros (buang C), dobel "yang" ribet (buang E). Sisa B!',
    fastKeywords: ['pasif logis', 'buang "karena adanya"', 'bahwa butuh S+P'],
    conclusion: 'Jawaban paling tepat adalah B.',
    language: 'id',
  },

  // ==================== GROUP 5: SOAL 20 (BAHASA HIPOTETIS) ====================
  {
    id: 20,
    groupId: 'bahasa-hipotetis',
    competency: 'Penalaran Bahasa Hipotetis',
    subSkill: 'Dekode Morfologi Aktif–Pasif, Negasi & Inversi',
    prompt:
      'Berdasarkan pola korpus bahasa hipotetis di atas, bagaimana mengatakan "Pustakawan tidak membimbing Murid" dalam bahasa tersebut?',
    stemHighlight: 'Pustakawan tidak membimbing Murid',
    options: [
      {
        label: 'A',
        text: 'tu Tavu sariki Lemi',
        analysis:
          'Salah. Anda telah mengidentifikasi kosakata, sufiks aktif (-ki), dan posisi negasi (tu) dengan tepat, tetapi lupa bahwa kalimat AKTIF membalik urutan menjadi Objek–Verba–Subjek (seharusnya Lemi di awal, Tavu di akhir).',
      },
      {
        label: 'B',
        text: 'tu Lemi sarine Tavu',
        analysis:
          'Salah. Urutan kata dan posisi "tu" sudah benar untuk aktif, tetapi sufiks "-ne" adalah penanda kalimat PASIF (dibimbing), bukan aktif (membimbing).',
      },
      {
        label: 'C',
        text: 'tu Lemi sariki Tavu',
        analysis:
          'Tepat! Negasi "tu" di awal kalimat + urutan kalimat aktif O–V(-ki)–S: Objek/Murid (Lemi) + membimbing (sariki) + Subjek/Pustakawan (Tavu).',
      },
      {
        label: 'D',
        text: 'Lemi tu sariki Tavu',
        analysis:
          'Salah. Berdasarkan petunjuk (4) "tu Lemi nopane Kora", partikel negasi "tu" diletakkan di awal kalimat, bukan di antara nomina dan verba seperti pola bahasa Indonesia.',
      },
      {
        label: 'E',
        text: 'tu Tavu sarine Lemi',
        analysis:
          'Salah. Pola ini merupakan terjemahan dari kalimat PASIF "Murid tidak dibimbing Pustakawan", bukan kalimat aktif "Pustakawan tidak membimbing Murid".',
      },
    ],
    correctIndex: 2,
    irtA: 1.82,
    irtB: 1.76,
    difficultyLabel: 'Ekstrem-HOTS',
    conceptTested: 'Analisis Silang Korpus, Alomorf Voice (-ki/-ne), Inversi Sintaksis & Posisi Negasi',
    stimulusAnalysis:
      'Empat petunjuk korpus:\n(1) Lemi sariki Kora = Guru membimbing Murid\n(2) Kora sarine Lemi = Murid dibimbing Guru\n(3) Kora nopaki Tavu = Pustakawan mengkritik Guru\n(4) tu Lemi nopane Kora = Guru tidak dikritik Murid.',
    reasoningSteps: [
      'Cari kata yang muncul di petunjuk (1) dan (3): "Kora". Kata Indonesia yang sama di (1) dan (3): "Guru". Maka Kora = Guru!',
      'Dari (1) & (2): Lemi = Murid, sari = bimbing. Dari (3): Tavu = Pustakawan, nopa = kritik.',
      'Bandingkan pola kalimat AKTIF di (1) dan (3): "Guru membimbing Murid" → Lemi (O) + sariki (V-aktif) + Kora (S). "Pustakawan mengkritik Guru" → Kora (O) + nopaki (V-aktif) + Tavu (S). Kesimpulan: AKTIF berpola [Objek] [Verba-ki] [Subjek]!',
      'Bandingkan pola PASIF di (2) dan (4): (2) "Murid dibimbing Guru" → Kora (Pelaku) + sarine (V-pasif) + Lemi (Pasien). (4) "Guru tidak dikritik Murid" → tu + Lemi (Pelaku) + nopane (V-pasif) + Kora (Pasien). Kesimpulan: PASIF berpola [tu] [Pelaku] [Verba-ne] [Pasien]!',
      'Rakit target "Pustakawan tidak membimbing Murid" (AKTIF + NEGASI): partikel negasi "tu" di depan + Objek "Murid" (Lemi) + Verba aktif "membimbing" (sariki) + Subjek "Pustakawan" (Tavu) = "tu Lemi sariki Tavu".',
    ],
    formalExplanation:
      'Kunci soal ini adalah menghindari asumsi urutan kata tetap. Langkah pertama adalah memecah leksikon melalui irisan petunjuk (1) dan (3): satu-satunya kata yang sama adalah "Kora" dan terjemahan yang sama adalah "Guru", sehingga Kora = Guru. Dari situ seluruh kosakata terbuka: Lemi = Murid, Tavu = Pustakawan, akar "sari" = bimbing, dan akar "nopa" = kritik. Langkah kedua memetakan sintaksis aktif versus pasif: kalimat aktif (1) dan (3) ternyata menempatkan Objek/Penderita di awal, Verba bersufiks "-ki" di tengah, dan Subjek/Pelaku di akhir (O–Vki–S). Sebaliknya, kalimat pasif (2) dan (4) memakai sufiks "-ne" dengan urutan Pelaku di awal dan Penderita di akhir (Pelaku–Vne–Penderita). Langkah ketiga mengidentifikasi partikel negasi "tu" di posisi awal kalimat dari petunjuk (4). Maka, terjemahan "Pustakawan tidak membimbing Murid" (negasi + aktif) wajib berbentuk: tu + Lemi + sariki + Tavu.',
    fastExplanation:
      'Irisan (1)&(3): Kora = Guru → Lemi = Murid, Tavu = Pustakawan. Cek (1): "Guru membimbing Murid" = Lemi sariki Kora → AKTIF = [O] [V-ki] [S] (dibalik!). Tambah "tu" di paling depan dari (4). Jadi: tu + Lemi + sariki + Tavu!',
    fastKeywords: ['Kora = Guru', 'Aktif = O–Vki–S', 'tu di awal kalimat'],
    conclusion: 'Jawaban paling tepat adalah C: tu Lemi sariki Tavu.',
    language: 'id',
  },
];

export const TOTAL_QUESTIONS = QUESTIONS.length;
export const RECOMMENDED_MINUTES = 15;
