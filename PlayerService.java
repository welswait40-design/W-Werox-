package ru.mymusic.app;

import android.app.*;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.drawable.Icon;
import android.media.AudioManager;
import android.media.MediaMetadata;
import android.media.session.MediaSession;
import android.media.session.PlaybackState;
import android.os.IBinder;
import android.os.PowerManager;

/** Фоновая игра и системный плеер: шторка уведомлений и экран блокировки. */
public class PlayerService extends Service {
    interface Controller { void command(String name, double seconds); }

    static Controller controller;
    static PlayerService instance;
    static String title = "W-Werox";
    static String subtitle = "";
    static boolean playing;
    static long positionMs;
    static long durationMs;
    static float speed = 1f;
    static boolean english = true;
    static Bitmap cover;
    static boolean loop;

    // Обложка песни, а если её нет, значок приложения
    private Bitmap art() { return cover != null ? cover : BitmapFactory.decodeResource(getResources(), R.drawable.icon); }

    private static String t(String en, String ru) { return english ? en : ru; }

    private MediaSession session;
    private PowerManager.WakeLock lock;

    // Наушники отключились: ставим на паузу
    private final BroadcastReceiver noisy = new BroadcastReceiver() {
        @Override
        public void onReceive(Context context, Intent intent) { send("pause", 0); }
    };

    private static void send(String name, double seconds) {
        if (controller != null) controller.command(name, seconds);
    }

    @Override
    public void onCreate() {
        super.onCreate();
        instance = this;
        getSystemService(NotificationManager.class).createNotificationChannel(
                new NotificationChannel("player", t("Player", "Плеер"), NotificationManager.IMPORTANCE_LOW));
        lock = getSystemService(PowerManager.class)
                .newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "wwerox:player");
        lock.setReferenceCounted(false);
        session = new MediaSession(this, "W-Werox");
        session.setCallback(new MediaSession.Callback() {
            @Override public void onPlay() { send("play", 0); }
            @Override public void onPause() { send("pause", 0); }
            @Override public void onSkipToNext() { send("next", 0); }
            @Override public void onSkipToPrevious() { send("prev", 0); }
            @Override public void onSeekTo(long ms) { send("seek", ms / 1000.0); }
            @Override public void onCustomAction(String action, android.os.Bundle extras) {
                if ("loop".equals(action)) send("loop", 0);
            }
        });
        session.setActive(true);
        registerReceiver(noisy, new IntentFilter(AudioManager.ACTION_AUDIO_BECOMING_NOISY));
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int id) {
        String action = intent == null ? null : intent.getAction();
        startForeground(1, buildNotification());
        refresh();
        if (action != null) send(action, 0);
        return START_NOT_STICKY;
    }

    void refresh() {
        session.setMetadata(new MediaMetadata.Builder()
                .putString(MediaMetadata.METADATA_KEY_TITLE, title)
                .putString(MediaMetadata.METADATA_KEY_ARTIST, subtitle)
                .putLong(MediaMetadata.METADATA_KEY_DURATION, durationMs)
                .putBitmap(MediaMetadata.METADATA_KEY_ALBUM_ART, art())
                .build());
        session.setPlaybackState(new PlaybackState.Builder()
                .setActions(PlaybackState.ACTION_PLAY | PlaybackState.ACTION_PAUSE
                        | PlaybackState.ACTION_PLAY_PAUSE | PlaybackState.ACTION_SKIP_TO_NEXT
                        | PlaybackState.ACTION_SKIP_TO_PREVIOUS | PlaybackState.ACTION_SEEK_TO)
                .addCustomAction(new PlaybackState.CustomAction.Builder("loop", loopLabel(), loopIcon()).build())
                .setState(playing ? PlaybackState.STATE_PLAYING : PlaybackState.STATE_PAUSED,
                        positionMs, playing ? speed : 0f)
                .build());
        // Процессор не должен засыпать только пока играет музыка
        if (playing) lock.acquire();
        else if (lock.isHeld()) lock.release();
        getSystemService(NotificationManager.class).notify(1, buildNotification());
    }

    private Notification.Action button(int icon, String label, String action) {
        PendingIntent pi = PendingIntent.getService(this, action.hashCode(),
                new Intent(this, PlayerService.class).setAction(action),
                PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
        return new Notification.Action.Builder(Icon.createWithResource(this, icon), label, pi).build();
    }

    // Разные значки: песня по кругу включена или нет
    private int loopIcon() { return loop ? android.R.drawable.ic_popup_sync : android.R.drawable.ic_menu_rotate; }
    private String loopLabel() { return loop ? t("Loop is on", "Повтор включён") : t("Loop song", "Повтор песни"); }

    private Notification buildNotification() {
        PendingIntent open = PendingIntent.getActivity(this, 0,
                new Intent(this, MainActivity.class), PendingIntent.FLAG_IMMUTABLE);
        return new Notification.Builder(this, "player")
                .setSmallIcon(android.R.drawable.ic_media_play)
                .setLargeIcon(art())
                .setContentTitle(title)
                .setContentText(subtitle)
                .setContentIntent(open)
                .setOnlyAlertOnce(true)
                .setOngoing(playing)
                .setVisibility(Notification.VISIBILITY_PUBLIC)
                .addAction(button(android.R.drawable.ic_media_previous, t("Previous", "Назад"), "prev"))
                .addAction(playing
                        ? button(android.R.drawable.ic_media_pause, t("Pause", "Пауза"), "pause")
                        : button(android.R.drawable.ic_media_play, t("Play", "Играть"), "play"))
                .addAction(button(android.R.drawable.ic_media_next, t("Next", "Дальше"), "next"))
                .addAction(button(loopIcon(), loopLabel(), "loop"))
                .setStyle(new Notification.MediaStyle()
                        .setMediaSession(session.getSessionToken())
                        .setShowActionsInCompactView(0, 1, 2))
                .build();
    }

    @Override
    public void onTaskRemoved(Intent root) { stopSelf(); }

    @Override
    public void onDestroy() {
        instance = null;
        unregisterReceiver(noisy);
        session.release();
        if (lock.isHeld()) lock.release();
        super.onDestroy();
    }

    @Override
    public IBinder onBind(Intent intent) { return null; }
}
