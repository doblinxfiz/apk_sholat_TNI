import React from 'react';
import { Square, Minimize2, Timer } from 'lucide-react';
import { AdzanPlaybackState, formatMMSS } from '../lib/adzanAudio';
import { CityLocation, formatHijriID } from '../lib/prayer';
import { getTimezoneLabel } from '../lib/location';

interface FullAdzanScreenProps {
  playback: AdzanPlaybackState;
  city: CityLocation;
  onStop: () => void;
  onSnooze5Min: () => void;
  onMinimize: () => void;
  onOpenDoaAdzan: () => void;
}

const WAVE_HEIGHTS = [16, 28, 44, 34, 52, 38, 24, 42, 20];

export const FullAdzanScreen: React.FC<FullAdzanScreenProps> = ({
  playback,
  city,
  onStop,
  onSnooze5Min,
  onMinimize,
  onOpenDoaAdzan,
}) => {
  const pct = Math.min(
    100,
    Math.round((playback.currentSec / Math.max(1, playback.durationSec)) * 100)
  );

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[var(--bg-canvas)] px-5 pb-safe pt-safe">
      {/* Transparent Prasetia 32 Watermark */}
      <img
        src="./assets/logo-prasetia32-transparent.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none fixed left-1/2 top-1/2 z-0 w-[285px] -translate-x-1/2 -translate-y-1/2 opacity-[0.14] select-none dark:opacity-[0.12]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[420px] flex-1 flex-col justify-between gap-4 py-4">
        {/* Loreng Top Hero Banner */}
        <div className="camo-banner flex flex-col items-center gap-2 rounded-[24px] border border-[#6D8269]/45 px-5 py-6 text-center shadow-lg">
          <span className="rounded-full border border-[#F2C97D]/45 bg-[#0B130D]/80 px-3 py-1 text-[10px] font-bold tracking-[0.08em] text-[#FFE099]">
            ● ADZAN BERKUMANDANG (FULL)
          </span>
          <h1 className="camo-title text-[34px] font-extrabold leading-tight text-white">
            Waktu {playback.prayerName}
          </h1>
          <div className="camo-title text-[26px] font-extrabold text-[#F2C97D] sm:text-[28px]">
            {playback.prayerTime} {getTimezoneLabel()}
          </div>
          <p className="camo-sub text-[12px] text-[#F0F5F0]">
            {city.name} • {formatHijriID(new Date())}
          </p>
        </div>

        {/* Full Audio Progress Card */}
        <div className="rounded-[22px] border border-[var(--border-card)] bg-[var(--bg-card)] p-5 backdrop-blur-xs">
          <div className="flex h-14 items-center justify-center gap-1.5">
            {WAVE_HEIGHTS.map((h, i) => (
              <span
                key={i}
                className={`animate-wave w-[5px] rounded-full ${
                  i === 2 || i === 4
                    ? 'bg-[#C89B3C] dark:bg-[#F2C97D]'
                    : i % 2 === 0
                      ? 'bg-[#84A17E] dark:bg-[#6E8A6A]'
                      : 'bg-[#3D523E] dark:bg-[#8FB08A]'
                }`}
                style={{
                  height: `${h}px`,
                  animationDelay: `${i * 0.12}s`,
                }}
              />
            ))}
          </div>

          <div className="mt-3 text-center">
            <div className="text-[16px] font-bold text-[var(--text-primary)]">
              {playback.muadzin.shortName} (Full Audio)
            </div>
            <div className="mt-0.5 text-[12px] text-[var(--text-secondary)]">
              {playback.muadzin.reciter} • Diputar utuh hingga selesai
            </div>
          </div>

          <div className="mt-5">
            <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--sage-soft)]">
              <div
                className="h-full rounded-full bg-[#3D523E] transition-all duration-300 dark:bg-[#F2C97D]"
                style={{ width: `${pct}%` }}
              />
            </div>
            <div className="mt-2 flex items-center justify-between text-[12px]">
              <span className="font-bold text-[var(--olive-deep)]">
                {formatMMSS(playback.currentSec)}
              </span>
              <span className="text-[11px] font-semibold text-[var(--gold-deep)] dark:text-[#8FB08A]">
                Audio Utuh • Tanpa Terpotong
              </span>
              <span className="font-semibold text-[var(--text-secondary)]">
                {formatMMSS(playback.durationSec)}
              </span>
            </div>
          </div>
        </div>

        {/* Doa Setelah Adzan Shortcut */}
        <button
          onClick={onOpenDoaAdzan}
          className="rounded-[16px] border border-[var(--border-card)] bg-[var(--bg-card)] p-4 text-left backdrop-blur-xs active:scale-[0.99]"
        >
          <div className="text-[11px] font-bold tracking-[0.07em] text-[var(--olive-primary)] dark:text-[#F2C97D]">
            SUNNAH SETELAH ADZAN
          </div>
          <p className="mt-1 text-[13px] font-semibold leading-snug text-[var(--text-primary)]">
            “Allahumma rabba hadzihid-da&apos;watit-tammah...” — Buka Doa Setelah Adzan ›
          </p>
        </button>

        {/* Controls: Prominent STOP + SNOOZE 5 MIN buttons + Background Play */}
        <div className="flex flex-col gap-2.5">
          <div className="grid grid-cols-2 gap-2.5">
            <button
              onClick={onStop}
              className="flex h-[54px] w-full items-center justify-center gap-2 rounded-[16px] bg-[#9E2A2B] text-[14px] font-extrabold text-white shadow-[0_8px_18px_rgba(158,42,43,0.35)] active:scale-[0.98] dark:bg-[#B53334]"
            >
              <Square className="h-4 w-4 fill-current" />
              <span>Hentikan</span>
            </button>
            <button
              onClick={onSnooze5Min}
              className="flex h-[54px] w-full items-center justify-center gap-2 rounded-[16px] border border-[#D9A74A] bg-[#F2C97D] text-[14px] font-extrabold text-[#111612] shadow-md active:scale-[0.98]"
            >
              <Timer className="h-4 w-4" />
              <span>Jeda 5 Menit</span>
            </button>
          </div>
          <button
            onClick={onMinimize}
            className="flex h-[44px] w-full items-center justify-center gap-2 rounded-[14px] bg-[var(--sage-soft)] text-[13px] font-semibold text-[var(--olive-primary)] active:scale-[0.98]"
          >
            <Minimize2 className="h-4 w-4" />
            <span>Kecilkan Layar (Tetap Putar Full di Latar)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
