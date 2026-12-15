import React, { useEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { Haptics, ImpactStyle } from '@capacitor/haptics';
import { CityLocation, getQiblaInfo } from '../lib/prayer';
import { EarthQiblaGlobe } from '../components/EarthQiblaGlobe';
import { TASBIH_PRESETS } from '../data/doa';

interface QiblaScreenProps {
  city: CityLocation;
  isDark: boolean;
}

export const QiblaScreen: React.FC<QiblaScreenProps> = ({ city, isDark }) => {
  const qibla = getQiblaInfo(city.lat, city.lng);
  const [heading, setHeading] = useState<number | null>(null);
  const [presetIdx, setPresetIdx] = useState(0);
  const [count, setCount] = useState(0);

  const preset = TASBIH_PRESETS[presetIdx];

  useEffect(() => {
    const handler = (e: DeviceOrientationEvent) => {
      const webkitHeading = (e as DeviceOrientationEvent & { webkitCompassHeading?: number })
        .webkitCompassHeading;
      if (typeof webkitHeading === 'number') {
        setHeading(Math.round(webkitHeading));
      } else if (typeof e.alpha === 'number') {
        setHeading(Math.round((360 - e.alpha) % 360));
      }
    };
    window.addEventListener('deviceorientation', handler, true);
    return () => window.removeEventListener('deviceorientation', handler, true);
  }, []);

  const angleDiff =
    heading !== null
      ? Math.abs(((heading - qibla.bearing + 540) % 360) - 180)
      : 0;
  const isAligned = heading === null || angleDiff <= 8;

  const handleTasbihTap = async () => {
    try {
      await Haptics.impact({ style: ImpactStyle.Light });
    } catch {
      if (navigator.vibrate) navigator.vibrate(18);
    }
    setCount((prev) => {
      if (prev + 1 > preset.target) return 1;
      return prev + 1;
    });
  };

  return (
    <div className="flex flex-col gap-3.5 px-5 pb-28 pt-2">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[22px] font-bold text-[var(--text-primary)]">
            Arah Kiblat
          </h1>
          <p className="text-[12px] text-[var(--text-secondary)]">
            Globe 3D Interaktif • Sensor Magnetik & GPS
          </p>
        </div>
        <span className="rounded-full bg-[var(--sage-soft)] px-3 py-1.5 text-[11px] font-semibold text-[var(--olive-primary)]">
          ● Akurasi Tinggi
        </span>
      </div>

      {/* Location & Bearing Info */}
      <div className="rounded-[16px] border border-[var(--border-card)] bg-[var(--bg-card)] px-4 py-3 backdrop-blur-xs">
        <div className="text-[14px] font-bold text-[var(--text-primary)]">
          {city.name} • {qibla.bearing}° {qibla.compassDir}
        </div>
        <div className="text-[12px] text-[var(--text-secondary)]">
          {qibla.distanceKm.toLocaleString('id-ID')} km menuju Ka&apos;bah, Masjidil Haram
        </div>
      </div>

      {/* 3D Interactive Earth Qibla Globe */}
      <div className="flex flex-col items-center gap-3 py-1">
        <EarthQiblaGlobe
          userLat={city.lat}
          userLng={city.lng}
          qiblaBearing={qibla.bearing}
          deviceHeading={heading}
          isDark={isDark}
        />

        <div className="rounded-full border border-[#B8C4AE] bg-[var(--sage-soft)] px-4 py-1.5 text-[12px] font-bold text-[var(--olive-primary)] dark:border-[#455946]">
          {isAligned
            ? '✓ Posisi Tepat Menghadap Arah Kiblat'
            : `Putar HP ke ${qibla.bearing}° (Kompas: ${heading}°)`}
        </div>
      </div>

      {/* Digital Tasbih Counter Card */}
      <div className="flex items-center justify-between rounded-[20px] border border-[var(--border-card)] bg-[var(--bg-card)] p-4 backdrop-blur-xs">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold tracking-[0.08em] text-[var(--gold-deep)]">
              TASBIH DIGITAL
            </span>
            <button
              onClick={() => {
                setPresetIdx((i) => (i + 1) % TASBIH_PRESETS.length);
                setCount(0);
              }}
              className="rounded-full bg-[var(--sage-soft)] px-2 py-0.5 text-[10px] font-semibold text-[var(--olive-primary)]"
            >
              Ganti Dzikir
            </button>
          </div>
          <div className="text-[16px] font-bold text-[var(--text-primary)]">
            {preset.label}
          </div>
          <div className="flex items-center gap-2 text-[12px] text-[var(--text-secondary)]">
            <span>
              Hitungan: <strong className="text-[var(--text-primary)]">{count}</strong> / {preset.target}
            </span>
            <button
              onClick={() => setCount(0)}
              aria-label="Reset Tasbih"
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            >
              <RotateCcw className="h-3 w-3" /> Reset
            </button>
          </div>
        </div>

        <button
          onClick={handleTasbihTap}
          className="flex h-14 w-14 items-center justify-center rounded-full bg-[#3D523E] text-[18px] font-extrabold text-white shadow-md active:scale-90 dark:bg-[#F2C97D] dark:text-[#111612]"
        >
          +1
        </button>
      </div>
    </div>
  );
};
