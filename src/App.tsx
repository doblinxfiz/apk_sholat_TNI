import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Home, Clock, Compass, BookHeart, Volume2, Square, X, LocateFixed } from 'lucide-react';
import {
  CalcMethodId,
  CityLocation,
  INDONESIAN_CITIES,
  PrayerKey,
  computeDailySchedule,
} from './lib/prayer';
import { detectRealtimeGPSLocation } from './lib/location';
import {
  AdzanPlaybackState,
  MuadzinId,
  PrayerNotifSetting,
  adzanController,
  formatMMSS,
} from './lib/adzanAudio';
import { HomeScreen } from './screens/HomeScreen';
import { PrayerScreen } from './screens/PrayerScreen';
import { QiblaScreen } from './screens/QiblaScreen';
import { DoaScreen } from './screens/DoaScreen';
import { SettingsScreen } from './screens/SettingsScreen';
import { FullAdzanScreen } from './screens/FullAdzanScreen';

type ActiveTab = 'home' | 'prayer' | 'qibla' | 'doa' | 'settings';

export default function App() {
  const [tab, setTab] = useState<ActiveTab>('home');
  const [isDark, setIsDark] = useState<boolean>(() => {
    return localStorage.getItem('prasetia_theme') === 'dark';
  });
  const [city, setCity] = useState<CityLocation>(() => {
    const saved = localStorage.getItem('prasetia_city');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // fallback
      }
    }
    return INDONESIAN_CITIES[0];
  });
  const [cityModalOpen, setCityModalOpen] = useState(false);
  const [gpsDetecting, setGpsDetecting] = useState(false);
  const [gpsError, setGpsError] = useState<string | null>(null);

  const handleDetectGPS = useCallback(async () => {
    setGpsDetecting(true);
    setGpsError(null);
    try {
      const detected = await detectRealtimeGPSLocation();
      setCity(detected);
      setCityModalOpen(false);
    } catch {
      setGpsError('Aktifkan GPS & izinkan lokasi, atau pilih kota manual di bawah.');
    } finally {
      setGpsDetecting(false);
    }
  }, []);

  // Auto-request Android 13+ notification permission & detect real-time GPS on app startup
  useEffect(() => {
    adzanController.requestNotificationPermissions();
    detectRealtimeGPSLocation()
      .then((detected) => setCity(detected))
      .catch(() => {
        // Keep last saved or default city silently
      });
  }, []);

  const [selectedDate, setSelectedDate] = useState<Date>(() => new Date());
  const [now, setNow] = useState<Date>(() => new Date());

  const [muadzinId, setMuadzinId] = useState<MuadzinId>(() => {
    return (localStorage.getItem('prasetia_muadzin') as MuadzinId) || 'makkah';
  });
  const [calcMethod, setCalcMethod] = useState<CalcMethodId>('kemenag');
  const [offsetMinutes, setOffsetMinutes] = useState(0);
  const [remindBefore10m, setRemindBefore10m] = useState(true);
  const [fullAdzanMode, setFullAdzanMode] = useState(true);

  const [prayerSettings, setPrayerSettings] = useState<
    Record<PrayerKey, PrayerNotifSetting>
  >(() => {
    const saved = localStorage.getItem('prasetia_prayer_settings');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // fallback to defaults
      }
    }
    return {
      imsak: { mode: 'off', muadzinId: 'makkah', remindBeforeMin: 0 },
      subuh: { mode: 'adzan_full', muadzinId: 'subuh_makkah', remindBeforeMin: 10 },
      terbit: { mode: 'off', muadzinId: 'makkah', remindBeforeMin: 0 },
      dzuhur: { mode: 'adzan_full', muadzinId: 'makkah', remindBeforeMin: 10 },
      ashar: { mode: 'adzan_full', muadzinId: 'makkah', remindBeforeMin: 10 },
      maghrib: { mode: 'adzan_full', muadzinId: 'makkah', remindBeforeMin: 10 },
      isya: { mode: 'adzan_full', muadzinId: 'makkah', remindBeforeMin: 10 },
    };
  });

  useEffect(() => {
    localStorage.setItem(
      'prasetia_prayer_settings',
      JSON.stringify(prayerSettings)
    );
  }, [prayerSettings]);

  const handleUpdatePrayerSetting = (
    key: PrayerKey,
    patch: Partial<PrayerNotifSetting>
  ) => {
    setPrayerSettings((prev) => ({
      ...prev,
      [key]: { ...prev[key], ...patch },
    }));
  };

  const [completedPrayers, setCompletedPrayers] = useState<Record<string, boolean>>({});
  const [dzikirDone, setDzikirDone] = useState(false);
  const [savedDoaIds, setSavedDoaIds] = useState<string[]>(['doa-adzan']);
  const [initialDoaOpenId, setInitialDoaOpenId] = useState<string | null>(null);

  const [playback, setPlayback] = useState<AdzanPlaybackState>(() =>
    adzanController.getState()
  );
  const [showFullAdzanOverlay, setShowFullAdzanOverlay] = useState(false);
  const [snoozeNotice, setSnoozeNotice] = useState<string | null>(null);
  const lastTriggeredPrayerRef = useRef<string>('');

  // Apply Dark Mode class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    localStorage.setItem('prasetia_theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  useEffect(() => {
    localStorage.setItem('prasetia_city', JSON.stringify(city));
  }, [city]);

  useEffect(() => {
    localStorage.setItem('prasetia_muadzin', muadzinId);
  }, [muadzinId]);

  // Subscribe to Full Adzan audio controller
  useEffect(() => {
    return adzanController.subscribe((s) => {
      setPlayback(s);
      if (!s.isPlaying) {
        setShowFullAdzanOverlay(false);
      }
    });
  }, []);

  // Tick every second for live countdown & automatic exact-minute Adzan trigger
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const todaySchedule = useMemo(
    () =>
      computeDailySchedule(
        city.lat,
        city.lng,
        new Date(now.getFullYear(), now.getMonth(), now.getDate()),
        calcMethod,
        offsetMinutes,
        now
      ),
    [city, calcMethod, offsetMinutes, now]
  );

  const selectedSchedule = useMemo(
    () =>
      computeDailySchedule(
        city.lat,
        city.lng,
        selectedDate,
        calcMethod,
        offsetMinutes,
        now
      ),
    [city, selectedDate, calcMethod, offsetMinutes, now]
  );

  // Sync Native Android Exact AlarmClock for 3 FULL DAYS AHEAD (today + 2 days)
  // so adzan fires in real-time even when the app is closed or screen is locked!
  useEffect(() => {
    const baseDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const multiDayAlarms: Array<{
      key: string;
      prayerName: string;
      triggerAtMs: number;
      mode: PrayerNotifSetting['mode'];
      muadzinId: MuadzinId;
      prayerTime: string;
      remindBefore10m: boolean;
    }> = [];

    for (let dayOffset = 0; dayOffset < 3; dayOffset++) {
      const d = new Date(baseDate);
      d.setDate(d.getDate() + dayOffset);
      const daySched = computeDailySchedule(
        city.lat,
        city.lng,
        d,
        calcMethod,
        offsetMinutes,
        now
      );
      for (const i of daySched.items) {
        const cfg = prayerSettings[i.key];
        const mode = cfg?.mode ?? (i.isWajib ? 'adzan_full' : 'off');
        multiDayAlarms.push({
          key: `d${dayOffset}_${i.key}`,
          prayerName: i.label,
          triggerAtMs: i.time.getTime(),
          mode,
          muadzinId:
            cfg?.muadzinId ??
            (i.key === 'subuh' ? ('subuh_makkah' as MuadzinId) : muadzinId),
          prayerTime: i.timeStr,
          remindBefore10m: (cfg?.remindBeforeMin ?? 0) > 0 || remindBefore10m,
        });
      }
    }

    adzanController.syncNativeAlarms(multiDayAlarms);
  }, [
    now.getDate(),
    city,
    muadzinId,
    prayerSettings,
    remindBefore10m,
    calcMethod,
    offsetMinutes,
  ]);

  // Trigger Full Adzan when foreground clock hits exact prayer minute (respects per-prayer setting!)
  useEffect(() => {
    for (const item of todaySchedule.items) {
      const cfg = prayerSettings[item.key];
      if (!cfg || cfg.mode !== 'adzan_full') continue;
      const diff = Math.abs(now.getTime() - item.time.getTime());
      const triggerKey = `${now.toDateString()}-${item.key}`;
      if (diff < 1500 && lastTriggeredPrayerRef.current !== triggerKey) {
        lastTriggeredPrayerRef.current = triggerKey;
        adzanController.startFullAdzan(item.label, item.timeStr, cfg.muadzinId);
        setShowFullAdzanOverlay(true);
      }
    }
  }, [now, todaySchedule, prayerSettings]);

  const startFullAdzanUI = (
    prayerName: string,
    prayerTime: string,
    customMuadzin?: MuadzinId
  ) => {
    const chosen: MuadzinId =
      customMuadzin ||
      (prayerName.toLowerCase() === 'subuh' ? 'subuh_makkah' : muadzinId);
    adzanController.startFullAdzan(prayerName, prayerTime, chosen);
    setShowFullAdzanOverlay(true);
  };

  return (
    <div className="relative mx-auto flex min-h-[100dvh] w-full max-w-[480px] flex-col bg-[var(--bg-canvas)] pt-safe">
      {/* Transparent PRASETIA 32 Background Watermark across ALL screens */}
      <img
        src="./assets/logo-prasetia32-transparent.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none fixed left-1/2 top-1/2 z-0 w-[275px] -translate-x-1/2 -translate-y-1/2 opacity-[0.13] select-none dark:opacity-[0.11]"
      />

      {/* Snooze 5-Minute Active Notice */}
      {snoozeNotice && !playback.isPlaying && (
        <div className="sticky top-2 z-40 mx-4 mb-1 flex items-center justify-between rounded-[14px] border border-[#D9A74A]/60 bg-[#2A392B] px-3.5 py-2.5 text-white shadow-md">
          <span className="text-[12px] font-semibold text-[#FFE099]">
            ⏳ {snoozeNotice}
          </span>
          <button
            onClick={() => {
              adzanController.cancelSnooze();
              setSnoozeNotice(null);
            }}
            className="rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-bold text-white"
          >
            Tutup
          </button>
        </div>
      )}

      {/* Minimized Floating Full-Adzan Bar (when playing in background) */}
      {playback.isPlaying && !showFullAdzanOverlay && (
        <div className="sticky top-2 z-40 mx-4 mb-1 flex items-center justify-between rounded-[16px] border border-[#F2C97D]/60 bg-[#2A392B] px-3.5 py-2.5 text-white shadow-lg">
          <button
            onClick={() => setShowFullAdzanOverlay(true)}
            className="flex items-center gap-2.5 text-left"
          >
            <Volume2 className="h-4 w-4 animate-pulse text-[#F2C97D]" />
            <div>
              <div className="text-[12px] font-bold">
                Adzan {playback.prayerName} (Full)
              </div>
              <div className="text-[10px] text-[#DCE5DC]">
                {formatMMSS(playback.currentSec)} / {formatMMSS(playback.durationSec)} • Ketuk untuk buka
              </div>
            </div>
          </button>
          <button
            onClick={() => adzanController.stopAdzan()}
            className="flex items-center gap-1 rounded-full bg-[#B53334] px-3 py-1.5 text-[11px] font-bold text-white active:scale-95"
          >
            <Square className="h-3 w-3 fill-current" />
            <span>Hentikan</span>
          </button>
        </div>
      )}

      {/* Active Screen Content */}
      <main className="relative z-10 flex-1">
        {tab === 'home' && (
          <HomeScreen
            city={city}
            now={now}
            gpsDetecting={gpsDetecting}
            schedule={todaySchedule}
            isDark={isDark}
            onToggleDark={() => setIsDark((d) => !d)}
            onNavigate={(next) => setTab(next)}
            onOpenCityPicker={() => setCityModalOpen(true)}
            onDetectGPS={handleDetectGPS}
            onOpenDoaById={(id) => {
              setInitialDoaOpenId(id);
              setTab('doa');
            }}
            completedPrayers={completedPrayers}
            dzikirDone={dzikirDone}
            onToggleDzikir={() => setDzikirDone((v) => !v)}
          />
        )}

        {tab === 'prayer' && (
          <PrayerScreen
            city={city}
            selectedDate={selectedDate}
            onShiftDate={(delta) =>
              setSelectedDate((prev) => {
                const d = new Date(prev);
                d.setDate(d.getDate() + delta);
                return d;
              })
            }
            schedule={selectedSchedule}
            muadzinId={muadzinId}
            prayerSettings={prayerSettings}
            onUpdatePrayerSetting={handleUpdatePrayerSetting}
            completedPrayers={completedPrayers}
            onToggleCompleted={(key) =>
              setCompletedPrayers((prev) => ({ ...prev, [key]: !prev[key] }))
            }
            onOpenSettings={() => setTab('settings')}
            onPlayFullAdzan={(name, time, custom) =>
              startFullAdzanUI(name, time, custom)
            }
          />
        )}

        {tab === 'qibla' && <QiblaScreen city={city} isDark={isDark} />}

        {tab === 'doa' && (
          <DoaScreen
            savedIds={savedDoaIds}
            onToggleSave={(id) =>
              setSavedDoaIds((prev) =>
                prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
              )
            }
            initialOpenId={initialDoaOpenId}
            onClearInitialOpen={() => setInitialDoaOpenId(null)}
          />
        )}

        {tab === 'settings' && (
          <SettingsScreen
            muadzinId={muadzinId}
            onSelectMuadzin={setMuadzinId}
            calcMethod={calcMethod}
            onChangeCalcMethod={setCalcMethod}
            remindBefore10m={remindBefore10m}
            onToggleRemind10m={() => setRemindBefore10m((v) => !v)}
            fullAdzanMode={fullAdzanMode}
            onToggleFullAdzan={() => setFullAdzanMode((v) => !v)}
            offsetMinutes={offsetMinutes}
            onChangeOffset={(delta) =>
              setOffsetMinutes((v) => Math.max(-15, Math.min(15, v + delta)))
            }
            isDark={isDark}
            onToggleDark={() => setIsDark((d) => !d)}
            isPlayingAdzan={playback.isPlaying}
            onPreviewFullAdzan={() =>
              startFullAdzanUI(
                todaySchedule.nextPrayer.label,
                todaySchedule.nextPrayer.timeStr
              )
            }
            onStopAdzan={() => adzanController.stopAdzan()}
            onBack={() => setTab('prayer')}
          />
        )}
      </main>

      {/* 4-Tab Bottom Navigation Bar */}
      {tab !== 'settings' && (
        <nav className="pb-safe fixed bottom-0 left-1/2 z-30 flex w-full max-w-[480px] -translate-x-1/2 items-center justify-around border-t border-[var(--border-card)] bg-[var(--bg-nav)]/95 px-2 pt-2 backdrop-blur-md">
          {[
            { id: 'home' as const, label: 'Beranda', icon: Home },
            { id: 'prayer' as const, label: 'Sholat', icon: Clock },
            { id: 'qibla' as const, label: 'Kiblat', icon: Compass },
            { id: 'doa' as const, label: 'Doa', icon: BookHeart },
          ].map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setTab(item.id)}
                className="flex flex-1 flex-col items-center gap-1 py-1"
              >
                <span
                  className={`h-1 w-5 rounded-full transition-colors ${
                    active
                      ? 'bg-[#3D523E] dark:bg-[#F2C97D]'
                      : 'bg-transparent'
                  }`}
                />
                <Icon
                  className={`h-4 w-4 ${
                    active
                      ? 'text-[#3D523E] dark:text-[#F2C97D]'
                      : 'text-[var(--text-muted)]'
                  }`}
                />
                <span
                  className={`text-[11px] ${
                    active
                      ? 'font-bold text-[#3D523E] dark:text-[#F2C97D]'
                      : 'font-medium text-[var(--text-muted)]'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>
      )}

      {/* Full-Screen Uninterrupted Adzan Player Overlay */}
      {playback.isPlaying && showFullAdzanOverlay && (
        <FullAdzanScreen
          playback={playback}
          city={city}
          onStop={() => {
            setSnoozeNotice(null);
            adzanController.stopAdzan();
          }}
          onSnooze5Min={() => {
            const pName = playback.prayerName;
            adzanController.snooze5Minutes();
            setShowFullAdzanOverlay(false);
            setSnoozeNotice(`Adzan ${pName} dijeda 5 menit`);
          }}
          onMinimize={() => setShowFullAdzanOverlay(false)}
          onOpenDoaAdzan={() => {
            setShowFullAdzanOverlay(false);
            setInitialDoaOpenId('doa-adzan');
            setTab('doa');
          }}
        />
      )}

      {/* City Selector Modal */}
      {cityModalOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 p-3 backdrop-blur-xs">
          <div className="max-h-[75vh] w-full max-w-[420px] overflow-y-auto rounded-[24px] border border-[var(--border-card)] bg-[var(--bg-nav)] p-5 shadow-2xl">
            <div className="flex items-center justify-between">
              <h2 className="text-[17px] font-bold text-[var(--text-primary)]">
                Pilih Lokasi / Satuan
              </h2>
              <button
                onClick={() => setCityModalOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-card)] text-[var(--text-muted)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <button
              onClick={handleDetectGPS}
              disabled={gpsDetecting}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-[14px] bg-[#3D523E] py-3 text-[13px] font-bold text-white shadow-xs active:scale-[0.99] disabled:opacity-70 dark:bg-[#F2C97D] dark:text-[#111612]"
            >
              <LocateFixed className={`h-4 w-4 ${gpsDetecting ? 'animate-spin' : ''}`} />
              <span>
                {gpsDetecting ? 'Mendeteksi Lokasi GPS...' : 'Deteksi Lokasi GPS Otomatis'}
              </span>
            </button>
            {gpsError && (
              <p className="mt-2 text-center text-[11px] font-medium text-[#B53334]">
                {gpsError}
              </p>
            )}
            <div className="mt-3 flex flex-col gap-2">
              {INDONESIAN_CITIES.map((c) => {
                const active = c.name === city.name;
                return (
                  <button
                    key={c.name}
                    onClick={() => {
                      setCity(c);
                      setCityModalOpen(false);
                    }}
                    className={`flex items-center justify-between rounded-[14px] border px-3.5 py-2.5 text-left ${
                      active
                        ? 'border-[#3D523E] bg-[var(--sage-active)] dark:border-[#F2C97D]'
                        : 'border-[var(--border-card)] bg-[var(--bg-card)]'
                    }`}
                  >
                    <div>
                      <div className="text-[14px] font-bold text-[var(--text-primary)]">
                        {c.name}
                      </div>
                      <div className="text-[11px] text-[var(--text-secondary)]">
                        {c.province}
                      </div>
                    </div>
                    {active && (
                      <span className="text-[11px] font-bold text-[var(--olive-deep)]">
                        Aktif ✓
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
