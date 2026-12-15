package id.prasetia32.adzan;

import android.Manifest;
import android.annotation.SuppressLint;
import android.app.AlarmManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.location.Location;
import android.location.LocationManager;
import android.os.Build;

import androidx.core.content.ContextCompat;

import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.PermissionState;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;

import org.json.JSONObject;

@CapacitorPlugin(
    name = "AdzanPlugin",
    permissions = {
        @Permission(
            alias = "location",
            strings = {
                Manifest.permission.ACCESS_FINE_LOCATION,
                Manifest.permission.ACCESS_COARSE_LOCATION
            }
        )
    }
)
public class AdzanPlugin extends Plugin {

    @PluginMethod
    public void getCurrentLocation(PluginCall call) {
        if (getPermissionState("location") != PermissionState.GRANTED) {
            requestPermissionForAlias("location", call, "locationPermsCallback");
            return;
        }
        resolveLastKnownLocation(call);
    }

    @PermissionCallback
    private void locationPermsCallback(PluginCall call) {
        if (getPermissionState("location") == PermissionState.GRANTED) {
            resolveLastKnownLocation(call);
        } else {
            call.reject("Izin lokasi GPS ditolak");
        }
    }

    @SuppressLint("MissingPermission")
    private void resolveLastKnownLocation(PluginCall call) {
        Context context = getContext();
        LocationManager lm = (LocationManager) context.getSystemService(Context.LOCATION_SERVICE);
        if (lm == null) {
            call.reject("LocationManager tidak tersedia");
            return;
        }

        Location best = null;
        for (String provider : lm.getProviders(true)) {
            Location l = lm.getLastKnownLocation(provider);
            if (l == null) continue;
            if (best == null || l.getAccuracy() < best.getAccuracy()) {
                best = l;
            }
        }

        if (best != null) {
            JSObject ret = new JSObject();
            ret.put("lat", best.getLatitude());
            ret.put("lng", best.getLongitude());
            ret.put("accuracy", best.getAccuracy());
            call.resolve(ret);
        } else {
            call.reject("Sinyal GPS belum ditemukan, pastikan GPS aktif");
        }
    }

    @PluginMethod
    public void playFullAdzan(PluginCall call) {
        Context context = getContext();
        Intent intent = new Intent(context, AdzanForegroundService.class);
        intent.setAction(AdzanForegroundService.ACTION_START);
        intent.putExtra(AdzanForegroundService.EXTRA_PRAYER_NAME, call.getString("prayerName", "Sholat"));
        intent.putExtra(AdzanForegroundService.EXTRA_PRAYER_TIME, call.getString("prayerTime", ""));
        intent.putExtra(AdzanForegroundService.EXTRA_RAW_NAME, call.getString("rawName", "adzan_makkah_full"));
        intent.putExtra(AdzanForegroundService.EXTRA_STREAM_URL, call.getString("streamUrl", ""));

        ContextCompat.startForegroundService(context, intent);

        JSObject ret = new JSObject();
        ret.put("started", true);
        call.resolve(ret);
    }

    @PluginMethod
    public void stopAdzan(PluginCall call) {
        Context context = getContext();
        Intent intent = new Intent(context, AdzanForegroundService.class);
        intent.setAction(AdzanForegroundService.ACTION_STOP);
        context.startService(intent);

        JSObject ret = new JSObject();
        ret.put("stopped", true);
        call.resolve(ret);
    }

    @PluginMethod
    public void snooze5Minutes(PluginCall call) {
        Context context = getContext();
        Intent intent = new Intent(context, AdzanForegroundService.class);
        intent.setAction(AdzanForegroundService.ACTION_SNOOZE_5M);
        intent.putExtra(AdzanForegroundService.EXTRA_PRAYER_NAME, call.getString("prayerName", "Sholat"));
        intent.putExtra(AdzanForegroundService.EXTRA_PRAYER_TIME, call.getString("prayerTime", ""));
        intent.putExtra(AdzanForegroundService.EXTRA_RAW_NAME, call.getString("rawName", "adzan_makkah_full"));
        intent.putExtra(AdzanForegroundService.EXTRA_STREAM_URL, call.getString("streamUrl", ""));
        context.startService(intent);

        JSObject ret = new JSObject();
        ret.put("snoozed", true);
        call.resolve(ret);
    }

    @PluginMethod
    public void schedulePrayerAlarms(PluginCall call) {
        JSArray alarms = call.getArray("alarms");
        if (alarms == null) {
            JSObject ret = new JSObject();
            ret.put("scheduled", 0);
            call.resolve(ret);
            return;
        }

        Context context = getContext();
        AlarmManager alarmManager = (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
        if (alarmManager == null) {
            call.reject("AlarmManager unavailable");
            return;
        }

        int count = 0;
        for (int i = 0; i < alarms.length(); i++) {
            try {
                JSONObject item = alarms.getJSONObject(i);
                String key = item.optString("key", "p" + i);
                String mode = item.optString("mode", "adzan_full");
                long triggerAtMs = item.getLong("triggerAtMs");

                Intent alarmIntent = new Intent(context, AdzanAlarmReceiver.class);
                alarmIntent.putExtra(AdzanForegroundService.EXTRA_PRAYER_NAME, item.optString("prayerName", "Sholat"));
                alarmIntent.putExtra(AdzanForegroundService.EXTRA_PRAYER_TIME, item.optString("prayerTime", ""));
                alarmIntent.putExtra(AdzanForegroundService.EXTRA_RAW_NAME, item.optString("rawName", "adzan_makkah_full"));
                alarmIntent.putExtra(AdzanForegroundService.EXTRA_STREAM_URL, item.optString("streamUrl", ""));
                alarmIntent.putExtra(AdzanForegroundService.EXTRA_MODE, mode);

                PendingIntent pi = PendingIntent.getBroadcast(
                    context,
                    Math.abs(key.hashCode()),
                    alarmIntent,
                    PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
                );

                // Cancel alarm cleanly if user disabled this prayer time
                if ("off".equals(mode) || triggerAtMs <= System.currentTimeMillis()) {
                    alarmManager.cancel(pi);
                    continue;
                }

                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S && !alarmManager.canScheduleExactAlarms()) {
                    alarmManager.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, triggerAtMs, pi);
                } else if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                    alarmManager.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, triggerAtMs, pi);
                } else {
                    alarmManager.setExact(AlarmManager.RTC_WAKEUP, triggerAtMs, pi);
                }
                count++;
            } catch (Exception ignored) {
            }
        }

        JSObject ret = new JSObject();
        ret.put("scheduled", count);
        call.resolve(ret);
    }
}
