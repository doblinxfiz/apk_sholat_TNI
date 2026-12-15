import React from 'react';
import { ChevronLeft, ChevronRight, Volume2, Settings2 } from 'lucide-react';
import {
  CityLocation,
  DailySchedule,
  PrayerKey,
  formatGregorianID,
  formatHijriID,
} from '../lib/prayer';
import { MUADZIN_OPTIONS, MuadzinId } from '../lib/adzanAudio';

interface PrayerScreenProps {
  city: CityLocation;
  selectedDate: Date;
  onShiftDate: (deltaDays: number) => void;
  schedule: DailySchedule;
  muadzinId: MuadzinId;
  adzanEnabled: Record<PrayerKey, boolean>;
  onToggleAdzan: (key: PrayerKey) => void;
  completedPrayers: Record<string, boolean>;
  onToggleCompleted: (key: PrayerKey) => void;
  onOpenSettings: () => void;
  onPlayFullAdzan: (prayerName: string, prayerTime: string) => void;
}

export const PrayerScreen: React.FC<PrayerScreenProps> = ({
  city,
  selectedDate,
  onShiftDate,
  schedule,
  muadzinId,
  adzanEnabled,
  onToggleAdzan,
  completedPrayers,
  onToggleCompleted,
  onOpenSettings,
  onPlayFullAdzan,
}) => {
  const muadzin =
    MUADZIN_OPTIONS.find((m) => m.id === muadzinId) || MUADZIN_OPTIONS[0];

  return (
    <div className="flex flex-col gap-3 px-5 pb-28 pt-2">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[22px] font-bold text-[var(--text-primary)]">
            Jadwal Sholat
          </h1>
          <p className="text-[12px] text-[var(--text-secondary)]">
            {city.name} • Kemenag RI
          </p>
        </div>
        <button
          onClick={onOpenSettings}
          className="flex items-center gap-1.5 rounded-full bg-[var(--sage-soft)] px-3 py-1.5 text-[11px] font-semibold text-[var(--olive-primary)] active:scale-95"
        >
          <Settings2 className="h-3.5 w-3.5" />
          <span>{muadzin.shortName}</span>
        </button>
      </div>

      {/* Date Switcher */}
      <div className="flex items-center justify-between rounded-[16px] border border-[var(--border-card)] bg-[var(--bg-card)] px-3 py-2.5 backdrop-blur-xs">
        <button
          onClick={() => onShiftDate(-1)}
          className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--olive-deep)] active:bg-[var(--sage-soft)]"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <div className="text-center">
          <div className="text-[14px] font-bold text-[var(--text-primary)]">
            {formatGregorianID(selectedDate)}
          </div>
          <div className="text-[11px] font-semibold text-[var(--gold-deep)]">
            {formatHijriID(selectedDate)}
          </div>
        </div>
        <button
          onClick={() => onShiftDate(1)}
          className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--olive-deep)] active:bg-[var(--sage-soft)]"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Loreng Countdown Banner */}
      <div className="camo-banner flex items-center justify-between rounded-[20px] border border-[#6D8269]/40 px-4 py-4 shadow-md">
        <div>
          <div className="camo-sub text-[11px] font-bold tracking-wider text-[#FFE099]">
            MENUJU {schedule.nextPrayer.label.toUpperCase()}
          </div>
          <div className="camo-title mt-0.5 text-[20px] font-extrabold text-white">
            {schedule.countdownText} lagi
          </div>
        </div>
        <button
          onClick={() =>
            onPlayFullAdzan(schedule.nextPrayer.label, schedule.nextPrayer.timeStr)
          }
          className="flex items-center gap-1.5 rounded-[12px] bg-[#F2C97D] px-3.5 py-2 text-[15px] font-extrabold text-[#111612] shadow-sm active:scale-95"
        >
          <Volume2 className="h-4 w-4" />
          <span>{schedule.nextPrayer.timeStr}</span>
        </button>
      </div>

      {/* 7 Daily Prayer Rows */}
      <div className="flex flex-col gap-2">
        {schedule.items.map((item) => {
          const isNext = item.key === schedule.nextPrayer.key;
          const isDone = !!completedPrayers[item.key];
          const isAdzanOn = !!adzanEnabled[item.key];

          return (
            <div
              key={item.key}
              className={`flex items-center justify-between rounded-[16px] border px-4 py-3 backdrop-blur-xs transition-all ${
                isNext
                  ? 'border-[#3D523E] bg-[var(--sage-active)] shadow-xs dark:border-[#F2C97D]'
                  : 'border-[var(--border-card)] bg-[var(--bg-card)]'
              }`}
            >
              <button
                onClick={() => item.isWajib && onToggleCompleted(item.key)}
                className="flex items-center gap-3 text-left"
              >
                <span
                  className={`h-2.5 w-2.5 rounded-full ${
                    isNext
                      ? 'bg-[#D9A74A]'
                      : item.key === 'terbit'
                        ? 'bg-[#E0A94B]'
                        : item.key === 'imsak'
                          ? 'bg-[#95A394]'
                          : isDone
                            ? 'bg-[#4A634B] dark:bg-[#8FB08A]'
                            : 'bg-[#3D523E] dark:bg-[#8FB08A]'
                  }`}
                />
                <span
                  className={`text-[15px] ${
                    isNext
                      ? 'font-bold text-[var(--olive-deep)]'
                      : item.isWajib
                        ? 'font-semibold text-[var(--text-primary)]'
                        : 'font-semibold text-[var(--text-secondary)]'
                  }`}
                >
                  {item.label}
                </span>
              </button>

              <div className="flex items-center gap-2.5">
                <span
                  className={`text-[15px] ${
                    isNext
                      ? 'font-extrabold text-[var(--olive-deep)]'
                      : item.isWajib
                        ? 'font-semibold text-[var(--text-primary)]'
                        : 'font-semibold text-[var(--text-secondary)]'
                  }`}
                >
                  {item.timeStr}
                </span>

                {item.isWajib ? (
                  <button
                    onClick={() => onToggleAdzan(item.key)}
                    className={`rounded-full px-2.5 py-1 text-[10px] font-bold transition-colors active:scale-95 ${
                      isDone
                        ? 'bg-[var(--sage-soft)] text-[var(--olive-primary)]'
                        : isNext && isAdzanOn
                          ? 'bg-[#3D523E] text-white dark:bg-[#F2C97D] dark:text-[#111612]'
                          : isAdzanOn
                            ? 'bg-[var(--sage-soft)] text-[var(--olive-primary)]'
                            : 'bg-black/5 text-[var(--text-muted)] dark:bg-white/10'
                    }`}
                  >
                    {isDone ? 'Selesai ✓' : isAdzanOn ? 'Adzan Full' : 'Senyap'}
                  </button>
                ) : (
                  <span className="rounded-full bg-[#FBF3E1] px-2.5 py-1 text-[10px] font-semibold text-[#8E6E2E] dark:bg-[#2C2618] dark:text-[#F2C97D]">
                    {item.key === 'imsak' ? 'Imsak' : 'Syuruq'}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
