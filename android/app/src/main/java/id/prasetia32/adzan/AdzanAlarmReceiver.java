package id.prasetia32.adzan;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

import androidx.core.content.ContextCompat;

public class AdzanAlarmReceiver extends BroadcastReceiver {

    @Override
    public void onReceive(Context context, Intent intent) {
        if (intent == null) return;

        Intent serviceIntent = new Intent(context, AdzanForegroundService.class);
        serviceIntent.setAction(AdzanForegroundService.ACTION_START);
        serviceIntent.putExtra(
            AdzanForegroundService.EXTRA_PRAYER_NAME,
            intent.getStringExtra(AdzanForegroundService.EXTRA_PRAYER_NAME)
        );
        serviceIntent.putExtra(
            AdzanForegroundService.EXTRA_PRAYER_TIME,
            intent.getStringExtra(AdzanForegroundService.EXTRA_PRAYER_TIME)
        );
        serviceIntent.putExtra(
            AdzanForegroundService.EXTRA_RAW_NAME,
            intent.getStringExtra(AdzanForegroundService.EXTRA_RAW_NAME)
        );
        serviceIntent.putExtra(
            AdzanForegroundService.EXTRA_STREAM_URL,
            intent.getStringExtra(AdzanForegroundService.EXTRA_STREAM_URL)
        );
        serviceIntent.putExtra(
            AdzanForegroundService.EXTRA_MODE,
            intent.getStringExtra(AdzanForegroundService.EXTRA_MODE)
        );

        ContextCompat.startForegroundService(context, serviceIntent);
    }
}
