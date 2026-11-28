package ru.mymusic.app;

import android.Manifest;
import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.webkit.*;
import android.widget.Toast;
import org.json.JSONObject;
import java.io.IOException;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.util.Arrays;

public class MainActivity extends Activity {
    private static final String HOST = "appassets.androidplatform.net";
    private static final int PICK = 1, SAVE = 2;
    private WebView web;
    private ValueCallback<Uri[]> fileCallback;
    private String playlistText;
    private String sharedText;
    private boolean pageReady;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        web = new WebView(this);
        setContentView(web);
        getWindow().setStatusBarColor(0xFF0B0B14);
        getWindow().setNavigationBarColor(0xFF0B0B14);
        web.setBackgroundColor(0xFF0B0B14);
        // Кнопки системного плеера передаются в интерфейс
        PlayerService.controller = (command, seconds) -> web.post(() ->
                web.evaluateJavascript("window.nativeCmd && window.nativeCmd('" + command + "'," + seconds + ")", null));
        if (state == null) readShared(getIntent());
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        web.setRendererPriorityPolicy(WebView.RENDERER_PRIORITY_IMPORTANT, false);
        web.addJavascriptInterface(new Bridge(), "Android");

        web.setWebViewClient(new WebViewClient() {
            // Файлы приложения берутся из APK, интернет не нужен
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if (!HOST.equals(u.getHost())) return null;
                String name = u.getLastPathSegment();
                if (name == null) name = "index.html";
                String type = name.endsWith(".html") ? "text/html"
                        : name.endsWith(".js") ? "text/javascript"
                        : name.endsWith(".css") ? "text/css"
                        : name.endsWith(".png") ? "image/png" : "application/octet-stream";
                try {
                    return new WebResourceResponse(type, "UTF-8", getAssets().open(name));
                } catch (IOException e) {
                    return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found", null, null);
                }
            }
            // Внешние ссылки открываются вне приложения
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                if (HOST.equals(r.getUrl().getHost())) return false;
                try { startActivity(new Intent(Intent.ACTION_VIEW, r.getUrl())); }
                catch (Exception e) { toast("Не удалось открыть ссылку"); }
                return true;
            }
        });

        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
                if (fileCallback != null) fileCallback.onReceiveValue(null);
                fileCallback = cb;
                boolean audio = Arrays.toString(p.getAcceptTypes()).contains("audio");
                Intent i = new Intent(Intent.ACTION_OPEN_DOCUMENT)
                        .addCategory(Intent.CATEGORY_OPENABLE)
                        .setType(audio ? "audio/*" : "*/*")
                        .putExtra(Intent.EXTRA_ALLOW_MULTIPLE, audio);
                try { startActivityForResult(i, PICK); }
                catch (Exception e) { fileCallback = null; return false; }
                return true;
            }
        });

        if (Build.VERSION.SDK_INT >= 33)
            requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, 0);
        web.loadUrl("https://" + HOST + "/index.html");
    }

    // «Поделиться» из Spotify или SoundCloud
    private void readShared(Intent intent) {
        if (intent == null || !Intent.ACTION_SEND.equals(intent.getAction())) return;
        if ((intent.getFlags() & Intent.FLAG_ACTIVITY_LAUNCHED_FROM_HISTORY) != 0) return;
        sharedText = intent.getStringExtra(Intent.EXTRA_TEXT);
    }

    private void deliverShared() {
        if (!pageReady || sharedText == null) return;
        web.evaluateJavascript("window.receiveShared(" + JSONObject.quote(sharedText) + ")", null);
        sharedText = null;
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        readShared(intent);
        deliverShared();
    }

    @Override
    protected void onActivityResult(int request, int result, Intent data) {
        if (request == PICK && fileCallback != null) {
            Uri[] uris = null;
            if (result == RESULT_OK && data != null) {
                if (data.getClipData() != null) {
                    uris = new Uri[data.getClipData().getItemCount()];
                    for (int i = 0; i < uris.length; i++) uris[i] = data.getClipData().getItemAt(i).getUri();
                } else if (data.getData() != null) uris = new Uri[]{data.getData()};
            }
            fileCallback.onReceiveValue(uris);
            fileCallback = null;
        } else if (request == SAVE && result == RESULT_OK && data != null && playlistText != null) {
            try (OutputStream out = getContentResolver().openOutputStream(data.getData())) {
                out.write(playlistText.getBytes(StandardCharsets.UTF_8));
                toast("Плейлист сохранён. Отправьте этот файл другу.");
            } catch (Exception e) { toast("Не удалось сохранить плейлист"); }
        }
    }

    private void toast(String text) { Toast.makeText(this, text, Toast.LENGTH_LONG).show(); }

    private class Bridge {
        @JavascriptInterface
        public void ready() {
            runOnUiThread(() -> { pageReady = true; deliverShared(); });
        }
        @JavascriptInterface
        public void update(String title, String subtitle, boolean playing, double position, double duration) {
            runOnUiThread(() -> {
                PlayerService.title = title;
                PlayerService.subtitle = subtitle;
                PlayerService.playing = playing;
                PlayerService.positionMs = (long) (position * 1000);
                PlayerService.durationMs = (long) (duration * 1000);
                if (PlayerService.instance != null) PlayerService.instance.refresh();
                else if (playing) {
                    try { startForegroundService(new Intent(MainActivity.this, PlayerService.class)); }
                    catch (Exception ignored) { }
                }
            });
        }
        @JavascriptInterface
        public void stop() {
            runOnUiThread(() -> stopService(new Intent(MainActivity.this, PlayerService.class)));
        }
        @JavascriptInterface
        public void savePlaylist(String text) {
            runOnUiThread(() -> {
                playlistText = text;
                startActivityForResult(new Intent(Intent.ACTION_CREATE_DOCUMENT)
                        .addCategory(Intent.CATEGORY_OPENABLE).setType("text/plain")
                        .putExtra(Intent.EXTRA_TITLE, "playlist.txt"), SAVE);
            });
        }
    }

    // Кнопка «Назад» сворачивает приложение, музыка продолжает играть
    @Override
    public void onBackPressed() { moveTaskToBack(true); }

    @Override
    protected void onDestroy() {
        PlayerService.controller = null;
        stopService(new Intent(this, PlayerService.class));
        web.destroy();
        super.onDestroy();
    }
}
