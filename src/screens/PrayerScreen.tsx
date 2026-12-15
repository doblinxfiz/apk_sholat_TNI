import React, { useState } from 'react';
import {
  Bell,
  BellOff,
  Check,
  ChevronLeft,
  ChevronRight,
  Play,
  Settings2,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  CityLocation,
  DailySchedule,
  PrayerItem,
  PrayerKey,
  formatGregorianID,
  formatHijriID,
} from '../lib/prayer';
import {
  MUADZIN_OPTIONS,
  MuadzinId,
  PrayerNotifMode,
  PrayerNotifSetting,
} from '../lib/adzanAudio';

interface PrayerScreenProps {
  city: CityLocation;
  selectedDate: Date;
  onShiftDate: (deltaDays: number) => void;
  schedule: DailySchedule;
  muadzinId: MuadzinId;
  prayerSettings: Record<PrayerKey, PrayerNotifSetting>;
  onUpdatePrayerSetting: (key: PrayerKey, patch: Partial<PrayerNotifSetting>) => void;
  completedPrayers: Record<string, boolean>;
  onToggleCompleted: (key: PrayerKey) => void;
  onOpenSettings: () => void;
  onPlayFullAdzan: (prayerName: string, prayerTime: string, customMuadzin?: MuadzinId) => void;
}

export const PrayerScreen: React.FC<PrayerScreenProps> = ({
  city,
  selectedDate,
  onShiftDate,
  schedule,
  muadzinId,
  prayerSettings,
  onUpdatePrayerSetting,
  completedPrayers,
  onToggleCompleted,
  onOpenSettings,
  onPlayFullAdzan,
}) => {
  const [editingPrayer, setEditingPrayer] = useState<PrayerItem | null>(null);

  const defaultMuadzin =
    MUADZIN_OPTIONS.find((m) => m.id === muadzinId) || MUADZIN_OPTIONS[0];

  const activeEditSetting = editingPrayer
    ? prayerSettings[editingPrayer.key]
    : null;

  return (
    <div className="flex flex-col gap-3 px-4 pb-28 pt-2 sm:px-5">
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <h1 className="text-[21px] font-bold text-[var(--text-primary)] sm:text-[22px]">
            Jadwal Sholat
          </h1>
          <p className="truncate text-[12px] text-[var(--text-secondary)]">
            {city.name} • Ketuk ikon lonceng untuk atur per waktu
          </p>
        </div>
        <button
          onClick={onOpenSettings}
          className="flex shrink-0 items-center gap-1.5 rounded-full bg-[var(--sage-soft)] px-3 py-1.5 text-[11px] font-semibold text-[var(--olive-primary)] active:scale-95"
        >
          <Settings2 className="h-3.5 w-3.5" />
          <span>{defaultMuadzin.shortName}</span>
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
            onPlayFullAdzan(
              schedule.nextPrayer.label,
              schedule.nextPrayer.timeStr,
              prayerSettings[schedule.nextPrayer.key]?.muadzinId
            )
          }
          className="flex items-center gap-1.5 rounded-[12px] bg-[#F2C97D] px-3.5 py-2 text-[15px] font-extrabold text-[#111612] shadow-sm active:scale-95"
        >
          <Volume2 className="h-4 w-4" />
          <span>{schedule.nextPrayer.timeStr}</span>
        </button>
      </div>

      {/* 7 Daily Prayer Rows with Per-Prayer Notification Settings */}
      <div className="flex flex-col gap-2">
        {schedule.items.map((item) => {
          const isNext = item.key === schedule.nextPrayer.key;
          const isDone = !!completedPrayers[item.key];
          const setting = prayerSettings[item.key];
          const mode: PrayerNotifMode = setting?.mode ?? (item.isWajib ? 'adzan_full' : 'off');
          const rowMuadzin =
            MUADZIN_OPTIONS.find((m) => m.id === setting?.muadzinId) || defaultMuadzin;

          return (
            <div
              key={item.key}
              className={`flex items-center justify-between gap-2 rounded-[16px] border px-3.5 py-3 backdrop-blur-xs transition-all ${
                isNext
                  ? 'border-[#3D523E] bg-[var(--sage-active)] shadow-xs dark:border-[#F2C97D]'
                  : 'border-[var(--border-card)] bg-[var(--bg-card)]'
              }`}
            >
              {/* Left: Checkbox (wajib) + Name */}
              <button
                onClick={() => item.isWajib && onToggleCompleted(item.key)}
                className="flex min-w-0 items-center gap-2.5 text-left"
              >
                {item.isWajib ? (
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      isDone
                        ? 'border-[#3D523E] bg-[#3D523E] text-white dark:border-[#8FB08A] dark:bg-[#8FB08A] dark:text-[#111612]'
                        : isNext
                          ? 'border-[#D9A74A] bg-[#D9A74A]/20'
                          : 'border-[var(--border-card)] bg-transparent'
                    }`}
                  >
                    {isDone && <Check className="h-3 w-3 stroke-[3]" />}
                  </span>
                ) : (
                  <span
                    className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                      item.key === 'terbit' ? 'bg-[#E0A94B]' : 'bg-[#95A394]'
                    }`}
                  />
                )}
                <div className="min-w-0">
                  <div
                    className={`text-[15px] leading-tight ${
                      isNext
                        ? 'font-bold text-[var(--olive-deep)]'
                        : item.isWajib
                          ? 'font-semibold text-[var(--text-primary)]'
                          : 'font-semibold text-[var(--text-secondary)]'
                    }`}
                  >
                    {item.label}
                  </div>
                  {mode === 'adzan_full' && (
                    <div className="truncate text-[10px] text-[var(--text-secondary)]">
                      {rowMuadzin.shortName}
                      {setting?.remindBeforeMin ? ` • -${setting.remindBeforeMin} mnt` : ''}
                    </div>
                  )}
                  {mode === 'notif_only' && (
                    <div className="text-[10px] text-[var(--gold-deep)]">
                      Notifikasi ringkas
                      {setting?.remindBeforeMin ? ` • -${setting.remindBeforeMin} mnt` : ''}
                    </div>
                  )}
                  {mode === 'off' && (
                    <div className="text-[10px] text-[var(--text-muted)]">
                      Dinonaktifkan
                    </div>
                  )}
                </div>
              </button>

              {/* Right: Time + Per-Prayer Setting Button */}
              <div className="flex shrink-0 items-center gap-2">
                <span
                  className={`text-[15px] tabular-nums ${
                    isNext
                      ? 'font-extrabold text-[var(--olive-deep)]'
                      : item.isWajib
                        ? 'font-semibold text-[var(--text-primary)]'
                        : 'font-semibold text-[var(--text-secondary)]'
                  }`}
                >
                  {item.timeStr}
                </span>

                <button
                  onClick={() => setEditingPrayer(item)}
                  aria-label={`Atur notifikasi ${item.label}`}
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[10px] font-bold transition-transform active:scale-95 ${
                    mode === 'adzan_full'
                      ? isNext
                        ? 'bg-[#3D523E] text-white dark:bg-[#F2C97D] dark:text-[#111612]'
                        : 'bg-[var(--sage-soft)] text-[var(--olive-primary)]'
                      : mode === 'notif_only'
                        ? 'bg-[#FBF3E1] text-[#8E6E2E] dark:bg-[#2C2618] dark:text-[#F2C97D]'
                        : 'bg-black/6 text-[var(--text-muted)] dark:bg-white/10'
                  }`}
                >
                  {mode === 'adzan_full' && (
                    <>
                      <Volume2 className="h-3 w-3" />
                      <span>Adzan</span>
                    </>
                  )}
                  {mode === 'notif_only' && (
                    <>
                      <Bell className="h-3 w-3" />
                      <span>Notif</span>
                    </>
                  )}
                  {mode === 'off' && (
                    <>
                      <VolumeX className="h-3 w-3" />
                      <span>Mati</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Per-Prayer Notification & Adzan Setting Bottom Sheet */}
      {editingPrayer && activeEditSetting && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 p-3 backdrop-blur-xs">
          <div className="max-h-[85vh] w-full max-w-[440px] overflow-y-auto rounded-[24px] border border-[var(--border-card)] bg-[var(--bg-nav)] p-5 shadow-2xl">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--gold-deep)]">
                  PENGATURAN PER WAKTU
                </span>
                <h2 className="text-[18px] font-bold text-[var(--text-primary)]">
                  {editingPrayer.label} • {editingPrayer.timeStr}
                </h2>
              </div>
              <button
                onClick={() => setEditingPrayer(null)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-card)] text-[var(--text-muted)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* 1. Notification Mode Selector */}
            <div className="mt-4 text-[11px] font-bold tracking-wider text-[var(--text-secondary)]">
              PILIH MODE NOTIFIKASI
            </div>
            <div className="mt-2 flex flex-col gap-2">
              {[
                {
                  mode: 'adzan_full' as PrayerNotifMode,
                  title: 'Suara Adzan Full',
                  desc: 'Putar adzan penuh sampai selesai (0 detik jeda, bisa dihentikan)',
                  icon: Volume2,
                },
                {
                  mode: 'notif_only' as PrayerNotifMode,
                  title: 'Notifikasi Saja (Senyap)',
                  desc: 'Tampilkan pengingat notifikasi tanpa suara adzan panjang',
                  icon: Bell,
                },
                {
                  mode: 'off' as PrayerNotifMode,
                  title: 'Nonaktifkan',
                  desc: 'Matikan alarm & notifikasi khusus untuk waktu ini',
                  icon: BellOff,
                },
              ].map((opt) => {
                const Icon = opt.icon;
                const selected = activeEditSetting.mode === opt.mode;
                return (
                  <button
                    key={opt.mode}
                    onClick={() =>
                      onUpdatePrayerSetting(editingPrayer.key, { mode: opt.mode })
                    }
                    className={`flex items-center justify-between gap-3 rounded-[14px] border px-3.5 py-3 text-left transition-colors ${
                      selected
                        ? 'border-[#3D523E] bg-[var(--sage-active)] dark:border-[#F2C97D]'
                        : 'border-[var(--border-card)] bg-[var(--bg-card)]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] ${
                          selected
                            ? 'bg-[#3D523E] text-white dark:bg-[#F2C97D] dark:text-[#111612]'
                            : 'bg-[var(--sage-soft)] text-[var(--olive-primary)]'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="text-[13px] font-bold text-[var(--text-primary)]">
                          {opt.title}
                        </div>
                        <div className="text-[11px] text-[var(--text-secondary)]">
                          {opt.desc}
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* 2. Per-Prayer Muadzin Sound (only when Adzan Full is selected) */}
            {activeEditSetting.mode === 'adzan_full' && (
              <>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-[11px] font-bold tracking-wider text-[var(--text-secondary)]">
                    PILIHAN SUARA ADZAN ({editingPrayer.label.toUpperCase()})
                  </span>
                  <button
                    onClick={() => {
                      const p = editingPrayer;
                      const m = activeEditSetting.muadzinId;
                      setEditingPrayer(null);
                      onPlayFullAdzan(p.label, p.timeStr, m);
                    }}
                    className="inline-flex items-center gap-1 rounded-full bg-[#F2C97D] px-2.5 py-1 text-[10px] font-extrabold text-[#111612]"
                  >
                    <Play className="h-3 w-3 fill-current" />
                    <span>Tes Putar</span>
                  </button>
                </div>
                <div className="mt-2 flex flex-col gap-1.5">
                  {MUADZIN_OPTIONS.map((m) => {
                    const active = activeEditSetting.muadzinId === m.id;
                    return (
                      <button
                        key={m.id}
                        onClick={() =>
                          onUpdatePrayerSetting(editingPrayer.key, { muadzinId: m.id })
                        }
                        className={`flex items-center justify-between rounded-[12px] border px-3 py-2.5 text-left ${
                          active
                            ? 'border-[#3D523E] bg-[var(--sage-active)] dark:border-[#F2C97D]'
                            : 'border-[var(--border-card)] bg-[var(--bg-card)]'
                        }`}
                      >
                        <div>
                          <div className="text-[13px] font-bold text-[var(--text-primary)]">
                            {m.name}
                          </div>
                          <div className="text-[10px] text-[var(--text-secondary)]">
                            {m.subtitle}
                          </div>
                        </div>
                        <span
                          className={`h-4 w-4 shrink-0 rounded-full border-2 ${
                            active
                              ? 'border-[#B8C4AE] bg-[#3D523E] dark:border-[#263327] dark:bg-[#F2C97D]'
                              : 'border-[var(--border-card)]'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </>
            )}

            {/* 3. Pre-Adzan Reminder */}
            {activeEditSetting.mode !== 'off' && (
              <>
                <div className="mt-4 text-[11px] font-bold tracking-wider text-[var(--text-secondary)]">
                  PENGINGAT SEBELUM WAKTU SHOLAT
                </div>
                <div className="mt-2 grid grid-cols-4 gap-1.5">
                  {([0, 5, 10, 15] as const).map((min) => {
                    const selected = activeEditSetting.remindBeforeMin === min;
                    return (
                      <button
                        key={min}
                        onClick={() =>
                          onUpdatePrayerSetting(editingPrayer.key, {
                            remindBeforeMin: min,
                          })
                        }
                        className={`rounded-[10px] border py-2 text-[12px] font-bold ${
                          selected
                            ? 'border-[#3D523E] bg-[#3D523E] text-white dark:border-[#F2C97D] dark:bg-[#F2C97D] dark:text-[#111612]'
                            : 'border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--text-secondary)]'
                        }`}
                      >
                        {min === 0 ? 'Mati' : `-${min} mnt`}
                      </button>
                    );
                  })}
                </div>
              </>
            )}

            <button
              onClick={() => setEditingPrayer(null)}
              className="mt-5 w-full rounded-[14px] bg-[#3D523E] py-3 text-[14px] font-bold text-white dark:bg-[#F2C97D] dark:text-[#111612]"
            >
              Simpan Pengaturan {editingPrayer.label}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
