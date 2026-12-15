# Prasetia 32 Adzan — Aplikasi Android (Military Sage Green TNI AD)

Aplikasi Jadwal Sholat, Adzan Full (tanpa terpotong + tombol Hentikan), Arah Kiblat **Bola Bumi 3D Interaktif**, Tasbih Digital, dan Doa & Dzikir Harian dengan tema **Military Loreng Sage Green TNI AD** dan watermark logo **PRASETIA 32 (Viyata Pinakawiradhika)**.

## Fitur Utama
- **Jadwal Sholat Akurat (Kemenag RI):** Perhitungan astronomis (`adhan`) lengkap dengan countdown real-time, tanggal Hijriah, dan pilihan kota Indonesia.
- **Adzan Full (Utuh sampai selesai, bisa dihentikan kapan saja):**
  - Menggunakan **Native Android `AdzanForegroundService`** (`USAGE_ALARM` + `WakeLock`) agar suara adzan tidak pernah terpotong oleh sistem Android meskipun layar terkunci.
  - Dilengkapi layar pemutar penuh (**Layar Adzan Full**) dan notifikasi Android dengan tombol **`Hentikan Adzan`** kapan saja.
- **Arah Kiblat Bola Bumi 3D (Three.js):** Globe Bumi 3D taktis yang dapat diputar & mengikuti kompas HP, dilengkapi garis busur emas (*geodesic arc*) menuju Ka'bah dan **Tasbih Digital**.
- **Doa & Dzikir Harian:** Teks Arab, Latin, dan terjemahan Indonesia (termasuk *Doa Setelah Adzan* & *Dzikir Pagi Petang*), pencarian, dan penanda favorit.
- **Light Mode (Tactical Field) & Dark Mode (Tactical Night Ops).**

## Cara Build APK Otomatis di GitHub
1. Buat repository baru di GitHub, lalu upload/push seluruh isi folder `prasetia-adzan-android` ke branch `main`.
2. Buka tab **Actions** di repository GitHub kamu.
3. Workflow **`Build Android APK (Prasetia 32 Adzan)`** akan berjalan otomatis (sekitar 2–4 menit).
4. Setelah selesai (centang hijau), buka run tersebut lalu unduh file **`Prasetia32-Adzan-APK`** di bagian **Artifacts** — di dalamnya terdapat `app-debug.apk` siap install di HP Android!

## (Opsional) Audio Adzan Full Offline
Secara default, aplikasi akan memutar file audio offline jika tersedia, atau otomatis *fallback* ke stream audio adzan penuh secara online.
Untuk 100% **offline tanpa internet**, salin file MP3 adzan penuh ke dua lokasi berikut:
- `android/app/src/main/res/raw/adzan_makkah_full.mp3`
- `android/app/src/main/res/raw/adzan_madinah_full.mp3`
- `android/app/src/main/res/raw/adzan_subuh_full.mp3`
- `public/audio/adzan_makkah_full.mp3` (untuk pratinjau web)
