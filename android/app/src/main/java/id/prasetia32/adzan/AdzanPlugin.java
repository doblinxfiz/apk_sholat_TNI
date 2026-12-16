package id.prasetia32.adzan;

import android.Manifest;
import android.annotation.SuppressLint;
import android.app.AlarmManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.location.Location;
import android.location.LocationManager;
import android.net.Uri;
import android.os.Build;
import android.os.PowerManager;
import android.provider.Settings;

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
        ),
        @Permission(
            alias = "notifications",
            strings = {
                Manifest.permission.POST_NOTIFICATIONS
            }
        )
    }
)
public class AdzanPlugin extends Plugin {

    public static final String PREFS_NAME = "prasetia32_adzan_prefs";
    public static final String KEY_SAVED_ALARMS = "saved_alarms_json";

    @PluginMethod
    public void requestNotificationPermissions(PluginCall call) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU
            && getPermissionState("notifications") != PermissionState.GRANTED) {
            requestPermissionForAlias("notifications", call, "notifPermsCallback");
            return;
        }
        JSObject ret = new JSObject();
        ret.put("granted", true);
        call.resolve(ret);
    }

    @PermissionCallback
    private void notifPermsCallback(PluginCall call) {
        JSObject ret = new JSObject();
        ret.put("granted", getPermissionState("notifications") == PermissionState.GRANTED);
        call.resolve(ret);
    }

    @PluginMethod
    public void openBatteryOptimizationSettings(PluginCall call) {
        Context context = getContext();
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                PowerManager pm = (PowerManager) context.getSystemService(Context.POWER_SERVICE);
                if (pm != null && !pm.isIgnoringBatteryOptimizations(context.getPackageName())) {
                    Intent intent = new Intent(Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS);
                    intent.setData(Uri.parse("package:" + context.getPackageName()));
                    intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                    context.startActivity(intent);
                    JSObject ret = new JSObject();
                    ret.put("opened", true);
                    call.resolve(ret);
                    return;
                }
            }
            // Also open App Notification settings if battery optimization already ignored
            Intent intent = new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS);
            intent.putExtra(Settings.EXTRA_APP_PACKAGE, context.getPackageName());
            intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            context.startActivity(intent);
            JSObject ret = new JSObject();
            ret.put("opened", true);
            call.resolve(ret);
        } catch (Exception e) {
            call.reject("Tidak dapat membuka pengaturan sistem");
        }
    }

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
        // Persist alarms for AdzanBootReceiver after device restart
        SharedPreferences prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        prefs.edit().putString(KEY_SAVED_ALARMS, alarms.toString()).apply();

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

                // Cancel alarm cleanly if user disabled this prayer time or time passed
                if ("off".equals(mode) || triggerAtMs <= System.currentTimeMillis()) {
                    alarmManager.cancel(pi);
                    continue;
                }

                // setAlarmClock is immune to Android Doze Mode & fires at the exact real-time second!
                Intent showIntent = new Intent(context, MainActivity.class);
                PendingIntent showPi = PendingIntent.getActivity(
                    context,
                    Math.abs(key.hashCode()) + 10000,
                    showIntent,
                    PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
                );
                alarmManager.setAlarmClock(new AlarmManager.AlarmClockInfo(triggerAtMs, showPi), pi);
                count++;
            } catch (Exception ignored) {
            }
        }

        JSObject ret = new JSObject();
        ret.put("scheduled", count);
        call.resolve(ret);
    }
}
