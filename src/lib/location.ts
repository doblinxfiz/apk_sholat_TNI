import { Capacitor, registerPlugin } from '@capacitor/core';
import { CityLocation, INDONESIAN_CITIES } from './prayer';

interface LocationNativePlugin {
  getCurrentLocation(): Promise<{ lat: number; lng: number; accuracy?: number }>;
}

const AdzanLocationNative = registerPlugin<LocationNativePlugin>('AdzanPlugin');

function findNearestCity(lat: number, lng: number): CityLocation {
  let best = INDONESIAN_CITIES[0];
  let bestDist = Infinity;
  for (const c of INDONESIAN_CITIES) {
    const d = Math.hypot(c.lat - lat, c.lng - lng);
    if (d < bestDist) {
      bestDist = d;
      best = c;
    }
  }
  return { ...best, lat, lng };
}

async function reverseGeocode(lat: number, lng: number): Promise<CityLocation> {
  try {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 5000);
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&accept-language=id`,
      { signal: controller.signal }
    );
    window.clearTimeout(timeout);
    if (!res.ok) throw new Error('Reverse geocode failed');
    const data = await res.json();
    const addr = data?.address || {};
    const name =
      addr.city_district ||
      addr.suburb ||
      addr.city ||
      addr.town ||
      addr.county ||
      addr.village ||
      findNearestCity(lat, lng).name;
    const province = addr.state || addr.region || 'Indonesia';
    return { name, province, lat, lng };
  } catch {
    return findNearestCity(lat, lng);
  }
}

export async function detectRealtimeGPSLocation(): Promise<CityLocation> {
  if (Capacitor.isNativePlatform()) {
    try {
      const pos = await AdzanLocationNative.getCurrentLocation();
      if (typeof pos.lat === 'number' && typeof pos.lng === 'number') {
        return await reverseGeocode(pos.lat, pos.lng);
      }
    } catch {
      // Fall through to browser geolocation
    }
  }

  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('GPS tidak didukung di perangkat ini'));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const loc = await reverseGeocode(
          pos.coords.latitude,
          pos.coords.longitude
        );
        resolve(loc);
      },
      (err) => reject(err),
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  });
}

export function getTimezoneLabel(date: Date = new Date()): string {
  const offsetHours = -date.getTimezoneOffset() / 60;
  if (offsetHours === 7) return 'WIB';
  if (offsetHours === 8) return 'WITA';
  if (offsetHours === 9) return 'WIT';
  return `UTC${offsetHours >= 0 ? '+' : ''}${offsetHours}`;
}

export function formatHHMMSS(date: Date): string {
  return date
    .toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    })
    .replace(/\./g, ':');
}
