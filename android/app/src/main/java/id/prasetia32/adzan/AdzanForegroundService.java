package id.prasetia32.adzan;

import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.media.AudioAttributes;
import android.media.MediaPlayer;
import android.net.Uri;
import android.os.Build;
import android.os.IBinder;
import android.os.PowerManager;

import androidx.annotation.Nullable;
import androidx.core.app.NotificationCompat;

public class AdzanForegroundService extends Service {

    public static final String ACTION_START = "id.prasetia32.adzan.ACTION_START_ADZAN";
    public static final String ACTION_STOP = "id.prasetia32.adzan.ACTION_STOP_ADZAN";
    public static final String ACTION_SNOOZE_5M = "id.prasetia32.adzan.ACTION_SNOOZE_5M";

    public static final String EXTRA_PRAYER_NAME = "prayerName";
    public static final String EXTRA_PRAYER_TIME = "prayerTime";
    public static final String EXTRA_RAW_NAME = "rawName";
    public static final String EXTRA_STREAM_URL = "streamUrl";
    public static final String EXTRA_MODE = "mode";

    private static final String CHANNEL_ID = "prasetia32_full_adzan_popup_channel";
    private static final int NOTIFICATION_ID = 3201;

    private MediaPlayer mediaPlayer;
    private PowerManager.WakeLock wakeLock;

    private String currentPrayerName = "Sholat";
    private String currentPrayerTime = "";
    private String currentRawName = "adzan_makkah_full";
    private String currentStreamUrl = "";

    @Override
    public void onCreate() {
        super.onCreate();
        createNotificationChannel();
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        if (intent == null || ACTION_STOP.equals(intent.getAction())) {
            stopPlaybackAndService();
            return START_NOT_STICKY;
        }

        if (ACTION_SNOOZE_5M.equals(intent.getAction())) {
            String pName = intent.getStringExtra(EXTRA_PRAYER_NAME);
            if (pName == null || pName.isEmpty()) pName = currentPrayerName;
            String pTime = intent.getStringExtra(EXTRA_PRAYER_TIME);
            if (pTime == null) pTime = currentPrayerTime;
            String rName = intent.getStringExtra(EXTRA_RAW_NAME);
            if (rName == null || rName.isEmpty()) rName = currentRawName;
            String sUrl = intent.getStringExtra(EXTRA_STREAM_URL);
            if (sUrl == null) sUrl = currentStreamUrl;

            scheduleSnooze5Minutes(pName, pTime, rName, sUrl);
            stopPlaybackAndService();
            return START_NOT_STICKY;
        }

        String prayerName = intent.getStringExtra(EXTRA_PRAYER_NAME);
        if (prayerName == null || prayerName.isEmpty()) prayerName = "Sholat";
        String prayerTime = intent.getStringExtra(EXTRA_PRAYER_TIME);
        if (prayerTime == null) prayerTime = "";
        String rawName = intent.getStringExtra(EXTRA_RAW_NAME);
        String streamUrl = intent.getStringExtra(EXTRA_STREAM_URL);
        String mode = intent.getStringExtra(EXTRA_MODE);

        currentPrayerName = prayerName;
        currentPrayerTime = prayerTime;
        currentRawName = rawName != null ? rawName : "adzan_makkah_full";
        currentStreamUrl = streamUrl != null ? streamUrl : "";

        if ("notif_only".equals(mode)) {
            NotificationManager nm = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
            if (nm != null) {
                Notification notifOnly = new NotificationCompat.Builder(this, CHANNEL_ID)
                    .setContentTitle("Waktu " + prayerName + (prayerTime.isEmpty() ? "" : " • " + prayerTime))
                    .setContentText("Pengingat waktu sholat (mode notifikasi senyap)")
                    .setSmallIcon(android.R.drawable.ic_lock_idle_alarm)
                    .setAutoCancel(true)
                    .setPriority(NotificationCompat.PRIORITY_MAX)
                    .setDefaults(NotificationCompat.DEFAULT_VIBRATE)
                    .build();
                nm.notify(NOTIFICATION_ID + 1, notifOnly);
            }
            stopSelf();
            return START_NOT_STICKY;
        }

        Notification notification = buildPopupNotification(prayerName, prayerTime, currentRawName, currentStreamUrl);
        startForeground(NOTIFICATION_ID, notification);

        acquireWakeLock();
        startFullAdzanAudio(rawName, streamUrl);

        return START_NOT_STICKY;
    }

    private void scheduleSnooze5Minutes(String prayerName, String prayerTime, String rawName, String streamUrl) {
        long triggerAtMs = System.currentTimeMillis() + (5 * 60 * 1000L);
        AlarmManager alarmManager = (AlarmManager) getSystemService(Context.ALARM_SERVICE);
        if (alarmManager != null) {
            Intent alarmIntent = new Intent(this, AdzanAlarmReceiver.class);
            alarmIntent.putExtra(EXTRA_PRAYER_NAME, prayerName);
            alarmIntent.putExtra(EXTRA_PRAYER_TIME, prayerTime);
            alarmIntent.putExtra(EXTRA_RAW_NAME, rawName);
            alarmIntent.putExtra(EXTRA_STREAM_URL, streamUrl);
            alarmIntent.putExtra(EXTRA_MODE, "adzan_full");

            PendingIntent pi = PendingIntent.getBroadcast(
                this,
                3299,
                alarmIntent,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
            );

            Intent showIntent = new Intent(this, MainActivity.class);
            PendingIntent showPi = PendingIntent.getActivity(
                this,
                3298,
                showIntent,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
            );
            alarmManager.setAlarmClock(new AlarmManager.AlarmClockInfo(triggerAtMs, showPi), pi);
        }

        NotificationManager nm = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm != null) {
            Notification snoozeInfo = new NotificationCompat.Builder(this, CHANNEL_ID)
                .setContentTitle("Adzan " + prayerName + " Dijeda 5 Menit")
                .setContentText("Akan berkumandang kembali otomatis dalam 5 menit.")
                .setSmallIcon(android.R.drawable.ic_lock_idle_alarm)
                .setAutoCancel(true)
                .setPriority(NotificationCompat.PRIORITY_DEFAULT)
                .build();
            nm.notify(NOTIFICATION_ID + 2, snoozeInfo);
        }
    }

    private void startFullAdzanAudio(@Nullable String rawName, @Nullable String streamUrl) {
        releaseMediaPlayer();

        try {
            mediaPlayer = new MediaPlayer();
            mediaPlayer.setAudioAttributes(
                new AudioAttributes.Builder()
                    .setUsage(AudioAttributes.USAGE_ALARM)
                    .setContentType(AudioAttributes.CONTENT_TYPE_MUSIC)
                    .build()
            );
            mediaPlayer.setLooping(false); // Play FULL until natural completion

            mediaPlayer.setOnCompletionListener(mp -> stopPlaybackAndService());
            mediaPlayer.setOnErrorListener((mp, what, extra) -> {
                stopPlaybackAndService();
                return true;
            });

            int rawResId = 0;
            if (rawName != null && !rawName.isEmpty()) {
                rawResId = getResources().getIdentifier(rawName, "raw", getPackageName());
            }

            if (rawResId != 0) {
                Uri rawUri = Uri.parse("android.resource://" + getPackageName() + "/" + rawResId);
                mediaPlayer.setDataSource(this, rawUri);
                mediaPlayer.prepare();
                mediaPlayer.start();
            } else if (streamUrl != null && !streamUrl.isEmpty()) {
                mediaPlayer.setDataSource(streamUrl);
                mediaPlayer.setOnPreparedListener(MediaPlayer::start);
                mediaPlayer.prepareAsync();
            } else {
                stopPlaybackAndService();
            }
        } catch (Exception e) {
            stopPlaybackAndService();
        }
    }

    private Notification buildPopupNotification(String prayerName, String prayerTime, String rawName, String streamUrl) {
        Intent popupIntent = new Intent(this, AdzanPopupActivity.class);
        popupIntent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        popupIntent.putExtra(EXTRA_PRAYER_NAME, prayerName);
        popupIntent.putExtra(EXTRA_PRAYER_TIME, prayerTime);
        popupIntent.putExtra(EXTRA_RAW_NAME, rawName);
        popupIntent.putExtra(EXTRA_STREAM_URL, streamUrl);
        PendingIntent fullScreenPending = PendingIntent.getActivity(
            this,
            0,
            popupIntent,
            PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
        );

        Intent stopIntent = new Intent(this, AdzanForegroundService.class);
        stopIntent.setAction(ACTION_STOP);
        PendingIntent stopPending = PendingIntent.getService(
            this,
            1,
            stopIntent,
            PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
        );

        Intent snoozeIntent = new Intent(this, AdzanForegroundService.class);
        snoozeIntent.setAction(ACTION_SNOOZE_5M);
        snoozeIntent.putExtra(EXTRA_PRAYER_NAME, prayerName);
        snoozeIntent.putExtra(EXTRA_PRAYER_TIME, prayerTime);
        snoozeIntent.putExtra(EXTRA_RAW_NAME, rawName);
        snoozeIntent.putExtra(EXTRA_STREAM_URL, streamUrl);
        PendingIntent snoozePending = PendingIntent.getService(
            this,
            2,
            snoozeIntent,
            PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
        );

        String title = prayerTime.isEmpty()
            ? "Adzan " + prayerName + " Berkumandang"
            : "Waktu " + prayerName + " • " + prayerTime;

        return new NotificationCompat.Builder(this, CHANNEL_ID)
            .setContentTitle(title)
            .setContentText("Adzan full diputar sampai selesai. Pilih Hentikan atau Jeda 5 Menit.")
            .setSmallIcon(android.R.drawable.ic_lock_idle_alarm)
            .setOngoing(true)
            .setPriority(NotificationCompat.PRIORITY_MAX)
            .setCategory(NotificationCompat.CATEGORY_ALARM)
            .setVisibility(NotificationCompat.VISIBILITY_PUBLIC)
            .setDefaults(NotificationCompat.DEFAULT_VIBRATE)
            .setFullScreenIntent(fullScreenPending, true)
            .setContentIntent(fullScreenPending)
            .addAction(android.R.drawable.ic_media_pause, "Hentikan", stopPending)
            .addAction(android.R.drawable.ic_lock_idle_alarm, "Jeda 5 Menit", snoozePending)
            .build();
    }

    private void createNotificationChannel() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            NotificationChannel channel = new NotificationChannel(
                CHANNEL_ID,
                "Popup Adzan Full PRAJURIT TAQWA",
                NotificationManager.IMPORTANCE_HIGH
            );
            channel.setDescription("Menampilkan popup notifikasi saat waktu adzan tiba dengan tombol Hentikan dan Jeda 5 Menit.");
            channel.setSound(null, null); // Audio is played directly by MediaPlayer
            channel.enableVibration(true);
            channel.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
            NotificationManager nm = getSystemService(NotificationManager.class);
            if (nm != null) {
                nm.createNotificationChannel(channel);
            }
        }
    }

    private void acquireWakeLock() {
        releaseWakeLock();
        PowerManager pm = (PowerManager) getSystemService(Context.POWER_SERVICE);
        if (pm != null) {
            wakeLock = pm.newWakeLock(
                PowerManager.PARTIAL_WAKE_LOCK,
                "PrajuritTaqwa::FullAdzanWakeLock"
            );
            wakeLock.acquire(6 * 60 * 1000L);
        }
    }

    private void releaseWakeLock() {
        if (wakeLock != null && wakeLock.isHeld()) {
            try {
                wakeLock.release();
            } catch (Exception ignored) {
            }
        }
        wakeLock = null;
    }

    private void releaseMediaPlayer() {
        if (mediaPlayer != null) {
            try {
                if (mediaPlayer.isPlaying()) {
                    mediaPlayer.stop();
                }
                mediaPlayer.reset();
                mediaPlayer.release();
            } catch (Exception ignored) {
            }
            mediaPlayer = null;
        }
    }

    private void stopPlaybackAndService() {
        releaseMediaPlayer();
        releaseWakeLock();
        stopForeground(true);
        stopSelf();
    }

    @Override
    public void onDestroy() {
        releaseMediaPlayer();
        releaseWakeLock();
        super.onDestroy();
    }

    @Nullable
    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }
}
