package ru.mymusic.app;

import android.app.*;
import android.content.Intent;
import android.os.IBinder;
import android.os.PowerManager;

/** Не даёт системе остановить музыку при выключенном экране. */
public class PlayerService extends Service {
    private PowerManager.WakeLock lock;

    @Override
    public void onCreate() {
        super.onCreate();
        getSystemService(NotificationManager.class).createNotificationChannel(
                new NotificationChannel("player", "Плеер", NotificationManager.IMPORTANCE_LOW));
        lock = getSystemService(PowerManager.class)
                .newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "mymusic:player");
        lock.acquire();
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int id) {
        PendingIntent open = PendingIntent.getActivity(this, 0,
                new Intent(this, MainActivity.class), PendingIntent.FLAG_IMMUTABLE);
        startForeground(1, new Notification.Builder(this, "player")
                .setSmallIcon(android.R.drawable.ic_media_play)
                .setContentTitle("Моя музыка")
                .setContentText("Плеер запущен")
                .setContentIntent(open)
                .build());
        return START_NOT_STICKY;
    }

    @Override
    public void onTaskRemoved(Intent root) { stopSelf(); }

    @Override
    public void onDestroy() {
        if (lock.isHeld()) lock.release();
        super.onDestroy();
    }

    @Override
    public IBinder onBind(Intent intent) { return null; }
}
