package id.prasetia32.adzan;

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

    public static final String EXTRA_PRAYER_NAME = "prayerName";
    public static final String EXTRA_PRAYER_TIME = "prayerTime";
    public static final String EXTRA_RAW_NAME = "rawName";
    public static final String EXTRA_STREAM_URL = "streamUrl";

    private static final String CHANNEL_ID = "prasetia32_full_adzan_channel";
    private static final int NOTIFICATION_ID = 3201;

    private MediaPlayer mediaPlayer;
    private PowerManager.WakeLock wakeLock;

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

        String prayerName = intent.getStringExtra(EXTRA_PRAYER_NAME);
        if (prayerName == null || prayerName.isEmpty()) prayerName = "Sholat";
        String prayerTime = intent.getStringExtra(EXTRA_PRAYER_TIME);
        if (prayerTime == null) prayerTime = "";
        String rawName = intent.getStringExtra(EXTRA_RAW_NAME);
        String streamUrl = intent.getStringExtra(EXTRA_STREAM_URL);

        Notification notification = buildNotification(prayerName, prayerTime);
        startForeground(NOTIFICATION_ID, notification);

        acquireWakeLock();
        startFullAdzanAudio(rawName, streamUrl);

        return START_NOT_STICKY;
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

    private Notification buildNotification(String prayerName, String prayerTime) {
        Intent openIntent = new Intent(this, MainActivity.class);
        openIntent.setFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        PendingIntent openPending = PendingIntent.getActivity(
            this,
            0,
            openIntent,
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

        String title = prayerTime.isEmpty()
            ? "Adzan " + prayerName + " Berkumandang"
            : "Adzan " + prayerName + " • " + prayerTime;

        return new NotificationCompat.Builder(this, CHANNEL_ID)
            .setContentTitle(title)
            .setContentText("Adzan full diputar sampai selesai • Ketuk Hentikan untuk berhenti")
            .setSmallIcon(android.R.drawable.ic_lock_idle_alarm)
            .setOngoing(true)
            .setPriority(NotificationCompat.PRIORITY_HIGH)
            .setCategory(NotificationCompat.CATEGORY_ALARM)
            .setContentIntent(openPending)
            .addAction(android.R.drawable.ic_media_pause, "Hentikan Adzan", stopPending)
            .build();
    }

    private void createNotificationChannel() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            NotificationChannel channel = new NotificationChannel(
                CHANNEL_ID,
                "Adzan Full Prasetia 32",
                NotificationManager.IMPORTANCE_HIGH
            );
            channel.setDescription("Memutar suara adzan penuh tanpa terpotong dengan tombol berhenti.");
            channel.setSound(null, null); // Audio is played directly by MediaPlayer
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
                "Prasetia32Adzan::FullAdzanWakeLock"
            );
            wakeLock.acquire(6 * 60 * 1000L); // Max 6 minutes safety timeout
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
