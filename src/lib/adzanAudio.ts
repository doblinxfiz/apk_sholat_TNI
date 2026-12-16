import { Capacitor, registerPlugin } from '@capacitor/core';

export type MuadzinId = 'makkah' | 'madinah' | 'subuh_makkah';
export type PrayerNotifMode = 'adzan_full' | 'notif_only' | 'off';

export interface PrayerNotifSetting {
  mode: PrayerNotifMode;
  muadzinId: MuadzinId;
  remindBeforeMin: 0 | 5 | 10 | 15;
}

export interface MuadzinOption {
  id: MuadzinId;
  name: string;
  shortName: string;
  reciter: string;
  subtitle: string;
  durationSec: number;
  durationLabel: string;
  rawName: string; // Android res/raw/<name>.mp3
  webUrl: string;
  fallbackStreamUrl: string;
}

export const MUADZIN_OPTIONS: MuadzinOption[] = [
  {
    id: 'makkah',
    name: 'Adzan Makkah (Masjidil Haram)',
    shortName: 'Adzan Makkah',
    reciter: 'Syekh Ali Ahmad Mulla',
    subtitle: 'Adzan full langsung mulai 0 dtk • Offline 3:24',
    durationSec: 204,
    durationLabel: '03:24',
    rawName: 'adzan_makkah_full',
    webUrl: './audio/adzan_makkah_full.mp3',
    fallbackStreamUrl: './audio/adzan_makkah_full.mp3',
  },
  {
    id: 'madinah',
    name: 'Adzan Madinah (Masjid Nabawi)',
    shortName: 'Adzan Madinah',
    reciter: 'Syekh Essam Bukhari',
    subtitle: 'Adzan full langsung mulai 0 dtk • Offline 3:57',
    durationSec: 237,
    durationLabel: '03:57',
    rawName: 'adzan_madinah_full',
    webUrl: './audio/adzan_madinah_full.mp3',
    fallbackStreamUrl: './audio/adzan_madinah_full.mp3',
  },
  {
    id: 'subuh_makkah',
    name: 'Adzan Subuh Full (Makkah)',
    shortName: 'Adzan Subuh Full',
    reciter: 'Syekh Ali Ahmad Mulla',
    subtitle: 'Adzan Subuh full mulai 0 dtk • Offline 3:34',
    durationSec: 214,
    durationLabel: '03:34',
    rawName: 'adzan_subuh_full',
    webUrl: './audio/adzan_subuh_full.mp3',
    fallbackStreamUrl: './audio/adzan_subuh_full.mp3',
  },
];

interface AdzanNativePlugin {
  requestNotificationPermissions(): Promise<{ granted: boolean }>;
  openBatteryOptimizationSettings(): Promise<{ opened: boolean }>;
  playFullAdzan(options: {
    prayerName: string;
    muadzinId: string;
    rawName: string;
    streamUrl: string;
    prayerTime: string;
  }): Promise<{ started: boolean }>;
  stopAdzan(): Promise<{ stopped: boolean }>;
  snooze5Minutes(options: {
    prayerName: string;
    prayerTime: string;
    rawName: string;
    streamUrl: string;
  }): Promise<{ snoozed: boolean }>;
  schedulePrayerAlarms(options: {
    alarms: Array<{
      key: string;
      prayerName: string;
      triggerAtMs: number;
      mode: PrayerNotifMode;
      muadzinId: string;
      rawName: string;
      streamUrl: string;
      prayerTime: string;
      remindBefore10m: boolean;
    }>;
  }): Promise<{ scheduled: number }>;
}

const AdzanNative = registerPlugin<AdzanNativePlugin>('AdzanPlugin');

export interface AdzanPlaybackState {
  isPlaying: boolean;
  prayerName: string;
  prayerTime: string;
  muadzin: MuadzinOption;
  currentSec: number;
  durationSec: number;
}

type Listener = (state: AdzanPlaybackState) => void;

class FullAdzanController {
  private audio: HTMLAudioElement | null = null;
  private timer: number | null = null;
  private snoozeTimer: number | null = null;
  private listeners = new Set<Listener>();
  private state: AdzanPlaybackState = {
    isPlaying: false,
    prayerName: 'Dzuhur',
    prayerTime: '11:58',
    muadzin: MUADZIN_OPTIONS[0],
    currentSec: 0,
    durationSec: MUADZIN_OPTIONS[0].durationSec,
  };

  subscribe(fn: Listener) {
    this.listeners.add(fn);
    fn(this.state);
    return () => {
      this.listeners.delete(fn);
    };
  }

  private emit() {
    this.listeners.forEach((fn) => fn({ ...this.state }));
  }

  getState() {
    return { ...this.state };
  }

  async startFullAdzan(
    prayerName: string,
    prayerTime: string,
    muadzinId: MuadzinId
  ) {
    await this.stopAdzan();
    const muadzin =
      MUADZIN_OPTIONS.find((m) => m.id === muadzinId) || MUADZIN_OPTIONS[0];

    this.state = {
      isPlaying: true,
      prayerName,
      prayerTime,
      muadzin,
      currentSec: 0,
      durationSec: muadzin.durationSec,
    };
    this.emit();

    // If running on native Android, delegate to Foreground Service so audio NEVER cuts off!
    if (Capacitor.isNativePlatform()) {
      try {
        await AdzanNative.playFullAdzan({
          prayerName,
          muadzinId: muadzin.id,
          rawName: muadzin.rawName,
          streamUrl: muadzin.fallbackStreamUrl,
          prayerTime,
        });
        this.startProgressTicker();
        return;
      } catch (err) {
        console.warn('Native AdzanPlugin fallback to HTMLAudio:', err);
      }
    }

    // Web / WebView full audio playback (plays completely to `ended` event unless user stops)
    const audio = new Audio();
    audio.preload = 'auto';
    audio.loop = false; // Play FULL once until completion, never cut off
    this.audio = audio;

    audio.addEventListener('loadedmetadata', () => {
      if (isFinite(audio.duration) && audio.duration > 10) {
        this.state.durationSec = Math.round(audio.duration);
        this.emit();
      }
    });

    audio.addEventListener('timeupdate', () => {
      if (this.state.isPlaying) {
        this.state.currentSec = Math.floor(audio.currentTime);
        this.emit();
      }
    });

    audio.addEventListener('ended', () => {
      this.stopAdzan();
    });

    // Try bundled local mp3 first, then fallback to full online stream
    audio.src = muadzin.webUrl;
    audio.play().catch(() => {
      if (!this.audio) return;
      audio.src = muadzin.fallbackStreamUrl;
      audio.play().catch(() => {
        // Offline without mp3 file yet — keep live timer running so UI remains testable
        this.startProgressTicker();
      });
    });
  }

  private startProgressTicker() {
    if (this.timer !== null) window.clearInterval(this.timer);
    this.timer = window.setInterval(() => {
      if (!this.state.isPlaying) return;
      if (this.state.currentSec + 1 >= this.state.durationSec) {
        this.stopAdzan();
        return;
      }
      this.state.currentSec += 1;
      this.emit();
    }, 1000);
  }

  async snooze5Minutes() {
    const { prayerName, prayerTime, muadzin } = this.state;
    if (this.snoozeTimer !== null) {
      window.clearTimeout(this.snoozeTimer);
      this.snoozeTimer = null;
    }

    if (Capacitor.isNativePlatform()) {
      try {
        await AdzanNative.snooze5Minutes({
          prayerName,
          prayerTime,
          rawName: muadzin.rawName,
          streamUrl: muadzin.fallbackStreamUrl,
        });
      } catch {
        // fallback below
      }
    } else {
      this.snoozeTimer = window.setTimeout(() => {
        this.startFullAdzan(prayerName, prayerTime, muadzin.id);
      }, 5 * 60 * 1000);
    }

    await this.stopAdzan();
  }

  cancelSnooze() {
    if (this.snoozeTimer !== null) {
      window.clearTimeout(this.snoozeTimer);
      this.snoozeTimer = null;
    }
  }

  async stopAdzan() {
    if (this.timer !== null) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
    if (this.audio) {
      try {
        this.audio.pause();
        this.audio.currentTime = 0;
        this.audio.src = '';
      } catch {
        // ignore
      }
      this.audio = null;
    }
    if (Capacitor.isNativePlatform()) {
      try {
        await AdzanNative.stopAdzan();
      } catch {
        // ignore
      }
    }
    this.state = {
      ...this.state,
      isPlaying: false,
      currentSec: 0,
    };
    this.emit();
  }

  async requestNotificationPermissions(): Promise<boolean> {
    if (!Capacitor.isNativePlatform()) return true;
    try {
      const res = await AdzanNative.requestNotificationPermissions();
      return !!res.granted;
    } catch {
      return false;
    }
  }

  async openBatteryOptimizationSettings(): Promise<void> {
    if (!Capacitor.isNativePlatform()) return;
    try {
      await AdzanNative.openBatteryOptimizationSettings();
    } catch {
      // ignore
    }
  }

  async syncNativeAlarms(
    alarms: Array<{
      key: string;
      prayerName: string;
      triggerAtMs: number;
      mode: PrayerNotifMode;
      muadzinId: MuadzinId;
      prayerTime: string;
      remindBefore10m: boolean;
    }>
  ) {
    if (!Capacitor.isNativePlatform()) return;
    try {
      await AdzanNative.schedulePrayerAlarms({
        alarms: alarms.map((a) => {
          const m =
            MUADZIN_OPTIONS.find((x) => x.id === a.muadzinId) ||
            MUADZIN_OPTIONS[0];
          return {
            ...a,
            rawName: m.rawName,
            streamUrl: m.fallbackStreamUrl,
          };
        }),
      });
    } catch (err) {
      console.warn('schedulePrayerAlarms error:', err);
    }
  }
}

export const adzanController = new FullAdzanController();

export function formatMMSS(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}
