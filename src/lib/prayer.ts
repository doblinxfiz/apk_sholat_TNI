import {
  CalculationMethod,
  Coordinates,
  Madhab,
  PrayerTimes,
  Qibla,
} from 'adhan';

export type CalcMethodId = 'kemenag' | 'mwl' | 'umm_al_qura' | 'singapore';

export interface CityLocation {
  name: string;
  province: string;
  lat: number;
  lng: number;
}

export const INDONESIAN_CITIES: CityLocation[] = [
  { name: 'Jakarta Selatan', province: 'DKI Jakarta', lat: -6.2615, lng: 106.8106 },
  { name: 'Bandung', province: 'Jawa Barat', lat: -6.9175, lng: 107.6191 },
  { name: 'Semarang', province: 'Jawa Tengah', lat: -6.9667, lng: 110.4167 },
  { name: 'Yogyakarta', province: 'DI Yogyakarta', lat: -7.7956, lng: 110.3695 },
  { name: 'Surabaya', province: 'Jawa Timur', lat: -7.2575, lng: 112.7521 },
  { name: 'Medan', province: 'Sumatera Utara', lat: 3.5952, lng: 98.6722 },
  { name: 'Makassar', province: 'Sulawesi Selatan', lat: -5.1477, lng: 119.4327 },
  { name: 'Balikpapan', province: 'Kalimantan Timur', lat: -1.2379, lng: 116.8529 },
  { name: 'Jayapura', province: 'Papua', lat: -2.5916, lng: 140.669 },
  { name: 'Magelang', province: 'Jawa Tengah', lat: -7.4797, lng: 110.2177 },
];

export type PrayerKey =
  | 'imsak'
  | 'subuh'
  | 'terbit'
  | 'dzuhur'
  | 'ashar'
  | 'maghrib'
  | 'isya';

export interface PrayerItem {
  key: PrayerKey;
  label: string;
  time: Date;
  timeStr: string;
  isWajib: boolean;
}

export interface DailySchedule {
  items: PrayerItem[];
  nextPrayer: PrayerItem;
  countdownText: string;
  countdownMs: number;
}

export function getCalculationParams(method: CalcMethodId, offsetMinutes = 0) {
  let params = CalculationMethod.Singapore(); // Fajr 20°, Isha 18° — matches Kemenag RI
  if (method === 'mwl') {
    params = CalculationMethod.MuslimWorldLeague();
  } else if (method === 'umm_al_qura') {
    params = CalculationMethod.UmmAlQura();
  }
  params.madhab = Madhab.Shafi;
  if (offsetMinutes !== 0) {
    params.adjustments.fajr = offsetMinutes;
    params.adjustments.dhuhr = offsetMinutes;
    params.adjustments.asr = offsetMinutes;
    params.adjustments.maghrib = offsetMinutes;
    params.adjustments.isha = offsetMinutes;
  }
  return params;
}

export function formatHHMM(date: Date): string {
  return date.toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).replace('.', ':');
}

export function computeDailySchedule(
  lat: number,
  lng: number,
  date: Date,
  method: CalcMethodId = 'kemenag',
  offsetMinutes = 0,
  now: Date = new Date()
): DailySchedule {
  const coords = new Coordinates(lat, lng);
  const params = getCalculationParams(method, offsetMinutes);
  const pt = new PrayerTimes(coords, date, params);

  const imsakTime = new Date(pt.fajr.getTime() - 10 * 60 * 1000);

  const items: PrayerItem[] = [
    { key: 'imsak', label: 'Imsak', time: imsakTime, timeStr: formatHHMM(imsakTime), isWajib: false },
    { key: 'subuh', label: 'Subuh', time: pt.fajr, timeStr: formatHHMM(pt.fajr), isWajib: true },
    { key: 'terbit', label: 'Terbit', time: pt.sunrise, timeStr: formatHHMM(pt.sunrise), isWajib: false },
    { key: 'dzuhur', label: 'Dzuhur', time: pt.dhuhr, timeStr: formatHHMM(pt.dhuhr), isWajib: true },
    { key: 'ashar', label: 'Ashar', time: pt.asr, timeStr: formatHHMM(pt.asr), isWajib: true },
    { key: 'maghrib', label: 'Maghrib', time: pt.maghrib, timeStr: formatHHMM(pt.maghrib), isWajib: true },
    { key: 'isya', label: 'Isya', time: pt.isha, timeStr: formatHHMM(pt.isha), isWajib: true },
  ];

  const wajibOnly = items.filter((i) => i.isWajib);
  let nextPrayer = wajibOnly.find((p) => p.time.getTime() > now.getTime());

  if (!nextPrayer) {
    // Next prayer is tomorrow's Subuh
    const tomorrow = new Date(date);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowPt = new PrayerTimes(coords, tomorrow, params);
    nextPrayer = {
      key: 'subuh',
      label: 'Subuh',
      time: tomorrowPt.fajr,
      timeStr: formatHHMM(tomorrowPt.fajr),
      isWajib: true,
    };
  }

  const diffMs = Math.max(0, nextPrayer.time.getTime() - now.getTime());
  const totalMin = Math.floor(diffMs / 60000);
  const hours = Math.floor(totalMin / 60);
  const mins = totalMin % 60;
  const secs = Math.floor((diffMs % 60000) / 1000);

  const countdownText =
    hours > 0
      ? `${hours} jam ${mins} mnt`
      : mins > 0
        ? `${mins} mnt ${secs} dtk`
        : `${secs} detik`;

  return {
    items,
    nextPrayer,
    countdownText,
    countdownMs: diffMs,
  };
}

export function formatGregorianID(date: Date): string {
  return date.toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatHijriID(date: Date): string {
  try {
    return new Intl.DateTimeFormat('id-ID-u-ca-islamic', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(date);
  } catch {
    return '16 Rajab 1448 H';
  }
}

export function getQiblaInfo(lat: number, lng: number) {
  const bearing = Qibla(new Coordinates(lat, lng));
  const kaabaLat = 21.4225;
  const kaabaLng = 39.8262;
  const R = 6371;
  const dLat = ((kaabaLat - lat) * Math.PI) / 180;
  const dLng = ((kaabaLng - lng) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat * Math.PI) / 180) *
      Math.cos((kaabaLat * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const distanceKm = Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));

  const compassDir =
    bearing >= 247.5 && bearing < 292.5
      ? 'Barat'
      : bearing >= 292.5 && bearing < 337.5
        ? 'Barat Laut'
        : bearing >= 202.5 && bearing < 247.5
          ? 'Barat Daya'
          : 'Utara';

  return {
    bearing: Math.round(bearing),
    exactBearing: bearing,
    distanceKm,
    compassDir,
  };
}
