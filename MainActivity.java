package ru.mymusic.app;

import android.Manifest;
import android.app.Activity;
import android.content.ContentUris;
import android.content.ClipData;
import android.content.ContentProvider;
import android.content.ContentValues;
import android.database.MatrixCursor;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.os.ParcelFileDescriptor;
import android.os.Parcelable;
import android.provider.OpenableColumns;
import android.util.Base64;
import java.io.FileNotFoundException;
import java.util.ArrayList;
import android.content.pm.PackageManager;
import android.database.Cursor;
import android.provider.MediaStore;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.webkit.*;
import android.widget.Toast;
import org.json.JSONArray;
import org.json.JSONObject;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.util.Arrays;
import java.util.Locale;

public class MainActivity extends Activity {
    private static final String HOST = "appassets.androidplatform.net";
    private static final int PICK = 1, SAVE = 2, AUDIO = 7;
    private WebView web;
    private ValueCallback<Uri[]> fileCallback;
    private String playlistText;
    private String sharedText;
    private boolean pageReady;
    private OutputStream shareOut;
    private File shareFile;
    private final ArrayList<File> shareFiles = new ArrayList<>();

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
                if ("/download/file".equals(u.getPath())) {
                    try { return new WebResourceResponse("application/octet-stream", null, new FileInputStream(downloadFile())); }
                    catch (IOException e) { return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found", null, null); }
                }
                if (u.getPath() != null && u.getPath().startsWith("/media/")) return songResponse(u.getLastPathSegment());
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
                catch (Exception e) { toast(tr("Could not open the link", "Не удалось открыть ссылку")); }
                return true;
            }
        });

        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
                if (fileCallback != null) fileCallback.onReceiveValue(null);
                fileCallback = cb;
                String accept = Arrays.toString(p.getAcceptTypes());
                boolean audio = accept.contains("audio");
                boolean video = accept.contains("video");
                Intent i = new Intent(Intent.ACTION_OPEN_DOCUMENT)
                        .addCategory(Intent.CATEGORY_OPENABLE)
                        .setType(video ? "*/*" : audio ? "audio/*" : accept.contains("image") ? "image/*" : "*/*")
                        .putExtra(Intent.EXTRA_ALLOW_MULTIPLE, audio);
                if (video) i.putExtra(Intent.EXTRA_MIME_TYPES, new String[]{"video/*", "audio/*"});
                try { startActivityForResult(i, PICK); }
                catch (Exception e) { fileCallback = null; return false; }
                return true;
            }

            // Микрофон для распознавания: только для страниц самого приложения
            @Override
            public void onPermissionRequest(PermissionRequest request) {
                runOnUiThread(() -> {
                    if (!HOST.equals(request.getOrigin().getHost())
                            || !Arrays.asList(request.getResources()).contains(PermissionRequest.RESOURCE_AUDIO_CAPTURE)) {
                        request.deny();
                    } else if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED) {
                        request.grant(new String[]{PermissionRequest.RESOURCE_AUDIO_CAPTURE});
                    } else {
                        if (micRequest != null) micRequest.deny();
                        micRequest = request;
                        requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, MIC);
                    }
                });
            }

            @Override
            public void onPermissionRequestCanceled(PermissionRequest request) {
                if (micRequest == request) micRequest = null;
            }
        });

        if (Build.VERSION.SDK_INT >= 33)
            requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, 0);
        web.loadUrl("https://" + HOST + "/index.html");
    }

    private static String tr(String en, String ru) { return PlayerService.english ? en : ru; }

    private static final int MIC = 71;
    private PermissionRequest micRequest;

    // Запросы только к двум сервисам: распознавание AudD и поиск Jamendo
    private String callService(String address, String fieldsJson, String fileBase64) throws Exception {
        boolean upload = !fileBase64.isEmpty();
        if (upload ? !address.equals("https://api.audd.io/") : !address.startsWith("https://api.jamendo.com/v3.0/tracks/?"))
            throw new IOException("Address is not allowed");
        HttpURLConnection c = (HttpURLConnection) new URL(address).openConnection();
        c.setInstanceFollowRedirects(false);
        c.setConnectTimeout(15000);
        c.setReadTimeout(30000);
        try {
            if (upload) {
                String edge = "wwerox" + System.nanoTime();
                c.setDoOutput(true);
                c.setRequestMethod("POST");
                c.setRequestProperty("Content-Type", "multipart/form-data; boundary=" + edge);
                JSONObject fields = new JSONObject(fieldsJson);
                try (OutputStream out = c.getOutputStream()) {
                    for (java.util.Iterator<String> it = fields.keys(); it.hasNext(); ) {
                        String key = it.next();
                        out.write(("--" + edge + "\r\nContent-Disposition: form-data; name=\"" + key + "\"\r\n\r\n"
                                + fields.getString(key) + "\r\n").getBytes("UTF-8"));
                    }
                    out.write(("--" + edge + "\r\nContent-Disposition: form-data; name=\"file\"; filename=\"clip.wav\"\r\n"
                            + "Content-Type: audio/wav\r\n\r\n").getBytes("UTF-8"));
                    out.write(Base64.decode(fileBase64, Base64.DEFAULT));
                    out.write(("\r\n--" + edge + "--\r\n").getBytes("UTF-8"));
                }
            }
            int code = c.getResponseCode();
            InputStream stream = code < 400 ? c.getInputStream() : c.getErrorStream();
            if (stream == null) throw new IOException("Empty answer");
            try (InputStream in = stream) {
                java.io.ByteArrayOutputStream body = new java.io.ByteArrayOutputStream();
                byte[] buffer = new byte[16384];
                for (int n; (n = in.read(buffer)) != -1; ) {
                    if (body.size() + n > 2 * 1024 * 1024) throw new IOException("Answer is too large");
                    body.write(buffer, 0, n);
                }
                return body.toString("UTF-8");
            }
        } finally { c.disconnect(); }
    }

    private File downloadFile() { return new File(getCacheDir(), "download.tmp"); }

    // Только обычные аудиофайлы. Адреса музыкальных сервисов запрещены, в том числе после переадресации
    private static boolean isServiceHost(String host) {
        String h = host.toLowerCase(Locale.ROOT).replaceAll("\\.$", "");
        for (String d : new String[]{"spotify.com", "spotify.link", "scdn.co", "spotifycdn.com", "soundcloud.com",
                "sndcdn.com", "youtube.com", "youtu.be", "googlevideo.com"})
            if (h.equals(d) || h.endsWith("." + d)) return true;
        return false;
    }

    private String fetchAudio(String address) throws Exception {
        URL url = new URL(address);
        for (int hop = 0; hop < 6; hop++) {
            if (!"https".equals(url.getProtocol())) throw new IOException(tr("A secure https:// link is required", "Нужна защищённая ссылка https://"));
            if (isServiceHost(url.getHost())) throw new IOException(tr("Downloading from this service is not supported.", "Из этого сервиса скачивать нельзя."));
            HttpURLConnection c = (HttpURLConnection) url.openConnection();
            c.setInstanceFollowRedirects(false);
            c.setConnectTimeout(15000);
            c.setReadTimeout(30000);
            try {
                int code = c.getResponseCode();
                if (code >= 300 && code < 400) {
                    String next = c.getHeaderField("Location");
                    if (next == null) throw new IOException(tr("The site did not return the file.", "Сайт не отдал файл."));
                    url = new URL(url, next);
                    continue;
                }
                if (code != 200) throw new IOException(tr("The site returned error ", "Сайт ответил ошибкой ") + code);
                String type = c.getContentType() == null ? "" : c.getContentType().split(";")[0].trim().toLowerCase(Locale.ROOT);
                boolean audioName = url.getPath().toLowerCase(Locale.ROOT).matches(".*\\.(mp3|m4a|aac|ogg|flac|wav|opus)$");
                if (!type.startsWith("audio/") && !type.equals("application/ogg")
                        && !(type.equals("application/octet-stream") && audioName))
                    throw new IOException(tr("This is not an audio file. A direct file link is required.", "По ссылке не аудиофайл. Нужна прямая ссылка на сам файл."));
                if (type.contains("mpegurl")) throw new IOException(tr("This is a stream playlist, not an audio file.", "Это плейлист потока, а не аудиофайл."));
                long total = 0;
                try (InputStream in = c.getInputStream(); OutputStream out = new FileOutputStream(downloadFile())) {
                    byte[] buffer = new byte[65536];
                    for (int n; (n = in.read(buffer)) != -1; ) {
                        total += n;
                        if (total > 100L * 1024 * 1024) throw new IOException(tr("The file is larger than 100 MB.", "Файл больше 100 МБ."));
                        out.write(buffer, 0, n);
                    }
                }
                return type + "|" + url.getHost();
            } finally { c.disconnect(); }
        }
        throw new IOException(tr("Too many redirects.", "Слишком много переадресаций."));
    }

    private void downloadResult(boolean ok, String info) {
        runOnUiThread(() -> web.evaluateJavascript(
                "window.downloadDone(" + ok + "," + JSONObject.quote(info) + ")", null));
    }

    // «Поделиться» из Spotify, SoundCloud или YouTube Music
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
                toast(tr("File saved.", "Файл сохранён."));
            } catch (Exception e) { toast(tr("Could not save the file", "Не удалось сохранить файл")); }
        }
    }

    // Поиск ранее добавленных песен: только чтение и только после разрешения пользователя
    private static String audioPermission() {
        return Build.VERSION.SDK_INT >= 33 ? Manifest.permission.READ_MEDIA_AUDIO : Manifest.permission.READ_EXTERNAL_STORAGE;
    }

    private boolean canReadAudio() {
        return checkSelfPermission(audioPermission()) == PackageManager.PERMISSION_GRANTED;
    }

    @Override
    public void onRequestPermissionsResult(int request, String[] permissions, int[] results) {
        super.onRequestPermissionsResult(request, permissions, results);
        if (request == MIC) {
            if (micRequest == null) return;
            if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED)
                micRequest.grant(new String[]{PermissionRequest.RESOURCE_AUDIO_CAPTURE});
            else micRequest.deny();
            micRequest = null;
            return;
        }
        if (request != AUDIO) return;
        if (canReadAudio()) listSongs();
        else songsFound(false, "[]");
    }

    private void listSongs() {
        new Thread(() -> {
            JSONArray songs = new JSONArray();
            String[] columns = {MediaStore.Audio.Media._ID, MediaStore.Audio.Media.DISPLAY_NAME};
            try (Cursor c = getContentResolver().query(MediaStore.Audio.Media.EXTERNAL_CONTENT_URI, columns, null, null, null)) {
                while (c != null && c.moveToNext()) {
                    String file = c.getString(1);
                    if (file != null) songs.put(new JSONArray().put(c.getLong(0)).put(file));
                }
            } catch (Exception e) {
                songsFound(false, "[]");
                return;
            }
            songsFound(true, songs.toString());
        }).start();
    }

    private void songsFound(boolean ok, String list) {
        runOnUiThread(() -> web.evaluateJavascript(
                "window.songsFound(" + ok + "," + JSONObject.quote(list) + ")", null));
    }

    private WebResourceResponse songResponse(String id) {
        try {
            if (!canReadAudio()) throw new IOException("no permission");
            Uri song = ContentUris.withAppendedId(MediaStore.Audio.Media.EXTERNAL_CONTENT_URI, Long.parseLong(id));
            String type = getContentResolver().getType(song);
            InputStream in = getContentResolver().openInputStream(song);
            return new WebResourceResponse(type == null ? "audio/mpeg" : type, null, in);
        } catch (Exception e) {
            return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found", null, null);
        }
    }

    // Отправка песен через системное меню «Поделиться». Копии лежат во временной папке приложения
    private static File shareDir(android.content.Context context) { return new File(context.getCacheDir(), "share"); }

    private static String mimeOf(String name) {
        String n = name.toLowerCase(Locale.ROOT);
        if (n.endsWith(".txt")) return "text/plain";
        if (n.endsWith(".mp3")) return "audio/mpeg";
        if (n.endsWith(".m4a")) return "audio/mp4";
        if (n.endsWith(".flac")) return "audio/flac";
        if (n.endsWith(".ogg")) return "audio/ogg";
        if (n.endsWith(".wav")) return "audio/wav";
        if (n.endsWith(".aac")) return "audio/aac";
        if (n.endsWith(".webm")) return "audio/webm";
        return "application/octet-stream";
    }

    private void sendShared() {
        if (shareFiles.isEmpty()) return;
        ArrayList<Parcelable> uris = new ArrayList<>();
        ClipData clip = null;
        for (File f : shareFiles) {
            Uri u = new Uri.Builder().scheme("content").authority(getPackageName() + ".share").appendPath(f.getName()).build();
            uris.add(u);
            if (clip == null) clip = ClipData.newRawUri("", u);
            else clip.addItem(new ClipData.Item(u));
        }
        boolean one = uris.size() == 1;
        Intent send = new Intent(one ? Intent.ACTION_SEND : Intent.ACTION_SEND_MULTIPLE)
                .setType(one ? mimeOf(shareFiles.get(0).getName()) : "*/*");
        if (one) send.putExtra(Intent.EXTRA_STREAM, uris.get(0));
        else send.putParcelableArrayListExtra(Intent.EXTRA_STREAM, uris);
        send.setClipData(clip);
        send.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
        Intent chooser = Intent.createChooser(send, tr("Send", "Отправить"));
        chooser.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
        try { startActivity(chooser); }
        catch (Exception e) { toast(tr("Could not send the files", "Не удалось отправить файлы")); }
    }

    // Только чтение и только файлы из временной папки, доступ выдаётся тому, кому пользователь отправил
    public static class ShareProvider extends ContentProvider {
        private File find(Uri uri) throws FileNotFoundException {
            String name = uri.getLastPathSegment();
            if (name == null || name.contains("/") || name.startsWith(".")) throw new FileNotFoundException();
            File f = new File(shareDir(getContext()), name);
            if (!f.isFile()) throw new FileNotFoundException();
            return f;
        }
        @Override public boolean onCreate() { return true; }
        @Override public ParcelFileDescriptor openFile(Uri uri, String mode) throws FileNotFoundException {
            if (!"r".equals(mode)) throw new FileNotFoundException("read only");
            return ParcelFileDescriptor.open(find(uri), ParcelFileDescriptor.MODE_READ_ONLY);
        }
        @Override public String getType(Uri uri) {
            String name = uri.getLastPathSegment();
            return name == null ? "application/octet-stream" : mimeOf(name);
        }
        @Override public Cursor query(Uri uri, String[] projection, String selection, String[] args, String order) {
            String[] columns = projection != null ? projection : new String[]{OpenableColumns.DISPLAY_NAME, OpenableColumns.SIZE};
            MatrixCursor cursor = new MatrixCursor(columns);
            try {
                File f = find(uri);
                Object[] row = new Object[columns.length];
                for (int i = 0; i < columns.length; i++)
                    row[i] = OpenableColumns.DISPLAY_NAME.equals(columns[i]) ? f.getName()
                            : OpenableColumns.SIZE.equals(columns[i]) ? (Object) f.length() : null;
                cursor.addRow(row);
            } catch (FileNotFoundException ignored) { }
            return cursor;
        }
        @Override public Uri insert(Uri uri, ContentValues values) { return null; }
        @Override public int delete(Uri uri, String selection, String[] args) { return 0; }
        @Override public int update(Uri uri, ContentValues values, String selection, String[] args) { return 0; }
    }

    private void toast(String text) { Toast.makeText(this, text, Toast.LENGTH_LONG).show(); }

    private class Bridge {
        @JavascriptInterface
        public void download(String address) {
            new Thread(() -> {
                try { downloadResult(true, fetchAudio(address)); }
                catch (Exception e) {
                    downloadFile().delete();
                    boolean ours = e.getClass() == IOException.class && e.getMessage() != null;
                    downloadResult(false, ours ? e.getMessage() : tr("Download failed. Check the link and your connection.", "Не удалось скачать. Проверьте ссылку и интернет."));
                }
            }).start();
        }
        @JavascriptInterface
        public void apiRequest(int id, String address, String fields, String file) {
            new Thread(() -> {
                String answer = "";
                boolean ok = false;
                try { answer = callService(address, fields, file); ok = true; }
                catch (Exception ignored) { }
                final String script = "window.apiDone(" + id + "," + ok + "," + JSONObject.quote(answer) + ")";
                runOnUiThread(() -> web.evaluateJavascript(script, null));
            }).start();
        }
        @JavascriptInterface
        public void findSongs() {
            runOnUiThread(() -> {
                if (canReadAudio()) listSongs();
                else requestPermissions(new String[]{audioPermission()}, AUDIO);
            });
        }
        @JavascriptInterface
        public boolean shareBegin(String name, boolean first) {
            try {
                if (shareOut != null) { shareOut.close(); shareOut = null; }
                File dir = shareDir(MainActivity.this);
                if (first) {
                    File[] old = dir.listFiles();
                    if (old != null) for (File f : old) f.delete();
                    shareFiles.clear();
                }
                if (!dir.isDirectory() && !dir.mkdirs()) return false;
                String safe = new File(name).getName();
                if (safe.isEmpty() || safe.startsWith(".")) return false;
                shareFile = new File(dir, safe);
                shareOut = new FileOutputStream(shareFile);
                return true;
            } catch (Exception e) { return false; }
        }
        @JavascriptInterface
        public boolean shareChunk(String data) {
            try { shareOut.write(Base64.decode(data, Base64.DEFAULT)); return true; }
            catch (Exception e) { return false; }
        }
        @JavascriptInterface
        public boolean shareEnd() {
            try { shareOut.close(); shareOut = null; shareFiles.add(shareFile); return true; }
            catch (Exception e) { return false; }
        }
        @JavascriptInterface
        public void shareSend() { runOnUiThread(() -> sendShared()); }
        @JavascriptInterface
        public void setCover(String data) {
            Bitmap picture = null;
            try {
                if (data != null && !data.isEmpty()) {
                    byte[] bytes = Base64.decode(data.substring(data.indexOf(',') + 1), Base64.DEFAULT);
                    picture = BitmapFactory.decodeByteArray(bytes, 0, bytes.length);
                }
            } catch (Exception ignored) { }
            final Bitmap result = picture;
            runOnUiThread(() -> PlayerService.cover = result);
        }
        @JavascriptInterface
        public void downloadSaved() { downloadFile().delete(); }
        @JavascriptInterface
        public void setLanguage(String language) { PlayerService.english = !"ru".equals(language); }
        @JavascriptInterface
        public void setTheme(boolean light) {
            runOnUiThread(() -> {
                int color = light ? 0xFFF6F4FC : 0xFF0B0B14;
                getWindow().setStatusBarColor(color);
                getWindow().setNavigationBarColor(color);
                int flags = light ? View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR : 0;
                getWindow().getDecorView().setSystemUiVisibility(flags);
                web.setBackgroundColor(color);
            });
        }
        @JavascriptInterface
        public void setLoop(boolean loop) { runOnUiThread(() -> PlayerService.loop = loop); }
        @JavascriptInterface
        public void setSpeed(float speed) { PlayerService.speed = speed; }
        @JavascriptInterface
        public void saveFile(String name, String text) {
            runOnUiThread(() -> {
                playlistText = text;
                startActivityForResult(new Intent(Intent.ACTION_CREATE_DOCUMENT)
                        .addCategory(Intent.CATEGORY_OPENABLE).setType("text/plain")
                        .putExtra(Intent.EXTRA_TITLE, name), SAVE);
            });
        }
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
