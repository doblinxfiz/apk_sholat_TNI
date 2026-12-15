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
  // === SHOLAT ===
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
    id: 'doa-wudhu',
    number: '02',
    title: 'Doa Setelah Wudhu',
    subtitle: 'Sholat • Dibaca selesai berwudhu',
    category: 'Sholat',
    arabic:
      'أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيْكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُوْلُهُ، اَللّٰهُمَّ اجْعَلْنِيْ مِنَ التَّوَّابِيْنَ وَاجْعَلْنِيْ مِنَ الْمُتَطَهِّرِيْنَ',
    latin:
      "Asyhadu alla ilaha illallahu wahdahu la syarika lah, wa asyhadu anna Muhammadan 'abduhu wa rasuluh. Allahummaj'alni minat-tawwabina waj'alni minal-mutathahhirin.",
    translation:
      'Aku bersaksi tiada Tuhan selain Allah Yang Maha Esa tiada sekutu bagi-Nya, dan aku bersaksi bahwa Muhammad adalah hamba dan utusan-Nya. Ya Allah, jadikanlah aku termasuk orang-orang yang bertaubat dan mensucikan diri.',
    reference: 'HR. Muslim No. 234 & Tirmidzi',
  },
  {
    id: 'doa-masjid',
    number: '03',
    title: 'Doa Masuk & Keluar Masjid',
    subtitle: 'Sholat • Sunnah saat melangkah ke masjid',
    category: 'Sholat',
    arabic:
      'اَللّٰهُمَّ افْتَحْ لِيْ أَبْوَابَ رَحْمَتِكَ — (Keluar): اَللّٰهُمَّ إِنِّيْ أَسْأَلُكَ مِنْ فَضْلِكَ',
    latin:
      "Masuk: Allahummaftah li abwaba rahmatik. Keluar: Allahumma inni as'aluka min fadhlik.",
    translation:
      'Ya Allah, bukakanlah bagiku pintu-pintu rahmat-Mu. (Keluar): Ya Allah, sesungguhnya aku memohon kepada-Mu sebagian dari karunia-Mu.',
    reference: 'HR. Muslim No. 713',
  },
  {
    id: 'doa-iftitah',
    number: '04',
    title: 'Doa Iftitah',
    subtitle: 'Sholat • Dibaca setelah takbiratul ihram',
    category: 'Sholat',
    popular: true,
    arabic:
      'اَللّٰهُ أَكْبَرُ كَبِيْرًا وَالْحَمْدُ لِلّٰهِ كَثِيْرًا وَسُبْحَانَ اللّٰهِ بُكْرَةً وَأَصِيْلًا، إِنِّيْ وَجَّهْتُ وَجْهِيَ لِلَّذِيْ فَطَرَ السَّمَاوَاتِ وَالْأَرْضَ حَنِيْفًا مُسْلِمًا وَمَا أَنَا مِنَ الْمُشْرِكِيْنَ',
    latin:
      'Allahu akbar kabira, wal-hamdulillahi katsira, wa subhanallahi bukrataw wa ashila. Inni wajjahtu wajhiya lilladzi fatharas-samawati wal-ardha hanifam muslimaw wa ma ana minal-musyrikin.',
    translation:
      'Allah Maha Besar dengan sebesar-besarnya, segala puji bagi Allah sebanyak-banyaknya, dan Maha Suci Allah di waktu pagi dan petang. Sungguh aku hadapkan wajahku kepada Dzat yang menciptakan langit dan bumi dengan lurus dan berserah diri, dan aku bukanlah termasuk orang-orang musyrik.',
    reference: 'HR. Muslim No. 601 & 771',
  },
  {
    id: 'doa-qunut',
    number: '05',
    title: 'Doa Qunut Subuh',
    subtitle: 'Sholat • Dibaca pada rakaat kedua Subuh',
    category: 'Sholat',
    popular: true,
    arabic:
      'اَللّٰهُمَّ اهْدِنِيْ فِيْمَنْ هَدَيْتَ، وَعَافِنِيْ فِيْمَنْ عَافَيْتَ، وَتَوَلَّنِيْ فِيْمَنْ تَوَلَّيْتَ، وَبَارِكْ لِيْ فِيْمَا أَعْطَيْتَ، وَقِنِيْ شَرَّ مَا قَضَيْتَ',
    latin:
      "Allahummahdini fiman hadait, wa 'afini fiman 'afait, wa tawallani fiman tawallait, wa barik li fima a'thait, wa qini syarra ma qadhait.",
    translation:
      'Ya Allah, berilah aku petunjuk sebagaimana orang yang telah Engkau beri petunjuk, berilah aku keselamatan sebagaimana orang yang telah Engkau selamatkan, lindungilah aku sebagaimana orang yang Engkau lindungi, berkahilah apa yang Engkau berikan kepadaku, dan peliharalah aku dari keburukan yang telah Engkau tetapkan.',
    reference: 'HR. Abu Dawud & Tirmidzi',
  },
  {
    id: 'doa-duduk-sujud',
    number: '06',
    title: 'Doa Duduk di Antara Dua Sujud',
    subtitle: 'Sholat • Memohon ampun, rahmat & rezeki',
    category: 'Sholat',
    arabic:
      'رَبِّ اغْفِرْ لِيْ وَارْحَمْنِيْ وَاجْبُرْنِيْ وَارْفَعْنِيْ وَارْزُقْنِيْ وَاهْدِنِيْ وَعَافِنِيْ وَاعْفُ عَنِّيْ',
    latin:
      "Rabbighfir li, warhamni, wajburni, warfa'ni, warzuqni, wahdini, wa 'afini, wa'fu 'anni.",
    translation:
      'Ya Tuhanku, ampunilah aku, rahmatilah aku, cukupkanlah kekuranganku, angkatlah derajatku, berilah aku rezeki, berilah aku petunjuk, berilah aku kesehatan, dan maafkanlah aku.',
    reference: 'HR. Abu Dawud & Ibnu Majah',
  },
  {
    id: 'doa-setelah-sholat',
    number: '07',
    title: 'Doa Setelah Sholat Fardhu',
    subtitle: 'Sholat • Dzikir & syukur usai salam',
    category: 'Sholat',
    popular: true,
    arabic:
      'أَسْتَغْفِرُ اللّٰهَ الْعَظِيْمَ (3×) اَللّٰهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ، اَللّٰهُمَّ أَعِنِّيْ عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ',
    latin:
      "Astaghfirullahal-'azhim (3x). Allahumma antas-salam wa minkas-salam, tabarakta ya dzal-jalali wal-ikram. Allahumma a'inni 'ala dzikrika wa syukrika wa husni 'ibadatik.",
    translation:
      'Aku memohon ampun kepada Allah Yang Maha Agung (3x). Ya Allah, Engkaulah Maha Sejahtera dan dari-Mulah kesejahteraan, Maha Berkah Engkau wahai Pemilik keagungan dan kemuliaan. Ya Allah, tolonglah aku untuk selalu mengingat-Mu, bersyukur kepada-Mu, dan memperbaiki ibadahku kepada-Mu.',
    reference: 'HR. Muslim No. 591 & Abu Dawud',
  },
  {
    id: 'doa-dunia-akhirat',
    number: '08',
    title: 'Doa Kebaikan Dunia & Akhirat (Sapu Jagat)',
    subtitle: 'Sholat • Doa paling sering dibaca Nabi ﷺ',
    category: 'Sholat',
    popular: true,
    arabic:
      'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
    latin:
      "Rabbana atina fid-dunya hasanah, wa fil-akhirati hasanah, wa qina 'adzaban-nar.",
    translation:
      'Ya Tuhan kami, berilah kami kebaikan di dunia dan kebaikan di akhirat, serta lindungilah kami dari azab neraka.',
    reference: 'QS. Al-Baqarah: 201',
  },
  {
    id: 'doa-orang-tua',
    number: '09',
    title: 'Doa untuk Kedua Orang Tua',
    subtitle: 'Sholat • Memohon ampunan & rahmat ibu-bapak',
    category: 'Sholat',
    popular: true,
    arabic:
      'رَبِّ اغْفِرْ لِيْ وَلِوَالِدَيَّ وَارْحَمْهُمَا كَمَا رَبَّيَانِيْ صَغِيْرًا',
    latin:
      'Rabbighfir li wa liwalidayya warhamhuma kama rabbayani shaghira.',
    translation:
      'Ya Tuhanku, ampunilah dosaku dan dosa kedua orang tuaku, serta sayangilah keduanya sebagaimana mereka menyayangiku di waktu kecil.',
    reference: 'QS. Al-Isra: 24',
  },

  // === HARIAN ===
  {
    id: 'doa-makan',
    number: '10',
    title: 'Doa Sebelum & Sesudah Makan',
    subtitle: 'Harian • 2 Doa lengkap latin & arti',
    category: 'Harian',
    popular: true,
    arabic:
      'بِسْمِ اللّٰهِ وَعَلَى بَرَكَةِ اللّٰهِ — (Sesudah): اَلْحَمْدُ لِلّٰهِ الَّذِيْ أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِيْنَ',
    latin:
      'Sebelum: Bismillahi wa ‘ala barakatillah. Sesudah: Alhamdulillahil-ladzi ath‘amana wa saqana wa ja‘alana muslimin.',
    translation:
      'Dengan menyebut nama Allah dan atas berkah Allah. (Sesudah): Segala puji bagi Allah yang telah memberi kami makan dan minum serta menjadikan kami orang-orang Islam.',
    reference: 'HR. Abu Dawud & Tirmidzi',
  },
  {
    id: 'doa-rumah',
    number: '11',
    title: 'Doa Keluar & Masuk Rumah',
    subtitle: 'Harian • Perlindungan saat bertugas & safar',
    category: 'Harian',
    popular: true,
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
    number: '12',
    title: 'Doa Naik Kendaraan & Perjalanan',
    subtitle: 'Harian • Keselamatan dalam dinas & safar',
    category: 'Harian',
    popular: true,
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
    number: '13',
    title: 'Doa Sebelum Tidur & Bangun Tidur',
    subtitle: 'Harian • 2 Doa sunnah malam & pagi',
    category: 'Harian',
    popular: true,
    arabic:
      'بِاسْمِكَ اللّٰهُمَّ أَحْيَا وَبِاسْمِكَ أَمُوْتُ — (Bangun): اَلْحَمْدُ لِلّٰهِ الَّذِيْ أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُوْرُ',
    latin:
      'Tidur: Bismikallahumma ahya wa bismika amut. Bangun: Alhamdulillahil-ladzi ahyana ba‘da ma amatana wa ilaihin-nusyur.',
    translation:
      'Dengan menyebut nama-Mu ya Allah aku hidup dan dengan menyebut nama-Mu aku mati. (Bangun): Segala puji bagi Allah yang menghidupkan kami kembali setelah mematikan kami dan kepada-Nya kami dibangkitkan.',
    reference: 'HR. Bukhari No. 6324',
  },
  {
    id: 'doa-wc',
    number: '14',
    title: 'Doa Masuk & Keluar Kamar Mandi',
    subtitle: 'Harian • Adab masuk & keluar kamar kecil',
    category: 'Harian',
    arabic:
      'اَللّٰهُمَّ إِنِّيْ أَعُوْذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ — (Keluar): غُفْرَانَكَ',
    latin:
      "Masuk: Allahumma inni a'udzu bika minal-khubutsi wal-khaba'its. Keluar: Ghufranak.",
    translation:
      'Ya Allah, sesungguhnya aku berlindung kepada-Mu dari gangguan setan laki-laki dan setan perempuan. (Keluar): Aku memohon ampunan-Mu.',
    reference: 'HR. Bukhari No. 142 & Abu Dawud',
  },
  {
    id: 'doa-bercermin',
    number: '15',
    title: 'Doa Bercermin & Berpakaian',
    subtitle: 'Harian • Memohon akhlak mulia & berkah',
    category: 'Harian',
    arabic:
      'اَللّٰهُمَّ كَمَا حَسَّنْتَ خَلْقِيْ فَحَسِّنْ خُلُقِيْ',
    latin: 'Allahumma kama hassanta khalqi fa hassin khuluqi.',
    translation:
      'Ya Allah, sebagaimana Engkau telah memperindah rupaku, maka perindahlah pula akhlakku.',
    reference: 'HR. Ahmad No. 24392',
  },
  {
    id: 'doa-rezeki',
    number: '16',
    title: 'Doa Ilmu Bermanfaat & Rezeki Halal',
    subtitle: 'Harian • Dibaca setiap pagi usai Subuh',
    category: 'Harian',
    popular: true,
    arabic:
      'اَللّٰهُمَّ إِنِّيْ أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا',
    latin:
      "Allahumma inni as'aluka 'ilman nafi'a, wa rizqan thayyiba, wa 'amalan mutaqabbala.",
    translation:
      'Ya Allah, sesungguhnya aku memohon kepada-Mu ilmu yang bermanfaat, rezeki yang halal lagi baik, dan amal yang diterima.',
    reference: 'HR. Ibnu Majah No. 925',
  },
  {
    id: 'doa-dimudahkan-urusan',
    number: '17',
    title: 'Doa Dimudahkan Segala Urusan & Tugas',
    subtitle: 'Harian • Saat menghadapi tugas berat / ujian',
    category: 'Harian',
    popular: true,
    arabic:
      'اَللّٰهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا، وَأَنْتَ تَجْعَلُ الْحَزْنَ إِذَا شِئْتَ سَهْلًا',
    latin:
      "Allahumma la sahla illa ma ja'altahu sahla, wa anta taj'alul-hazna idza syi'ta sahla.",
    translation:
      'Ya Allah, tidak ada kemudahan kecuali yang Engkau jadikan mudah, dan Engkau menjadikan kesedihan (kesulitan), jika Engkau kehendaki, menjadi mudah.',
    reference: 'HR. Ibnu Hibban No. 974',
  },
  {
    id: 'doa-lapang-dada',
    number: '18',
    title: 'Doa Kelapangan Hati & Kelancaran Bicara',
    subtitle: 'Harian • Doa Nabi Musa AS sebelum bertugas',
    category: 'Harian',
    arabic:
      'رَبِّ اشْرَحْ لِيْ صَدْرِيْ، وَيَسِّرْ لِيْ أَمْرِيْ، وَاحْلُلْ عُقْدَةً مِنْ لِسَانِيْ يَفْقَهُوْا قَوْلِيْ',
    latin:
      "Rabbisyrah li shadri, wa yassir li amri, wahlul 'uqdatam mil-lisani yafqahu qauli.",
    translation:
      'Ya Tuhanku, lapangkanlah dadaku, mudahkanlah segala urusanku, dan lepaskanlah kekakuan dari lidahku agar mereka memahami perkataanku.',
    reference: 'QS. Thaha: 25–28',
  },
  {
    id: 'doa-hujan',
    number: '19',
    title: 'Doa Ketika Turun Hujan',
    subtitle: 'Harian • Memohon hujan yang membawa berkah',
    category: 'Harian',
    arabic: 'اَللّٰهُمَّ صَيِّبًا نَافِعًا',
    latin: "Allahumma shayyiban nafi'a.",
    translation: 'Ya Allah, turunkanlah hujan yang membawa manfaat.',
    reference: 'HR. Bukhari No. 1032',
  },
  {
    id: 'doa-sakit',
    number: '20',
    title: 'Doa Menjenguk Orang Sakit & Kesembuhan',
    subtitle: 'Harian • Memohon kesembuhan sempurna',
    category: 'Harian',
    popular: true,
    arabic:
      'اَللّٰهُمَّ رَبَّ النَّاسِ أَذْهِبِ الْبَأْسَ، اِشْفِ أَنْتَ الشَّافِيْ لَا شِفَاءَ إِلَّا شِفَاؤُكَ شِفَاءً لَا يُغَادِرُ سَقَمًا',
    latin:
      "Allahumma rabban-nas adzhibil-ba's, isyfi antasy-syafi la syifa'a illa syifa'uka syifa'an la yughadiru saqama.",
    translation:
      'Ya Allah, Tuhan seluruh manusia, hilangkanlah penyakit ini. Sembuhkanlah, Engkaulah Maha Penyembuh; tiada kesembuhan kecuali kesembuhan dari-Mu, kesembuhan yang tidak meninggalkan rasa sakit sedikit pun.',
    reference: 'HR. Bukhari No. 5743',
  },
  {
    id: 'doa-terhindar-hutang',
    number: '21',
    title: 'Doa Terhindar dari Sedih, Malas & Hutang',
    subtitle: 'Harian • Mohon kekuatan jiwa & kelapangan',
    category: 'Harian',
    arabic:
      'اَللّٰهُمَّ إِنِّيْ أَعُوْذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْجُبْنِ وَالْبُخْلِ، وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ',
    latin:
      "Allahumma inni a'udzu bika minal-hammi wal-hazan, wal-'ajzi wal-kasal, wal-jubni wal-bukhl, wa dhala'id-daini wa ghalabatir-rijal.",
    translation:
      'Ya Allah, aku berlindung kepada-Mu dari kegelisahan dan kesedihan, dari kelemahan dan kemalasan, dari sifat pengecut dan kikir, serta dari lilitan hutang dan tekanan orang lain.',
    reference: 'HR. Bukhari No. 6369',
  },
  {
    id: 'doa-istiqamah',
    number: '22',
    title: 'Doa Mohon Keteguhan Hati (Istiqamah)',
    subtitle: 'Harian • Tetap teguh di atas agama Allah',
    category: 'Harian',
    popular: true,
    arabic: 'يَا مُقَلِّبَ الْقُلُوْبِ ثَبِّتْ قَلْبِيْ عَلَى دِيْنِكَ',
    latin: 'Ya muqallibal-qulub, tsabbit qalbi ‘ala dinik.',
    translation:
      'Wahai Dzat yang membolak-balikkan hati, teguhkanlah hatiku di atas agama-Mu.',
    reference: 'HR. Tirmidzi No. 2140',
  },

  // === PAGI & PETANG ===
  {
    id: 'ayat-kursi',
    number: '23',
    title: 'Ayat Kursi (Perlindungan Pagi & Petang)',
    subtitle: 'Pagi & Petang • Penjagaan Allah sepanjang hari',
    category: 'Pagi & Petang',
    popular: true,
    arabic:
      'اَللّٰهُ لَا إِلٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّوْمُ، لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ، لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ، مَنْ ذَا الَّذِيْ يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ، يَعْلَمُ مَا بَيْنَ أَيْدِيْهِمْ وَمَا خَلْفَهُمْ، وَلَا يُحِيْطُوْنَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ، وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ، وَلَا يَؤُوْدُهُ حِفْظُهُمَا وَهُوَ الْعَلِيُّ الْعَظِيْمُ',
    latin:
      "Allahu la ilaha illa huwal-hayyul-qayyum, la ta'khudzuhu sinatuw wa la naum, lahu ma fis-samawati wa ma fil-ardh, man dzal-ladzi yasyfa'u 'indahu illa bi'idznih, ya'lamu ma baina aidihim wa ma khalfahum, wa la yuhithuna bisyai'im min 'ilmihi illa bima sya'a, wasi'a kursiyyuhus-samawati wal-ardh, wa la ya'uduhu hifzhuhuma wa huwal-'aliyyul-'azhim.",
    translation:
      'Allah, tidak ada Tuhan selain Dia Yang Maha Hidup lagi terus-menerus mengurus makhluk-Nya; tidak mengantuk dan tidak tidur. Milik-Nya apa yang di langit dan di bumi. Tidak ada yang dapat memberi syafaat di sisi-Nya tanpa izin-Nya. Kursi-Nya meliputi langit dan bumi, dan Dia tidak merasa berat memelihara keduanya. Dia Maha Tinggi lagi Maha Besar.',
    reference: 'QS. Al-Baqarah: 255',
  },
  {
    id: 'dzikir-pagi-1',
    number: '24',
    title: 'Sayyidul Istighfar',
    subtitle: 'Pagi & Petang • Penghulu segala istighfar',
    category: 'Pagi & Petang',
    popular: true,
    arabic:
      'اَللّٰهُمَّ أَنْتَ رَبِّيْ لَا إِلٰهَ إِلَّا أَنْتَ، خَلَقْتَنِيْ وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوْذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوْءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوْءُ بِذَنْبِيْ فَاغْفِرْ لِيْ فَإِنَّهُ لَا يَغْفِرُ الذُّنُوْبَ إِلَّا أَنْتَ',
    latin:
      "Allahumma anta rabbi la ilaha illa anta, khalaqtani wa ana 'abduka, wa ana 'ala 'ahdika wa wa'dika mastatha'tu, a'udzu bika min syarri ma shana'tu, abu'u laka bini'matika 'alayya wa abu'u bidzanbi faghfir li fa'innahu la yaghfirudz-dzunuba illa anta.",
    translation:
      'Ya Allah, Engkau adalah Tuhanku, tiada sesembahan yang hak selain Engkau. Engkau menciptakanku dan aku adalah hamba-Mu. Aku berlindung kepada-Mu dari keburukan yang aku perbuat, aku mengakui nikmat-Mu kepadaku dan mengakui dosaku, maka ampunilah aku karena tiada yang mengampuni dosa selain Engkau.',
    reference: 'HR. Bukhari No. 6306',
  },
  {
    id: 'dzikir-pagi-2',
    number: '25',
    title: 'Dzikir Perlindungan Diri & Tugas (3×)',
    subtitle: 'Pagi & Petang • Dijauhkan dari segala bahaya',
    category: 'Pagi & Petang',
    popular: true,
    arabic:
      'بِسْمِ اللّٰهِ الَّذِيْ لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيْعُ الْعَلِيْمُ',
    latin:
      "Bismillahil-ladzi la yadhurru ma'asmihi syai'un fil-ardhi wa la fis-sama'i wa huwas-sami'ul-'alim.",
    translation:
      'Dengan nama Allah yang bersama nama-Nya tidak ada sesuatu pun di bumi maupun di langit yang dapat membahayakan, dan Dia Maha Mendengar lagi Maha Mengetahui.',
    reference: 'HR. Abu Dawud & Tirmidzi',
  },
  {
    id: 'dzikir-ridha',
    number: '26',
    title: 'Dzikir Ridha kepada Allah & Islam (3×)',
    subtitle: 'Pagi & Petang • Memantapkan keimanan',
    category: 'Pagi & Petang',
    arabic:
      'رَضِيْتُ بِاللّٰهِ رَبًّا، وَبِالْإِسْلَامِ دِيْنًا، وَبِمُحَمَّدٍ صَلَّى اللّٰهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا',
    latin:
      'Radhitu billahi rabba, wa bil-islami dina, wa bi Muhammadin shallallahu ‘alaihi wa sallama nabiyya.',
    translation:
      'Aku ridha Allah sebagai Tuhanku, Islam sebagai agamaku, dan Muhammad ﷺ sebagai Nabiku.',
    reference: 'HR. Abu Dawud No. 5072',
  },
  {
    id: 'dzikir-kesehatan',
    number: '27',
    title: 'Doa Kesehatan Badan & Keselamatan (3×)',
    subtitle: 'Pagi & Petang • Mohon kesehatan jasmani & iman',
    category: 'Pagi & Petang',
    popular: true,
    arabic:
      'اَللّٰهُمَّ عَافِنِيْ فِيْ بَدَنِيْ، اَللّٰهُمَّ عَافِنِيْ فِيْ سَمْعِيْ، اَللّٰهُمَّ عَافِنِيْ فِيْ بَصَرِيْ، لَا إِلٰهَ إِلَّا أَنْتَ',
    latin:
      "Allahumma 'afini fi badani, Allahumma 'afini fi sam'i, Allahumma 'afini fi bashari, la ilaha illa anta.",
    translation:
      'Ya Allah, sehatkanlah badanku. Ya Allah, sehatkanlah pendengaranku. Ya Allah, sehatkanlah penglihatanku. Tiada Tuhan yang berhak disembah selain Engkau.',
    reference: 'HR. Abu Dawud No. 5090',
  },
  {
    id: 'shalawat-nabi',
    number: '28',
    title: 'Shalawat Nabi Muhammad ﷺ (10×)',
    subtitle: 'Pagi & Petang • Mendapat syafaat Rasulullah ﷺ',
    category: 'Pagi & Petang',
    popular: true,
    arabic:
      'اَللّٰهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ',
    latin:
      "Allahumma shalli wa sallim 'ala nabiyyina Muhammadin wa 'ala ali Muhammad.",
    translation:
      'Ya Allah, limpahkanlah shalawat dan salam kepada Nabi kami Muhammad beserta keluarga beliau.',
    reference: 'HR. Thabrani',
  },
  {
    id: 'doa-ruku-itidal',
    number: '29',
    title: "Doa Ruku' & I'tidal",
    subtitle: 'Sholat • Bacaan ruku dan bangkit dari ruku',
    category: 'Sholat',
    arabic:
      'سُبْحَانَ رَبِّيَ الْعَظِيْمِ وَبِحَمْدِهِ (3×) — رَبَّنَا لَكَ الْحَمْدُ مِلْءَ السَّمَاوَاتِ وَمِلْءَ الْأَرْضِ',
    latin:
      "Ruku': Subhana rabbiyal-'azhimi wa bihamdih (3x). I'tidal: Rabbana lakal-hamdu mil'as-samawati wa mil'al-ardh.",
    translation:
      'Maha Suci Tuhanku Yang Maha Agung dan segala puji bagi-Nya. Ya Tuhan kami, bagi-Mu segala puji sepenuh langit dan sepenuh bumi.',
    reference: 'HR. Muslim No. 476 & Abu Dawud',
  },
  {
    id: 'doa-sujud',
    number: '30',
    title: 'Doa Sujud dalam Sholat',
    subtitle: 'Sholat • Saat paling dekat dengan Allah',
    category: 'Sholat',
    arabic:
      'سُبْحَانَ رَبِّيَ الْأَعْلَى وَبِحَمْدِهِ (3×) — سُبْحَانَكَ اللّٰهُمَّ رَبَّنَا وَبِحَمْدِكَ اَللّٰهُمَّ اغْفِرْ لِيْ',
    latin:
      "Subhana rabbiyal-a'la wa bihamdih (3x). Subhanakallahumma rabbana wa bihamdika Allahummaghfir li.",
    translation:
      'Maha Suci Tuhanku Yang Maha Tinggi dan segala puji bagi-Nya. Maha Suci Engkau ya Allah Tuhan kami, dengan memuji-Mu, ya Allah ampunilah aku.',
    reference: 'HR. Bukhari No. 794 & Muslim',
  },
  {
    id: 'doa-tasyahud-akhir',
    number: '31',
    title: 'Doa Perlindungan 4 Perkara (Sebelum Salam)',
    subtitle: 'Sholat • Dibaca setelah tasyahud akhir',
    category: 'Sholat',
    popular: true,
    arabic:
      'اَللّٰهُمَّ إِنِّيْ أَعُوْذُ بِكَ مِنْ عَذَابِ جَهَنَّمَ، وَمِنْ عَذَابِ الْقَبْرِ، وَمِنْ فِتْنَةِ الْمَحْيَا وَالْمَمَاتِ، وَمِنْ شَرِّ فِتْنَةِ الْمَسِيْحِ الدَّجَّالِ',
    latin:
      "Allahumma inni a'udzu bika min 'adzabi jahannam, wa min 'adzabil-qabr, wa min fitnatil-mahya wal-mamat, wa min syarri fitnatil-masihid-dajjal.",
    translation:
      'Ya Allah, sesungguhnya aku berlindung kepada-Mu dari siksa neraka Jahannam, dari siksa kubur, dari fitnah kehidupan dan kematian, serta dari keburukan fitnah Al-Masih Dajjal.',
    reference: 'HR. Muslim No. 588',
  },
  {
    id: 'doa-dhuha',
    number: '32',
    title: 'Doa Sholat Dhuha',
    subtitle: 'Sholat • Pembuka pintu rezeki & keberkahan',
    category: 'Sholat',
    popular: true,
    arabic:
      'اَللّٰهُمَّ إِنَّ الضُّحَاءَ ضُحَاؤُكَ، وَالْبَهَاءَ بَهَاؤُكَ، وَالْجَمَالَ جَمَالُكَ، وَالْقُوَّةَ قُوَّتُكَ، وَالْقُدْرَةَ قُدْرَتُكَ، اَللّٰهُمَّ إِنْ كَانَ رِزْقِيْ فِي السَّمَاءِ فَأَنْزِلْهُ، وَإِنْ كَانَ فِي الْأَرْضِ فَأَخْرِجْهُ، وَإِنْ كَانَ مُعَسَّرًا فَيَسِّرْهُ، وَإِنْ كَانَ حَرَامًا فَطَهِّرْهُ، وَإِنْ كَانَ بَعِيْدًا فَقَرِّبْهُ',
    latin:
      "Allahumma innadh-dhuha'a dhuha'uka, wal-baha'a baha'uka, wal-jamala jamaluka, wal-quwwata quwwatuka, wal-qudrata qudratuka. Allahumma in kana rizqi fis-sama'i fa anzilhu, wa in kana fil-ardhi fa akhrijhu, wa in kana mu'assaran fa yassirhu, wa in kana haraman fa thahhirhu, wa in kana ba'idan fa qarribhu.",
    translation:
      'Ya Allah, sungguh waktu dhuha adalah milik-Mu, keagungan, keindahan, kekuatan, dan kekuasaan adalah milik-Mu. Jika rezekiku masih di langit turunkanlah, jika di bumi keluarkanlah, jika sulit mudahkanlah, jika haram sucikanlah, dan jika jauh dekatkanlah.',
    reference: 'Doa Masyhur Sholat Dhuha',
  },
  {
    id: 'doa-tahajud',
    number: '33',
    title: 'Doa Sholat Tahajud',
    subtitle: 'Sholat • Doa mustajab di sepertiga malam',
    category: 'Sholat',
    popular: true,
    arabic:
      'اَللّٰهُمَّ لَكَ الْحَمْدُ أَنْتَ نُوْرُ السَّمَاوَاتِ وَالْأَرْضِ، وَلَكَ الْحَمْدُ أَنْتَ قَيِّمُ السَّمَاوَاتِ وَالْأَرْضِ، فَاغْفِرْ لِيْ مَا قَدَّمْتُ وَمَا أَخَّرْتُ وَمَا أَسْرَرْتُ وَمَا أَعْلَنْتُ',
    latin:
      "Allahumma lakal-hamdu anta nurus-samawati wal-ardh, wa lakal-hamdu anta qayyimus-samawati wal-ardh, faghfir li ma qaddamtu wa ma akhkhartu wa ma asrartu wa ma a'lantu.",
    translation:
      'Ya Allah, bagi-Mu segala puji, Engkau cahaya langit dan bumi serta pemelihara keduanya. Ampunilah dosaku yang telah lalu maupun yang akan datang, yang tersembunyi maupun yang terang-terangan.',
    reference: 'HR. Bukhari No. 1120',
  },
  {
    id: 'doa-istikharah',
    number: '34',
    title: 'Doa Sholat Istikharah',
    subtitle: 'Sholat • Mohon petunjuk pilihan terbaik',
    category: 'Sholat',
    popular: true,
    arabic:
      'اَللّٰهُمَّ إِنِّيْ أَسْتَخِيْرُكَ بِعِلْمِكَ، وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ، وَأَسْأَلُكَ مِنْ فَضْلِكَ الْعَظِيْمِ، فَإِنَّكَ تَقْدِرُ وَلَا أَقْدِرُ، وَتَعْلَمُ وَلَا أَعْلَمُ، وَأَنْتَ عَلَّامُ الْغُيُوْبِ',
    latin:
      "Allahumma inni astakhiruka bi'ilmika, wa astaqdiruka biqudratika, wa as'aluka min fadhlikal-'azhim, fa innaka taqdiru wa la aqdiru, wa ta'lamu wa la a'lamu, wa anta 'allamul-ghuyub.",
    translation:
      'Ya Allah, aku memohon pilihan terbaik dengan ilmu-Mu, memohon kekuatan dengan kekuasaan-Mu, dan memohon karunia-Mu yang agung. Sungguh Engkau Maha Kuasa sedang aku tidak, Engkau Maha Mengetahui sedang aku tidak, dan Engkau Maha Mengetahui segala yang ghaib.',
    reference: 'HR. Bukhari No. 1162',
  },
  {
    id: 'doa-hajat',
    number: '35',
    title: 'Doa Sholat Hajat',
    subtitle: 'Sholat • Memohon dikabulkannya hajat penting',
    category: 'Sholat',
    arabic:
      'لَا إِلٰهَ إِلَّا اللّٰهُ الْحَلِيْمُ الْكَرِيْمُ، سُبْحَانَ اللّٰهِ رَبِّ الْعَرْشِ الْعَظِيْمِ، اَلْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِيْنَ، أَسْأَلُكَ مُوْجِبَاتِ رَحْمَتِكَ وَعَزَائِمَ مَغْفِرَتِكَ',
    latin:
      "La ilaha illallahul-halimul-karim, subhanallahi rabbil-'arsyil-'azhim, alhamdulillahi rabbil-'alamin. As'aluka mujibati rahmatika wa 'aza'ima maghfiratik.",
    translation:
      'Tiada Tuhan selain Allah Yang Maha Penyantun lagi Maha Mulia, Maha Suci Allah Tuhan pemilik Arsy yang agung, segala puji bagi Allah Tuhan semesta alam. Aku memohon segala sebab turunnya rahmat-Mu dan ketetapan ampunan-Mu.',
    reference: 'HR. Tirmidzi No. 479',
  },
  {
    id: 'doa-selamat',
    number: '36',
    title: 'Doa Selamat (Keselamatan Dunia Akhirat)',
    subtitle: 'Sholat • Doa keselamatan jiwa, agama & rezeki',
    category: 'Sholat',
    popular: true,
    arabic:
      'اَللّٰهُمَّ إِنَّا نَسْأَلُكَ سَلَامَةً فِي الدِّيْنِ، وَعَافِيَةً فِي الْجَسَدِ، وَزِيَادَةً فِي الْعِلْمِ، وَبَرَكَةً فِي الرِّزْقِ، وَتَوْبَةً قَبْلَ الْمَوْتِ، وَرَحْمَةً عِنْدَ الْمَوْتِ، وَمَغْفِرَةً بَعْدَ الْمَوْتِ',
    latin:
      "Allahumma inna nas'aluka salamatan fid-din, wa 'afiyatan fil-jasad, wa ziyadatan fil-'ilm, wa barakatan fir-rizq, wa taubatan qablal-maut, wa rahmatan 'indal-maut, wa maghfiratan ba'dal-maut.",
    translation:
      'Ya Allah, kami memohon kepada-Mu keselamatan dalam agama, kesehatan jasmani, tambahan ilmu, keberkahan rezeki, taubat sebelum mati, rahmat ketika mati, dan ampunan setelah mati.',
    reference: 'Doa Selamat Masyhur',
  },
  {
    id: 'doa-husnul-khatimah',
    number: '37',
    title: 'Doa Mohon Husnul Khatimah',
    subtitle: 'Sholat • Mohon akhir hayat yang baik',
    category: 'Sholat',
    popular: true,
    arabic:
      'اَللّٰهُمَّ اخْتِمْ لَنَا بِحُسْنِ الْخَاتِمَةِ وَلَا تَخْتِمْ عَلَيْنَا بِسُوْءِ الْخَاتِمَةِ',
    latin:
      "Allahummakhtim lana bihusnil-khatimah, wa la takhtim 'alaina bisu'il-khatimah.",
    translation:
      'Ya Allah, akhirilah hidup kami dengan husnul khatimah (akhir yang baik), dan janganlah Engkau akhiri hidup kami dengan su’ul khatimah (akhir yang buruk).',
    reference: 'Doa Pilihan Ulama',
  },
  {
    id: 'doa-nabi-yunus',
    number: '38',
    title: 'Doa Nabi Yunus AS (Saat Kesempitan)',
    subtitle: 'Harian • Doa mustajab melepas kesusahan',
    category: 'Harian',
    popular: true,
    arabic:
      'لَا إِلٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّيْ كُنْتُ مِنَ الظَّالِمِيْنَ',
    latin: 'La ilaha illa anta subhanaka inni kuntu minazh-zhalimin.',
    translation:
      'Tidak ada Tuhan selain Engkau, Maha Suci Engkau, sesungguhnya aku termasuk orang-orang yang zalim.',
    reference: 'QS. Al-Anbiya: 87',
  },
  {
    id: 'doa-nabi-adam',
    number: '39',
    title: 'Doa Nabi Adam AS (Taubat & Ampunan)',
    subtitle: 'Harian • Memohon ampunan & rahmat Allah',
    category: 'Harian',
    popular: true,
    arabic:
      'رَبَّنَا ظَلَمْنَا أَنْفُسَنَا وَإِنْ لَمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُوْنَنَّ مِنَ الْخَاسِرِيْنَ',
    latin:
      'Rabbana zhalamna anfusana wa illam taghfir lana wa tarhamna lanakunanna minal-khasirin.',
    translation:
      'Ya Tuhan kami, kami telah menganiaya diri kami sendiri, dan jika Engkau tidak mengampuni kami serta memberi rahmat kepada kami, niscaya kami termasuk orang-orang yang merugi.',
    reference: 'QS. Al-A’raf: 23',
  },
  {
    id: 'doa-keluarga-sakinah',
    number: '40',
    title: 'Doa Keluarga Sakinah & Anak Shalih',
    subtitle: 'Harian • Penyejuk hati & pemimpin bertakwa',
    category: 'Harian',
    popular: true,
    arabic:
      'رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِيْنَ إِمَامًا',
    latin:
      "Rabbana hab lana min azwajina wa dzurriyyatina qurrata a'yuniw waj'alna lil-muttaqina imama.",
    translation:
      'Ya Tuhan kami, anugerahkanlah kepada kami pasangan dan keturunan kami sebagai penyejuk hati, dan jadikanlah kami pemimpin bagi orang-orang yang bertakwa.',
    reference: 'QS. Al-Furqan: 74',
  },
  {
    id: 'doa-belajar',
    number: '41',
    title: 'Doa Sebelum Belajar & Menuntut Ilmu',
    subtitle: 'Harian • Mohon tambahan ilmu & pemahaman',
    category: 'Harian',
    popular: true,
    arabic: 'رَبِّ زِدْنِيْ عِلْمًا وَارْزُقْنِيْ فَهْمًا',
    latin: "Rabbi zidni 'ilma warzuqni fahma.",
    translation:
      'Ya Tuhanku, tambahkanlah kepadaku ilmu pengetahuan dan berilah aku rezeki berupa pemahaman yang baik.',
    reference: 'QS. Thaha: 114',
  },
  {
    id: 'doa-mulai-tugas',
    number: '42',
    title: 'Doa Sebelum Bekerja / Memulai Dinas',
    subtitle: 'Harian • Memohon kelancaran & berkah tugas',
    category: 'Harian',
    popular: true,
    arabic:
      'بِسْمِ اللّٰهِ عَلَى نَفْسِيْ وَمَالِيْ وَدِيْنِيْ، اَللّٰهُمَّ رَضِّنِيْ بِقَضَائِكَ وَبَارِكْ لِيْ فِيْمَا قُدِّرَ لِيْ',
    latin:
      "Bismillahi 'ala nafsi wa mali wa dini. Allahumma radhdhini biqadha'ika wa barik li fima quddira li.",
    translation:
      'Dengan nama Allah atas diriku, hartaku, dan agamaku. Ya Allah, jadikanlah aku ridha terhadap ketetapan-Mu dan berkahilah apa yang telah Engkau takdirkan untukku.',
    reference: 'HR. Ibnu Sunni',
  },
  {
    id: 'doa-saat-marah',
    number: '43',
    title: 'Doa Ketika Marah & Menenangkan Hati',
    subtitle: 'Harian • Meredam amarah & godaan setan',
    category: 'Harian',
    arabic: 'أَعُوْذُ بِاللّٰهِ مِنَ الشَّيْطَانِ الرَّجِيْمِ',
    latin: "A'udzu billahi minasy-syaithanir-rajim.",
    translation: 'Aku berlindung kepada Allah dari godaan setan yang terkutuk.',
    reference: 'HR. Bukhari No. 3282',
  },
  {
    id: 'doa-petir-angin',
    number: '44',
    title: 'Doa Mendengar Petir & Angin Kencang',
    subtitle: 'Harian • Memohon kebaikan cuaca & alam',
    category: 'Harian',
    arabic:
      'سُبْحَانَ الَّذِيْ يُسَبِّحُ الرَّعْدُ بِحَمْدِهِ وَالْمَلَائِكَةُ مِنْ خِيْفَتِهِ',
    latin:
      "Subhanal-ladzi yusabbihur-ra'du bihamdihi wal-mala'ikatu min khifatih.",
    translation:
      'Maha Suci Allah yang petir bertasbih dengan memuji-Nya dan para malaikat pun bertasbih karena takut kepada-Nya.',
    reference: 'HR. Malik dalam Al-Muwaththa',
  },
  {
    id: 'doa-nikmat',
    number: '45',
    title: 'Doa Mendapat Nikmat / Kabar Gembira',
    subtitle: 'Harian • Ungkapan syukur kepada Allah',
    category: 'Harian',
    arabic: 'اَلْحَمْدُ لِلّٰهِ الَّذِيْ بِنِعْمَتِهِ تَتِمُّ الصَّالِحَاتُ',
    latin: 'Alhamdulillahil-ladzi bini‘matihi tatimmush-shalihat.',
    translation:
      'Segala puji bagi Allah yang dengan nikmat-Nya segala kebaikan menjadi sempurna.',
    reference: 'HR. Ibnu Majah No. 3803',
  },
  {
    id: 'doa-musibah',
    number: '46',
    title: 'Doa Ketika Tertimpa Musibah',
    subtitle: 'Harian • Mohon pahala & ganti yang lebih baik',
    category: 'Harian',
    popular: true,
    arabic:
      'إِنَّا لِلّٰهِ وَإِنَّا إِلَيْهِ رَاجِعُوْنَ، اَللّٰهُمَّ أْجُرْنِيْ فِيْ مُصِيْبَتِيْ وَأَخْلِفْ لِيْ خَيْرًا مِنْهَا',
    latin:
      "Inna lillahi wa inna ilaihi raji'un. Allahumma'jurni fi mushibati wa akhlif li khairan minha.",
    translation:
      'Sesungguhnya kami milik Allah dan kepada-Nya kami kembali. Ya Allah, berilah aku pahala dalam musibahku ini dan gantilah untukku dengan sesuatu yang lebih baik darinya.',
    reference: 'HR. Muslim No. 918',
  },
  {
    id: 'doa-masuk-pasar',
    number: '47',
    title: 'Doa Masuk Pasar / Pusat Keramaian',
    subtitle: 'Harian • Dzikir agung di tempat keramaian',
    category: 'Harian',
    arabic:
      'لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيْكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، يُحْيِيْ وَيُمِيْتُ، وَهُوَ حَيٌّ لَا يَمُوْتُ، بِيَدِهِ الْخَيْرُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيْرٌ',
    latin:
      "La ilaha illallahu wahdahu la syarika lah, lahul-mulku wa lahul-hamdu, yuhyi wa yumit, wa huwa hayyun la yamut, biyadihil-khairu wa huwa 'ala kulli syai'in qadir.",
    translation:
      'Tiada Tuhan selain Allah Yang Maha Esa tiada sekutu bagi-Nya. Milik-Nya kerajaan dan segala puji, Dia yang menghidupkan dan mematikan, Dia Maha Hidup tidak pernah mati, di tangan-Nya segala kebaikan dan Dia Maha Kuasa atas segala sesuatu.',
    reference: 'HR. Tirmidzi No. 3428',
  },
  {
    id: 'doa-kafaratul-majelis',
    number: '48',
    title: 'Doa Penutup Majelis (Kafaratul Majelis)',
    subtitle: 'Pagi & Petang • Dibaca saat menutup rapat/majelis',
    category: 'Pagi & Petang',
    popular: true,
    arabic:
      'سُبْحَانَكَ اللّٰهُمَّ وَبِحَمْدِكَ، أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا أَنْتَ، أَسْتَغْفِرُكَ وَأَتُوْبُ إِلَيْكَ',
    latin:
      'Subhanakallahumma wa bihamdika, asyhadu alla ilaha illa anta, astaghfiruka wa atubu ilaik.',
    translation:
      'Maha Suci Engkau ya Allah dan segala puji bagi-Mu. Aku bersaksi bahwa tiada Tuhan selain Engkau, aku memohon ampun dan bertaubat kepada-Mu.',
    reference: 'HR. Tirmidzi No. 3433',
  },
  {
    id: 'doa-buka-puasa',
    number: '49',
    title: 'Doa Berbuka Puasa (Shahih & Masyhur)',
    subtitle: 'Harian • Dibaca saat waktu Maghrib berbuka',
    category: 'Harian',
    popular: true,
    arabic:
      'ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوْقُ وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللّٰهُ',
    latin:
      "Dzahabazh-zhama'u wabtallatil-'uruqu wa tsabatal-ajru insya'Allah.",
    translation:
      'Telah hilang rasa haus, urat-urat telah basah, dan pahala telah ditetapkan, insya Allah.',
    reference: 'HR. Abu Dawud No. 2357',
  },
  {
    id: 'doa-ziarah-kubur',
    number: '50',
    title: 'Doa Ziarah Kubur & Orang Meninggal',
    subtitle: 'Harian • Salam & doa ampunan ahli kubur',
    category: 'Harian',
    popular: true,
    arabic:
      'اَلسَّلَامُ عَلَيْكُمْ أَهْلَ الدِّيَارِ مِنَ الْمُؤْمِنِيْنَ وَالْمُسْلِمِيْنَ، وَإِنَّا إِنْ شَاءَ اللّٰهُ بِكُمْ لَاحِقُوْنَ، نَسْأَلُ اللّٰهَ لَنَا وَلَكُمُ الْعَافِيَةَ',
    latin:
      "Assalamu 'alaikum ahlad-diyari minal-mu'minina wal-muslimin, wa inna insya'Allahu bikum lahiqun, nas'alullaha lana wa lakumul-'afiyah.",
    translation:
      'Semoga keselamatan tercurah atas kalian wahai penghuni kubur dari kalangan mukminin dan muslimin. Sungguh kami insya Allah akan menyusul kalian, kami memohon keselamatan kepada Allah untuk kami dan untuk kalian.',
    reference: 'HR. Muslim No. 975',
  },
];

export const TASBIH_PRESETS = [
  { id: 'subhanallah', label: 'Subhanallah', arabic: 'سُبْحَانَ اللّٰهِ', target: 33 },
  { id: 'alhamdulillah', label: 'Alhamdulillah', arabic: 'اَلْحَمْدُ لِلّٰهِ', target: 33 },
  { id: 'allahuakbar', label: 'Allahu Akbar', arabic: 'اَللّٰهُ أَكْبَرُ', target: 33 },
  { id: 'istighfar', label: 'Astaghfirullah', arabic: 'أَسْتَغْفِرُ اللّٰهَ', target: 100 },
];
