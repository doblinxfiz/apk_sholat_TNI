package id.prasetia32.adzan;

import android.app.Activity;
import android.app.KeyguardManager;
import android.content.Context;
import android.content.Intent;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.os.Build;
import android.os.Bundle;
import android.view.Gravity;
import android.view.WindowManager;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.TextView;

public class AdzanPopupActivity extends Activity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        // Allow this popup to show directly over the lockscreen and wake the screen!
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O_MR1) {
            setShowWhenLocked(true);
            setTurnScreenOn(true);
            KeyguardManager km = (KeyguardManager) getSystemService(Context.KEYGUARD_SERVICE);
            if (km != null) {
                km.requestDismissKeyguard(this, null);
            }
        } else {
            getWindow().addFlags(
                WindowManager.LayoutParams.FLAG_SHOW_WHEN_LOCKED
                    | WindowManager.LayoutParams.FLAG_TURN_SCREEN_ON
                    | WindowManager.LayoutParams.FLAG_DISMISS_KEYGUARD
            );
        }
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);

        Intent src = getIntent();
        String prayerName = src != null ? src.getStringExtra(AdzanForegroundService.EXTRA_PRAYER_NAME) : "Sholat";
        if (prayerName == null || prayerName.isEmpty()) prayerName = "Sholat";
        String prayerTime = src != null ? src.getStringExtra(AdzanForegroundService.EXTRA_PRAYER_TIME) : "";
        if (prayerTime == null) prayerTime = "";
        String rawName = src != null ? src.getStringExtra(AdzanForegroundService.EXTRA_RAW_NAME) : "adzan_makkah_full";
        String streamUrl = src != null ? src.getStringExtra(AdzanForegroundService.EXTRA_STREAM_URL) : "";

        final String fPrayerName = prayerName;
        final String fPrayerTime = prayerTime;
        final String fRawName = rawName != null ? rawName : "adzan_makkah_full";
        final String fStreamUrl = streamUrl != null ? streamUrl : "";

        float d = getResources().getDisplayMetrics().density;
        int dp = (int) d;

        // Root dark military tactical backdrop
        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setGravity(Gravity.CENTER);
        root.setBackgroundColor(Color.parseColor("#E6111612"));
        root.setPadding(24 * dp, 32 * dp, 24 * dp, 32 * dp);

        // Popup Card
        LinearLayout card = new LinearLayout(this);
        card.setOrientation(LinearLayout.VERTICAL);
        card.setGravity(Gravity.CENTER_HORIZONTAL);
        card.setPadding(22 * dp, 26 * dp, 22 * dp, 24 * dp);
        GradientDrawable cardBg = new GradientDrawable();
        cardBg.setColor(Color.parseColor("#1B231C"));
        cardBg.setCornerRadius(24 * d);
        cardBg.setStroke(2 * dp, Color.parseColor("#F2C97D"));
        card.setBackground(cardBg);

        LinearLayout.LayoutParams cardParams = new LinearLayout.LayoutParams(
            LinearLayout.LayoutParams.MATCH_PARENT,
            LinearLayout.LayoutParams.WRAP_CONTENT
        );
        card.setLayoutParams(cardParams);

        // Badge
        TextView badge = new TextView(this);
        badge.setText("● ADZAN BERKUMANDANG (FULL)");
        badge.setTextColor(Color.parseColor("#FFE099"));
        badge.setTextSize(11);
        badge.setTypeface(null, Typeface.BOLD);
        badge.setPadding(14 * dp, 6 * dp, 14 * dp, 6 * dp);
        GradientDrawable badgeBg = new GradientDrawable();
        badgeBg.setColor(Color.parseColor("#2A392B"));
        badgeBg.setCornerRadius(99 * d);
        badgeBg.setStroke(1 * dp, Color.parseColor("#66F2C97D"));
        badge.setBackground(badgeBg);
        card.addView(badge);

        // App subtitle
        TextView brand = new TextView(this);
        brand.setText("PRAJURIT TAQWA");
        brand.setTextColor(Color.parseColor("#8FB08A"));
        brand.setTextSize(12);
        brand.setTypeface(null, Typeface.BOLD);
        brand.setPadding(0, 14 * dp, 0, 2 * dp);
        card.addView(brand);

        // Prayer Name
        TextView title = new TextView(this);
        title.setText("Waktu " + fPrayerName);
        title.setTextColor(Color.WHITE);
        title.setTextSize(32);
        title.setTypeface(null, Typeface.BOLD);
        title.setGravity(Gravity.CENTER);
        card.addView(title);

        // Prayer Time
        if (!fPrayerTime.isEmpty()) {
            TextView timeTv = new TextView(this);
            timeTv.setText(fPrayerTime);
            timeTv.setTextColor(Color.parseColor("#F2C97D"));
            timeTv.setTextSize(28);
            timeTv.setTypeface(null, Typeface.BOLD);
            timeTv.setPadding(0, 2 * dp, 0, 8 * dp);
            card.addView(timeTv);
        }

        // Info note
        TextView info = new TextView(this);
        info.setText("Suara adzan diputar penuh sampai selesai.\nTekan tombol di bawah untuk menghentikan atau menjeda 5 menit.");
        info.setTextColor(Color.parseColor("#C6D1C6"));
        info.setTextSize(13);
        info.setGravity(Gravity.CENTER);
        info.setPadding(0, 4 * dp, 0, 22 * dp);
        card.addView(info);

        // Action Buttons Row: HENTIKAN + JEDA 5 MENIT
        LinearLayout btnRow = new LinearLayout(this);
        btnRow.setOrientation(LinearLayout.HORIZONTAL);
        btnRow.setLayoutParams(new LinearLayout.LayoutParams(
            LinearLayout.LayoutParams.MATCH_PARENT,
            LinearLayout.LayoutParams.WRAP_CONTENT
        ));

        Button stopBtn = new Button(this);
        stopBtn.setText("■ Hentikan");
        stopBtn.setAllCaps(false);
        stopBtn.setTextColor(Color.WHITE);
        stopBtn.setTextSize(15);
        stopBtn.setTypeface(null, Typeface.BOLD);
        GradientDrawable stopBg = new GradientDrawable();
        stopBg.setColor(Color.parseColor("#B53334"));
        stopBg.setCornerRadius(14 * d);
        stopBtn.setBackground(stopBg);
        LinearLayout.LayoutParams stopLp = new LinearLayout.LayoutParams(0, 52 * dp, 1f);
        stopLp.setMargins(0, 0, 6 * dp, 0);
        stopBtn.setLayoutParams(stopLp);
        stopBtn.setOnClickListener(v -> {
            Intent stopIntent = new Intent(this, AdzanForegroundService.class);
            stopIntent.setAction(AdzanForegroundService.ACTION_STOP);
            startService(stopIntent);
            finish();
        });

        Button snoozeBtn = new Button(this);
        snoozeBtn.setText("⏱ Jeda 5 Menit");
        snoozeBtn.setAllCaps(false);
        snoozeBtn.setTextColor(Color.parseColor("#111612"));
        snoozeBtn.setTextSize(15);
        snoozeBtn.setTypeface(null, Typeface.BOLD);
        GradientDrawable snoozeBg = new GradientDrawable();
        snoozeBg.setColor(Color.parseColor("#F2C97D"));
        snoozeBg.setCornerRadius(14 * d);
        snoozeBtn.setBackground(snoozeBg);
        LinearLayout.LayoutParams snoozeLp = new LinearLayout.LayoutParams(0, 52 * dp, 1f);
        snoozeLp.setMargins(6 * dp, 0, 0, 0);
        snoozeBtn.setLayoutParams(snoozeLp);
        snoozeBtn.setOnClickListener(v -> {
            Intent snoozeIntent = new Intent(this, AdzanForegroundService.class);
            snoozeIntent.setAction(AdzanForegroundService.ACTION_SNOOZE_5M);
            snoozeIntent.putExtra(AdzanForegroundService.EXTRA_PRAYER_NAME, fPrayerName);
            snoozeIntent.putExtra(AdzanForegroundService.EXTRA_PRAYER_TIME, fPrayerTime);
            snoozeIntent.putExtra(AdzanForegroundService.EXTRA_RAW_NAME, fRawName);
            snoozeIntent.putExtra(AdzanForegroundService.EXTRA_STREAM_URL, fStreamUrl);
            startService(snoozeIntent);
            finish();
        });

        btnRow.addView(stopBtn);
        btnRow.addView(snoozeBtn);
        card.addView(btnRow);

        // Open Full App Button
        Button openAppBtn = new Button(this);
        openAppBtn.setText("Buka Aplikasi (Tetap Putar Adzan)");
        openAppBtn.setAllCaps(false);
        openAppBtn.setTextColor(Color.parseColor("#8FB08A"));
        openAppBtn.setTextSize(13);
        openAppBtn.setTypeface(null, Typeface.BOLD);
        GradientDrawable openBg = new GradientDrawable();
        openBg.setColor(Color.parseColor("#263327"));
        openBg.setCornerRadius(12 * d);
        openAppBtn.setBackground(openBg);
        LinearLayout.LayoutParams openLp = new LinearLayout.LayoutParams(
            LinearLayout.LayoutParams.MATCH_PARENT,
            44 * dp
        );
        openLp.setMargins(0, 12 * dp, 0, 0);
        openAppBtn.setLayoutParams(openLp);
        openAppBtn.setOnClickListener(v -> {
            Intent main = new Intent(this, MainActivity.class);
            main.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
            startActivity(main);
            finish();
        });
        card.addView(openAppBtn);

        root.addView(card);
        setContentView(root);
    }
}
