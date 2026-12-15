export type DoaCategory = 'Harian' | 'Sholat' | 'Pagi & Petang';

export interface DoaItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: DoaCategory;
  popular?: boolean;
  arabic: string;
  latin: string;
  translation: string;
  reference: string;
}

export const DOA_LIST: DoaItem[] = [
  {
    id: 'doa-adzan',
    number: '01',
    title: 'Doa Setelah Adzan',
    subtitle: 'Sholat • Dibaca usai mendengar adzan',
    category: 'Sholat',
    popular: true,
    arabic:
      'اَللّٰهُمَّ رَبَّ هٰذِهِ الدَّعْوَةِ التَّامَّةِ وَالصَّلَاةِ الْقَائِمَةِ، آتِ مُحَمَّدًا الْوَسِيْلَةَ وَالْفَضِيْلَةَ، وَابْعَثْهُ مَقَامًا مَحْمُوْدًا الَّذِيْ وَعَدْتَهُ',
    latin:
      "Allahumma rabba hadzihid-da'watit-tammah wash-shalatil qa'imah, ati Muhammadanil-wasilata wal-fadhilah, wab'atshu maqaman mahmudanil-ladzi wa'adtah.",
    translation:
      'Ya Allah, Tuhan pemilik seruan yang sempurna ini dan sholat yang ditegakkan, berikanlah kepada Nabi Muhammad wasilah dan keutamaan, serta bangkitkanlah beliau pada kedudukan terpuji yang telah Engkau janjikan.',
    reference: 'HR. Bukhari No. 614',
  },
  {
    id: 'doa-makan',
    number: '02',
    title: 'Doa Sebelum & Sesudah Makan',
    subtitle: 'Harian • 2 Doa lengkap latin & arti',
    category: 'Harian',
    arabic:
      'بِسْمِ اللّٰهِ وَعَلَى بَرَكَةِ اللّٰهِ — اَلْحَمْدُ لِلّٰهِ الَّذِيْ أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِيْنَ',
    latin:
      'Bismillahi wa ‘ala barakatillah. (Sesudah): Alhamdulillahil-ladzi ath‘amana wa saqana wa ja‘alana muslimin.',
    translation:
      'Dengan menyebut nama Allah dan atas berkah Allah. Segala puji bagi Allah yang telah memberi kami makan dan minum serta menjadikan kami orang-orang Islam.',
    reference: 'HR. Abu Dawud & Tirmidzi',
  },
  {
    id: 'doa-rumah',
    number: '03',
    title: 'Doa Keluar & Masuk Rumah',
    subtitle: 'Harian • Perlindungan saat bertugas & safar',
    category: 'Harian',
    arabic:
      'بِسْمِ اللّٰهِ تَوَكَّلْتُ عَلَى اللّٰهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللّٰهِ',
    latin:
      'Bismillahi tawakkaltu ‘alallahi wa la haula wa la quwwata illa billah.',
    translation:
      'Dengan nama Allah, aku bertawakal kepada Allah, dan tiada daya serta kekuatan melainkan dengan pertolongan Allah.',
    reference: 'HR. Abu Dawud No. 5095',
  },
  {
    id: 'doa-kendaraan',
    number: '04',
    title: 'Doa Naik Kendaraan',
    subtitle: 'Harian • Keselamatan dalam perjalanan',
    category: 'Harian',
    arabic:
      'سُبْحَانَ الَّذِيْ سَخَّرَ لَنَا هٰذَا وَمَا كُنَّا لَهُ مُقْرِنِيْنَ، وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُوْنَ',
    latin:
      'Subhanal-ladzi sakhkhara lana hadza wa ma kunna lahu muqrinin, wa inna ila rabbina lamunqalibun.',
    translation:
      'Maha Suci Allah yang telah menundukkan kendaraan ini bagi kami, padahal kami sebelumnya tidak mampu menguasainya, dan sesungguhnya kepada Tuhan kamilah kami akan kembali.',
    reference: 'QS. Az-Zukhruf: 13–14',
  },
  {
    id: 'doa-tidur',
    number: '05',
    title: 'Doa Sebelum Tidur & Bangun',
    subtitle: 'Harian • 2 Doa sunnah malam & pagi',
    category: 'Harian',
    arabic:
      'بِاسْمِكَ اللّٰهُمَّ أَحْيَا وَبِاسْمِكَ أَمُوْتُ — اَلْحَمْدُ لِلّٰهِ الَّذِيْ أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُوْرُ',
    latin:
      'Bismikallahumma ahya wa bismika amut. (Bangun): Alhamdulillahil-ladzi ahyana ba‘da ma amatana wa ilaihin-nusyur.',
    translation:
      'Dengan menyebut nama-Mu ya Allah aku hidup dan dengan menyebut nama-Mu aku mati. Segala puji bagi Allah yang menghidupkan kami kembali setelah mematikan kami dan kepada-Nya kami dibangkitkan.',
    reference: 'HR. Bukhari No. 6324',
  },
  {
    id: 'dzikir-pagi-1',
    number: '06',
    title: 'Sayyidul Istighfar (Dzikir Pagi & Petang)',
    subtitle: 'Pagi & Petang • Penghulu segala istighfar',
    category: 'Pagi & Petang',
    arabic:
      'اَللّٰهُمَّ أَنْتَ رَبِّيْ لَا إِلٰهَ إِلَّا أَنْتَ، خَلَقْتَنِيْ وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ',
    latin:
      "Allahumma anta rabbi la ilaha illa anta, khalaqtani wa ana 'abduka, wa ana 'ala 'ahdika wa wa'dika mastatha'tu.",
    translation:
      'Ya Allah, Engkau adalah Tuhanku, tiada sesembahan yang hak selain Engkau. Engkau menciptakanku dan aku adalah hamba-Mu, dan aku berada di atas perjanjian serta janji-Mu semampuku.',
    reference: 'HR. Bukhari No. 6306',
  },
  {
    id: 'dzikir-pagi-2',
    number: '07',
    title: 'Dzikir Perlindungan Diri & Tugas',
    subtitle: 'Pagi & Petang • Dibaca 3× pagi & petang',
    category: 'Pagi & Petang',
    arabic:
      'بِسْمِ اللّٰهِ الَّذِيْ لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيْعُ الْعَلِيْمُ',
    latin:
      "Bismillahil-ladzi la yadhurru ma'asmihi syai'un fil-ardhi wa la fis-sama'i wa huwas-sami'ul-'alim.",
    translation:
      'Dengan nama Allah yang bersama nama-Nya tidak ada sesuatu pun di bumi maupun di langit yang dapat membahayakan, dan Dia Maha Mendengar lagi Maha Mengetahui.',
    reference: 'HR. Abu Dawud & Tirmidzi',
  },
  {
    id: 'doa-dunia-akhirat',
    number: '08',
    title: 'Doa Kebaikan Dunia & Akhirat',
    subtitle: 'Sholat • Doa Sapu Jagat usai sholat',
    category: 'Sholat',
    arabic:
      'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
    latin:
      "Rabbana atina fid-dunya hasanah, wa fil-akhirati hasanah, wa qina 'adzaban-nar.",
    translation:
      'Ya Tuhan kami, berilah kami kebaikan di dunia dan kebaikan di akhirat, serta lindungilah kami dari azab neraka.',
    reference: 'HR. Bukhari & Muslim',
  },
];

export const TASBIH_PRESETS = [
  { id: 'subhanallah', label: 'Subhanallah', arabic: 'سُبْحَانَ اللّٰهِ', target: 33 },
  { id: 'alhamdulillah', label: 'Alhamdulillah', arabic: 'اَلْحَمْدُ لِلّٰهِ', target: 33 },
  { id: 'allahuakbar', label: 'Allahu Akbar', arabic: 'اَللّٰهُ أَكْبَرُ', target: 33 },
  { id: 'istighfar', label: 'Astaghfirullah', arabic: 'أَسْتَغْفِرُ اللّٰهَ', target: 100 },
];
