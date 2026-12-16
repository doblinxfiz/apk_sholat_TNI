package id.prasetia32.adzan;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;

import org.json.JSONArray;
import org.json.JSONObject;

public class AdzanBootReceiver extends BroadcastReceiver {

    @Override
    public void onReceive(Context context, Intent intent) {
        if (intent == null) return;
        String action = intent.getAction();
        if (!Intent.ACTION_BOOT_COMPLETED.equals(action)
            && !Intent.ACTION_MY_PACKAGE_REPLACED.equals(action)) {
            return;
        }

        SharedPreferences prefs = context.getSharedPreferences(AdzanPlugin.PREFS_NAME, Context.MODE_PRIVATE);
        String rawJson = prefs.getString(AdzanPlugin.KEY_SAVED_ALARMS, null);
        if (rawJson == null || rawJson.isEmpty()) return;

        AlarmManager alarmManager = (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
        if (alarmManager == null) return;

        try {
            JSONArray alarms = new JSONArray(rawJson);
            for (int i = 0; i < alarms.length(); i++) {
                JSONObject item = alarms.getJSONObject(i);
                String mode = item.optString("mode", "adzan_full");
                long triggerAtMs = item.getLong("triggerAtMs");
                if ("off".equals(mode) || triggerAtMs <= System.currentTimeMillis()) continue;

                String key = item.optString("key", "p" + i);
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

                Intent showIntent = new Intent(context, MainActivity.class);
                PendingIntent showPi = PendingIntent.getActivity(
                    context,
                    Math.abs(key.hashCode()) + 10000,
                    showIntent,
                    PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
                );
                alarmManager.setAlarmClock(new AlarmManager.AlarmClockInfo(triggerAtMs, showPi), pi);
            }
        } catch (Exception ignored) {
        }
    }
}
