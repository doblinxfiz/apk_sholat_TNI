import React from 'react';
import { ChevronLeft, Play, Square } from 'lucide-react';
import { CalcMethodId } from '../lib/prayer';
import { MUADZIN_OPTIONS, MuadzinId, adzanController } from '../lib/adzanAudio';

interface SettingsScreenProps {
  muadzinId: MuadzinId;
  onSelectMuadzin: (id: MuadzinId) => void;
  calcMethod: CalcMethodId;
  onChangeCalcMethod: (m: CalcMethodId) => void;
  remindBefore10m: boolean;
  onToggleRemind10m: () => void;
  fullAdzanMode: boolean;
  onToggleFullAdzan: () => void;
  offsetMinutes: number;
  onChangeOffset: (delta: number) => void;
  isDark: boolean;
  onToggleDark: () => void;
  isPlayingAdzan: boolean;
  onPreviewFullAdzan: () => void;
  onStopAdzan: () => void;
  onBack: () => void;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({
  muadzinId,
  onSelectMuadzin,
  calcMethod,
  onChangeCalcMethod,
  remindBefore10m,
  onToggleRemind10m,
  fullAdzanMode,
  onToggleFullAdzan,
  offsetMinutes,
  onChangeOffset,
  isDark,
  onToggleDark,
  isPlayingAdzan,
  onPreviewFullAdzan,
  onStopAdzan,
  onBack,
}) => {
  const activeMuadzin =
    MUADZIN_OPTIONS.find((m) => m.id === muadzinId) || MUADZIN_OPTIONS[0];

  const cycleMethod = () => {
    const order: CalcMethodId[] = ['kemenag', 'singapore', 'mwl', 'umm_al_qura'];
    const idx = order.indexOf(calcMethod);
    onChangeCalcMethod(order[(idx + 1) % order.length]);
  };

  const methodLabels: Record<CalcMethodId, string> = {
    kemenag: 'Kemenag RI',
    singapore: 'MUIS Singapura',
    mwl: 'Muslim World League',
    umm_al_qura: 'Umm al-Qura',
  };

  return (
    <div className="flex flex-col gap-3.5 px-5 pb-10 pt-2">
      {/* Header */}
      <div className="flex items-center gap-3">
        <button
          onClick={onBack}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--olive-deep)] active:scale-95"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <div>
          <h1 className="text-[20px] font-bold text-[var(--text-primary)]">
            Pengaturan Adzan
          </h1>
          <p className="text-[12px] text-[var(--text-secondary)]">
            Muadzin Full, Hisab &amp; Pengingat
          </p>
        </div>
      </div>

      {/* Active Muadzin Loreng Card */}
      <div className="camo-banner flex items-center justify-between gap-2 rounded-[20px] border border-[#6D8269]/40 p-4 shadow-md">
        <div>
          <div className="camo-sub text-[10px] font-bold tracking-[0.08em] text-[#FFE099]">
            SUARA ADZAN AKTIF
          </div>
          <div className="camo-title mt-0.5 text-[18px] font-extrabold text-white">
            {activeMuadzin.shortName}
          </div>
          <div className="camo-sub text-[12px] text-[#F0F5F0]">
            {activeMuadzin.reciter} • Full {activeMuadzin.durationLabel} (Utuh)
          </div>
        </div>
        <button
          onClick={isPlayingAdzan ? onStopAdzan : onPreviewFullAdzan}
          className={`flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-[12px] font-extrabold shadow-sm active:scale-95 ${
            isPlayingAdzan
              ? 'bg-[#B53334] text-white'
              : 'bg-[#F2C97D] text-[#111612]'
          }`}
        >
          {isPlayingAdzan ? (
            <>
              <Square className="h-3.5 w-3.5 fill-current" />
              <span>Hentikan</span>
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>Putar Full</span>
            </>
          )}
        </button>
      </div>

      {/* Muadzin Selector */}
      <div className="text-[11px] font-bold tracking-[0.08em] text-[var(--text-secondary)]">
        PILIH SUARA MUADZIN (AUDIO FULL)
      </div>
      <div className="flex flex-col gap-2">
        {MUADZIN_OPTIONS.map((opt) => {
          const selected = opt.id === muadzinId;
          return (
            <button
              key={opt.id}
              onClick={() => onSelectMuadzin(opt.id)}
              className={`flex items-center justify-between rounded-[14px] border px-3.5 py-3 text-left backdrop-blur-xs transition-colors ${
                selected
                  ? 'border-[#3D523E] bg-[var(--sage-active)] dark:border-[#F2C97D]'
                  : 'border-[var(--border-card)] bg-[var(--bg-card)]'
              }`}
            >
              <div>
                <div className="text-[14px] font-bold text-[var(--text-primary)]">
                  {opt.name}
                </div>
                <div className="text-[11px] text-[var(--text-secondary)]">
                  {opt.subtitle}
                </div>
              </div>
              <span
                className={`h-4.5 w-4.5 shrink-0 rounded-full border-2 ${
                  selected
                    ? 'border-[#B8C4AE] bg-[#3D523E] dark:border-[#263327] dark:bg-[#F2C97D]'
                    : 'border-[var(--border-card)] bg-transparent'
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Calculation Method & Toggles */}
      <div className="text-[11px] font-bold tracking-[0.08em] text-[var(--text-secondary)]">
        METODE HISAB &amp; PENGINGAT
      </div>
      <div className="flex flex-col divide-y divide-[var(--border-card)] rounded-[18px] border border-[var(--border-card)] bg-[var(--bg-card)] px-4 backdrop-blur-xs">
        <button
          onClick={cycleMethod}
          className="flex items-center justify-between py-3.5 text-left"
        >
          <span className="text-[13px] font-semibold text-[var(--text-primary)]">
            Metode Perhitungan
          </span>
          <span className="text-[13px] font-bold text-[var(--olive-deep)]">
            {methodLabels[calcMethod]} ›
          </span>
        </button>

        <div className="flex items-center justify-between py-3.5">
          <span className="text-[13px] font-semibold text-[var(--text-primary)]">
            Pengingat 10 mnt sebelum adzan
          </span>
          <button
            onClick={onToggleRemind10m}
            aria-label="Toggle Pengingat 10 menit"
            className={`flex h-6 w-11 items-center rounded-full p-0.5 transition-colors ${
              remindBefore10m
                ? 'justify-end bg-[#3D523E] dark:bg-[#8FB08A]'
                : 'justify-start bg-black/20 dark:bg-white/20'
            }`}
          >
            <span className="h-5 w-5 rounded-full bg-white shadow-xs dark:bg-[#111612]" />
          </button>
        </div>

        <div className="flex items-center justify-between py-3.5">
          <div>
            <div className="text-[13px] font-semibold text-[var(--text-primary)]">
              Putar Adzan Full (tanpa terpotong)
            </div>
            <div className="text-[11px] text-[var(--text-secondary)]">
              Putar utuh sampai selesai, bisa dihentikan kapan saja
            </div>
          </div>
          <button
            onClick={onToggleFullAdzan}
            aria-label="Toggle Adzan Full"
            className={`flex h-6 w-11 shrink-0 items-center rounded-full p-0.5 transition-colors ${
              fullAdzanMode
                ? 'justify-end bg-[#3D523E] dark:bg-[#8FB08A]'
                : 'justify-start bg-black/20 dark:bg-white/20'
            }`}
          >
            <span className="h-5 w-5 rounded-full bg-white shadow-xs dark:bg-[#111612]" />
          </button>
        </div>

        <div className="flex items-center justify-between py-3.5">
          <span className="text-[13px] font-semibold text-[var(--text-primary)]">
            Koreksi Manual Waktu Sholat
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => onChangeOffset(-1)}
              className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--sage-soft)] font-bold text-[var(--olive-primary)]"
            >
              -
            </button>
            <span className="min-w-[54px] text-center text-[13px] font-bold text-[var(--text-primary)]">
              {offsetMinutes >= 0 ? `+${offsetMinutes}` : offsetMinutes} mnt
            </span>
            <button
              onClick={() => onChangeOffset(1)}
              className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--sage-soft)] font-bold text-[var(--olive-primary)]"
            >
              +
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between py-3.5">
          <span className="text-[13px] font-semibold text-[var(--text-primary)]">
            Mode Gelap (Tactical Night Ops)
          </span>
          <button
            onClick={onToggleDark}
            aria-label="Toggle Dark Mode"
            className={`flex h-6 w-11 items-center rounded-full p-0.5 transition-colors ${
              isDark
                ? 'justify-end bg-[#F2C97D]'
                : 'justify-start bg-black/20'
            }`}
          >
            <span className="h-5 w-5 rounded-full bg-white shadow-xs dark:bg-[#111612]" />
          </button>
        </div>
      </div>

      <button
        onClick={() => {
          adzanController.requestNotificationPermissions();
          adzanController.openBatteryOptimizationSettings();
        }}
        className="w-full rounded-[14px] border border-[#D9A74A]/65 bg-[var(--sage-soft)] py-3 text-[13px] font-bold text-[var(--olive-deep)] active:scale-[0.99]"
      >
        ⚡ Aktifkan Izin Popup &amp; Bebas Hemat Baterai Android
      </button>

      <button
        onClick={onBack}
        className="mt-1 w-full rounded-[14px] bg-[#3D523E] py-3.5 text-[14px] font-bold text-white shadow-sm active:scale-[0.99] dark:bg-[#F2C97D] dark:text-[#111612]"
      >
        Simpan Pengaturan Adzan
      </button>
    </div>
  );
};
