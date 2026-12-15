import React, { useState } from 'react';
import { Bell, Compass, Moon, Sun, Clock, BookHeart, Sparkles, LocateFixed, Shuffle } from 'lucide-react';
import { CityLocation, DailySchedule, formatHijriID } from '../lib/prayer';
import { formatHHMMSS, getTimezoneLabel } from '../lib/location';
import { DOA_LIST, DoaItem } from '../data/doa';

const MORNING_DOA_IDS = [
  'doa-rezeki',
  'doa-mulai-tugas',
  'dzikir-pagi-1',
  'dzikir-pagi-2',
  'dzikir-kesehatan',
  'doa-dhuha',
  'doa-rumah',
  'doa-kendaraan',
  'doa-dimudahkan-urusan',
];

const DAY_DOA_IDS = [
  'doa-dunia-akhirat',
  'doa-selamat',
  'doa-orang-tua',
  'doa-lapang-dada',
  'doa-dimudahkan-urusan',
  'doa-istiqamah',
  'doa-keluarga-sakinah',
  'shalawat-nabi',
  'doa-nabi-yunus',
];

const NIGHT_DOA_IDS = [
  'doa-tidur',
  'ayat-kursi',
  'dzikir-pagi-1',
  'dzikir-pagi-2',
  'doa-tahajud',
  'doa-husnul-khatimah',
  'doa-kafaratul-majelis',
  'doa-dunia-akhirat',
];

function getTimeDoaPool(hour: number): { heading: string; pool: DoaItem[] } {
  const ids =
    hour >= 4 && hour < 11
      ? MORNING_DOA_IDS
      : hour >= 11 && hour < 18
        ? DAY_DOA_IDS
        : NIGHT_DOA_IDS;
  const heading =
    hour >= 4 && hour < 11
      ? 'DOA PAGI INI'
      : hour >= 11 && hour < 18
        ? 'DOA HARI INI'
        : 'DOA MALAM INI';
  const pool = DOA_LIST.filter((d) => ids.includes(d.id));
  return { heading, pool: pool.length > 0 ? pool : DOA_LIST };
}

function pickRandomDoa(hour: number, excludeId?: string): DoaItem {
  const { pool } = getTimeDoaPool(hour);
  const candidates = excludeId ? pool.filter((d) => d.id !== excludeId) : pool;
  const src = candidates.length > 0 ? candidates : pool;
  return src[Math.floor(Math.random() * src.length)];
}

interface HomeScreenProps {
  city: CityLocation;
  now: Date;
  gpsDetecting: boolean;
  schedule: DailySchedule;
  isDark: boolean;
  onToggleDark: () => void;
  onNavigate: (tab: 'home' | 'prayer' | 'qibla' | 'doa' | 'settings') => void;
  onOpenCityPicker: () => void;
  onDetectGPS: () => void;
  onOpenDoaById: (id: string) => void;
  completedPrayers: Record<string, boolean>;
  dzikirDone: boolean;
  onToggleDzikir: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  city,
  now,
  gpsDetecting,
  schedule,
  isDark,
  onToggleDark,
  onNavigate,
  onOpenCityPicker,
  onDetectGPS,
  onOpenDoaById,
  completedPrayers,
  dzikirDone,
  onToggleDzikir,
}) => {
  const wajib = schedule.items.filter((i) => i.isWajib);
  const doneCount = wajib.filter((p) => completedPrayers[p.key]).length;
  const progressPct = Math.round(((doneCount + (dzikirDone ? 1 : 0)) / 6) * 100);
  const currentHour = now.getHours();
  const { heading: doaHeading } = getTimeDoaPool(currentHour);
  const [dailyDoa, setDailyDoa] = useState<DoaItem>(() =>
    pickRandomDoa(new Date().getHours())
  );
  const tzLabel = getTimezoneLabel(now);

  return (
    <div className="flex flex-col gap-3.5 px-4 pb-28 pt-2 sm:px-5">
      {/* Top Location & Theme/Bell Header */}
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <button
              onClick={onOpenCityPicker}
              className="flex min-w-0 items-center gap-1 text-left active:opacity-75"
            >
              <span className="truncate text-[15px] font-bold text-[var(--text-primary)] sm:text-[16px]">
                {city.name}
              </span>
              <span className="shrink-0 text-[11px] font-semibold text-[var(--olive-primary)]">▾</span>
            </button>
            <button
              onClick={onDetectGPS}
              title="Deteksi GPS Real-Time"
              className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[var(--sage-soft)] px-2 py-0.5 text-[10px] font-bold text-[var(--olive-primary)] active:scale-95"
            >
              <LocateFixed className={`h-3 w-3 ${gpsDetecting ? 'animate-spin' : ''}`} />
              <span>{gpsDetecting ? 'GPS...' : 'GPS'}</span>
            </button>
          </div>
          <p className="truncate text-[11px] text-[var(--text-secondary)] sm:text-[12px]">
            {formatHijriID(now)} • <strong className="font-semibold text-[var(--text-primary)]">{formatHHMMSS(now)} {tzLabel}</strong>
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onToggleDark}
            aria-label="Ganti Tema"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--olive-primary)] shadow-xs active:scale-95"
          >
            {isDark ? <Sun className="h-4 w-4 text-[#F2C97D]" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            onClick={() => onNavigate('settings')}
            aria-label="Pengaturan Adzan"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--olive-primary)] shadow-xs active:scale-95"
          >
            <Bell className="h-4 w-4 text-[#C89B3C] dark:text-[#F2C97D]" />
          </button>
        </div>
      </div>

      {/* Hero Prayer Card with Authentic Loreng Sage Green TNI AD */}
      <div className="camo-banner rounded-[24px] border border-[#6D8269]/40 p-4 shadow-[0_12px_26px_rgba(14,22,15,0.28)]">
        <div className="flex items-center justify-between">
          <span className="rounded-full border border-[#F2C97D]/45 bg-[#0B130D]/80 px-2.5 py-1 text-[10px] font-bold tracking-[0.09em] text-[#FFE099]">
            SHOLAT BERIKUTNYA
          </span>
          <span className="camo-sub text-[12px] font-medium text-[#F0F5F0]">
            Dalam {schedule.countdownText}
          </span>
        </div>

        <div className="mt-3 flex items-baseline justify-between">
          <h1 className="camo-title text-[32px] font-extrabold leading-none text-white">
            {schedule.nextPrayer.label}
          </h1>
          <span className="camo-title text-[32px] font-extrabold leading-none text-[#F2C97D]">
            {schedule.nextPrayer.timeStr}
          </span>
        </div>

        {/* Frosted Dark Glass 5-Prayer Strip */}
        <div className="mt-3.5 grid grid-cols-5 gap-1 rounded-[14px] border border-white/15 bg-[#0A120B]/70 p-1 backdrop-blur-xs">
          {wajib.map((p) => {
            const isNext = p.key === schedule.nextPrayer.key;
            return (
              <div
                key={p.key}
                className={`flex min-w-0 flex-col items-center rounded-[10px] px-0.5 py-1.5 text-center transition-colors ${
                  isNext
                    ? 'bg-[#F2C97D] text-[#111612]'
                    : 'text-[#DCE5DC]'
                }`}
              >
                <span className={`truncate text-[9px] sm:text-[10px] ${isNext ? 'font-bold' : 'font-medium opacity-85'}`}>
                  {p.label}
                </span>
                <span className={`text-[11px] tabular-nums sm:text-[12px] ${isNext ? 'font-extrabold' : 'font-semibold text-white'}`}>
                  {p.timeStr}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4 Quick Action Shortcuts */}
      <div className="grid grid-cols-4 gap-2.5">
        {[
          { label: 'Jadwal', icon: Clock, tab: 'prayer' as const, gold: false },
          { label: 'Kiblat', icon: Compass, tab: 'qibla' as const, gold: true },
          { label: 'Tasbih', icon: Sparkles, tab: 'qibla' as const, gold: false },
          { label: 'Doa Harian', icon: BookHeart, tab: 'doa' as const, gold: true },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              onClick={() => onNavigate(item.tab)}
              className="flex flex-col items-center gap-2 rounded-[16px] border border-[var(--border-card)] bg-[var(--bg-card)] px-2 py-3 backdrop-blur-xs active:scale-95"
            >
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-[14px] ${
                  item.gold
                    ? 'bg-[#FBF3E1] text-[#B88628] dark:bg-[#2C2618] dark:text-[#F2C97D]'
                    : 'bg-[var(--sage-soft)] text-[var(--olive-primary)]'
                }`}
              >
                <Icon className="h-5 w-5" />
              </div>
              <span className="text-[11px] font-semibold text-[var(--text-primary)]">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Daily Contextual Random Doa Card with Arabic */}
      <div className="rounded-[20px] border border-[var(--border-card)] bg-[var(--bg-card)] p-4 backdrop-blur-xs">
        <div className="flex items-center justify-between gap-2">
          <span className="shrink-0 text-[11px] font-bold tracking-[0.07em] text-[var(--olive-primary)]">
            {doaHeading}
          </span>
          <span className="truncate text-right text-[11px] font-semibold text-[var(--gold-deep)]">
            {dailyDoa.title}
          </span>
        </div>
        <div className="mt-2.5 rounded-[12px] border border-[var(--border-card)]/70 bg-[var(--sage-soft)]/45 px-3 py-2.5 text-right">
          <p
            dir="rtl"
            className="font-arabic text-[20px] leading-[1.95] text-[var(--text-primary)]"
          >
            {dailyDoa.arabic}
          </p>
        </div>
        <p className="mt-2.5 text-[13px] font-medium leading-relaxed text-[var(--text-primary)]">
          “{dailyDoa.translation}”
        </p>
        <div className="mt-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              onClick={() => onOpenDoaById(dailyDoa.id)}
              className="rounded-full bg-[var(--sage-soft)] px-3.5 py-1.5 text-[11px] font-semibold text-[var(--olive-primary)] active:opacity-80"
            >
              Baca Lengkap
            </button>
            <button
              onClick={() => onNavigate('doa')}
              className="rounded-full border border-[var(--border-card)] bg-[var(--bg-card)] px-3 py-1.5 text-[11px] font-semibold text-[var(--text-secondary)] active:opacity-80"
            >
              50 Doa ›
            </button>
          </div>
          <button
            onClick={() => setDailyDoa((prev) => pickRandomDoa(currentHour, prev.id))}
            aria-label="Acak doa lain"
            className="inline-flex items-center gap-1 rounded-full border border-[var(--border-card)] bg-[var(--bg-card)] px-2.5 py-1.5 text-[10px] font-semibold text-[var(--text-secondary)] active:scale-95"
          >
            <Shuffle className="h-3 w-3" />
            <span>Acak</span>
          </button>
        </div>
      </div>

      {/* Daily Ibadah Tracker Card */}
      <div className="rounded-[20px] border border-[var(--border-card)] bg-[var(--bg-card)] p-4 backdrop-blur-xs">
        <div className="flex items-center justify-between">
          <span className="text-[14px] font-bold text-[var(--text-primary)]">
            Target Ibadah Hari Ini
          </span>
          <span className="text-[13px] font-bold text-[var(--olive-deep)]">
            {progressPct}%
          </span>
        </div>
        <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[var(--sage-soft)]">
          <div
            className="h-full rounded-full bg-[#4A634B] transition-all duration-300 dark:bg-[#8FB08A]"
            style={{ width: `${progressPct}%` }}
          />
        </div>
        <div className="mt-2.5 flex items-center justify-between text-[12px]">
          <span className="text-[var(--text-secondary)]">
            ✓ {doneCount} / 5 Sholat wajib selesai
          </span>
          <button
            onClick={onToggleDzikir}
            className="font-semibold text-[var(--gold-deep)] active:opacity-75"
          >
            {dzikirDone ? 'Dzikir Pagi ✓' : '+ Tandai Dzikir'}
          </button>
        </div>
      </div>
    </div>
  );
};
