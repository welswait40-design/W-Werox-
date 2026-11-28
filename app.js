'use strict';
const $ = id => document.getElementById(id);
const audio = $('audio');
/* ---------- Настройки и перевод ---------- */
const prefs = (() => { try { return JSON.parse(localStorage.getItem('wwerox')) || {}; } catch { return {}; } })();
const savePrefs = () => { try { localStorage.setItem('wwerox', JSON.stringify(prefs)); } catch {} };
let lang = prefs.lang === 'ru' ? 'ru' : 'en';
const EN = {
 "Канал W-NEXUS": "W-NEXUS channel",
 "Открыть в Telegram": "Open in Telegram",
 "Твоя музыка. Твой вайб.": "Your music. Your vibe.",
 "+ Музыка": "+ Music",
 "+ Ссылка": "+ Link",
 "⬇︎ Скачать файл по ссылке": "⬇︎ Download file by link",
 "Фильтр по библиотеке": "Filter your library",
 "Для вас": "For you",
 "▶︎ Умный микс": "▶︎ Smart mix",
 "Поиск песен": "Find songs",
 "Исполнитель или название": "Artist or title",
 "Искать в Spotify": "Search Spotify",
 "Искать в SoundCloud": "Search SoundCloud",
 "Искать в YouTube Music": "Search YouTube Music",
 "Результаты откроются в сервисе. Чтобы сохранить трек, нажмите там «Поделиться» и выберите W-Werox. Нужны интернет и доступ к сервису.": "Results open in the service. To save a track, tap Share there and choose W-Werox. Requires internet and access to the service.",
 "В вашей библиотеке": "In your library",
 "+ Плейлист": "+ Playlist",
 "Импорт": "Import",
 "▶︎ Слушать": "▶︎ Play",
 "Поделиться": "Share",
 "Удалить": "Delete",
 "Музыка": "Music",
 "Поиск": "Search",
 "Плейлисты": "Playlists",
 "Настройки": "Settings",
 "Перемешать": "Shuffle",
 "Повтор": "Repeat",
 "Добавить в…": "Add to…",
 "Только в библиотеку": "Library only",
 "Закрыть": "Close",
 "Профиль": "Profile",
 "Изменить фото": "Change photo",
 "Ваш ник": "Your nickname",
 "Профиль хранится только на этом телефоне": "The profile is stored only on this phone",
 "Оформление": "Appearance",
 "Светлая тема": "Light theme",
 "Цвет акцента": "Accent color",
 "Язык": "Language",
 "Плеер": "Player",
 "Таймер сна": "Sleep timer",
 "Выключен": "Off",
 "15 минут": "15 minutes",
 "30 минут": "30 minutes",
 "60 минут": "60 minutes",
 "В конце трека": "End of track",
 "Скорость": "Speed",
 "Статистика": "Statistics",
 "Резервная копия": "Backup",
 "Сохранить копию": "Save backup",
 "Восстановить": "Restore",
 "В копии: плейлисты, лайки, жанры, прослушивания и ссылки. Аудиофайлы и профиль не входят.": "Includes playlists, likes, genres, play counts and links. Audio files and profile are not included.",
 "О приложении": "About",
 "Сортировка": "Sort",
 "Сначала новые": "Newest first",
 "По названию": "By title",
 "Чаще слушаю": "Most played",
 "♥ Слушать любимое": "♥ Play favorites",
 "Файл с телефона": "File from phone",
 "Не удалось сохранить файлов: {0}. Проверьте свободное место.": "Could not save {0} file(s). Check free space.",
 "Поп": "Pop",
 "Рэп и хип-хоп": "Rap & Hip-Hop",
 "Рок": "Rock",
 "Метал": "Metal",
 "Электроника": "Electronic",
 "Инди": "Indie",
 "Фонк": "Phonk",
 "Джаз": "Jazz",
 "Классика": "Classical",
 "Шансон": "Chanson",
 "Другое": "Other",
 "Без жанра": "No genre",
 "R&B": "R&B",
 "вам понравилось": "you liked it",
 "часто слушаете": "you play it often",
 "знакомый исполнитель": "familiar artist",
 "ваш жанр": "your genre",
 "можно попробовать": "worth a try",
 "Жанр": "Genre",
 "Исполнитель - название:": "Artist - title:",
 "Удалить «{0}»?": "Delete “{0}”?",
 "Здесь нет треков с аудиофайлами.": "There are no tracks with audio files here.",
 "Для этого нужен интернет.": "This needs an internet connection.",
 "Добавьте файл с таким же названием, и он привяжется автоматически.": "Add a file with the same name and it will be linked automatically.",
 "из {0}": "from {0}",
 "Из {0}": "From {0}",
 "нет файла": "file missing",
 "Скачано с {0}": "Downloaded from {0}",
 "Выбрать жанр": "Set genre",
 "Переименовать": "Rename",
 "Добавить в плейлист": "Add to playlist",
 "Удалить из библиотеки": "Delete from library",
 "Играть следующим": "Play next",
 "Трек будет следующим": "Playing next",
 "Сначала создайте плейлист на вкладке «Плейлисты».": "First create a playlist on the Playlists tab.",
 "Куда добавить?": "Add where?",
 "Добавлено в плейлист": "Added to playlist",
 "Все": "All",
 "Ничего не найдено": "Nothing found",
 "Здесь пока тихо. Нажмите «+ Музыка».": "It is quiet here. Tap “+ Music”.",
 "Ваши жанры: ": "Your genres: ",
 "Ставьте ♥, слушайте музыку и указывайте жанры, чтобы подборка подстроилась под вас.": "Like tracks, listen and set genres to shape your picks.",
 "Сначала добавьте музыку в библиотеку.": "Add music to your library first.",
 "Треков: {0}": "Tracks: {0}",
 "Создайте первый плейлист.": "Create your first playlist.",
 "Убрать из плейлиста": "Remove from playlist",
 "Введите название или исполнителя": "Enter a title or artist",
 "Добавьте аудиофайлы в библиотеку.": "Add audio files to your library.",
 "Добавлено в «{0}»": "Added to “{0}”",
 "+  Новый плейлист": "+  New playlist",
 "Название плейлиста:": "Playlist name:",
 "Подождите, файл ещё скачивается": "Please wait, still downloading",
 "Прямая ссылка на аудиофайл, который вам разрешено скачать (https://…/song.mp3):": "Direct link to an audio file you are allowed to download (https://…/song.mp3):",
 "Это не ссылка.": "This is not a link.",
 "Нужна ссылка, начинающаяся с https://": "The link must start with https://",
 "Из Spotify, SoundCloud и YouTube Music скачивать нельзя. Такую ссылку можно сохранить кнопкой «+ Ссылка».": "Downloading from Spotify, SoundCloud and YouTube Music is not supported. You can save the link with “+ Link”.",
 "Скачивание работает только в приложении.": "Downloading works only in the app.",
 "Трек": "Track",
 "Скачиваю…": "Downloading…",
 "Не удалось сохранить скачанный файл.": "Could not save the downloaded file.",
 "Ссылка на Spotify, SoundCloud или YouTube Music:": "Spotify, SoundCloud or YouTube Music link:",
 "Нужна ссылка Spotify, SoundCloud или YouTube Music, начинающаяся с https://": "Enter a Spotify, SoundCloud or YouTube Music link starting with https://",
 "Поддерживаются ссылки Spotify, SoundCloud и YouTube Music": "Spotify, SoundCloud and YouTube Music links are supported",
 "Трек из {0}": "Track from {0}",
 "Удалить плейлист? Треки останутся в библиотеке.": "Delete this playlist? Tracks stay in your library.",
 "Не получилось прочитать файл плейлиста.": "Could not read the playlist file.",
 "Не удалось открыть хранилище. Откройте приложение не в режиме инкогнито.": "Could not open storage.",
 "Треков": "Tracks",
 "Лайков": "Likes",
 "Прослушиваний": "Plays",
 "Копия восстановлена. Треков обновлено: {0}": "Backup restored. Tracks updated: {0}",
 "Не получилось прочитать копию.": "Could not read the backup.",
 "Таймер сна включён": "Sleep timer is on",
 "Таймер выключил музыку": "Sleep timer paused the music",
 "Не удалось открыть фото.": "Could not open the photo.",
 "Любимых треков с файлами пока нет.": "No favorite tracks with files yet."
};
const tr = (key, ...v) => ((lang === 'en' && EN[key]) || key).replace(/\{(\d)\}/g, (m, i) => v[i]);
// Источник хранится по-русски, а показывается на выбранном языке
const sourceText = s => !s ? '' : s.startsWith('Скачано с ') ? tr('Скачано с {0}', s.slice(10)) : tr(s);
let db, tracks = [], playlists = [], openPl = null;
let queue = [], pos = -1, shuffle = false, repeat = false;
let listened = 0, counted = false, lastTime = 0;
const urls = new Map(); // id -> blob URL (текущий и соседние треки)

/* ---------- Хранилище (IndexedDB, работает без интернета) ---------- */
const req = r => new Promise((ok, no) => { r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
function openDb() {
  const r = indexedDB.open('my-music', 1);
  r.onupgradeneeded = () => {
    r.result.createObjectStore('tracks', { keyPath: 'id' });
    r.result.createObjectStore('audio');
    r.result.createObjectStore('playlists', { keyPath: 'id' });
  };
  return req(r);
}
const store = (name, mode = 'readonly') => db.transaction(name, mode).objectStore(name);
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const savePl = p => req(store('playlists', 'readwrite').put(p));

/* ---------- Ссылки: только официальные адреса сервисов ---------- */
function checkLink(s) {
  try {
    const u = new URL(s.trim());
    const ok = ['open.spotify.com', 'soundcloud.com', 'www.soundcloud.com', 'm.soundcloud.com', 'on.soundcloud.com', 'music.youtube.com'];
    return u.protocol === 'https:' && ok.includes(u.hostname) ? u.href : null;
  } catch { return null; }
}

async function addFiles(files, source = 'Файл с телефона') {
  let failed = 0;
  const saved = [];
  for (const f of files) {
    const tags = await readTags(f).catch(() => ({}));
    const t = { id: uid(), title: f.name.replace(/\.[^.]+$/, ''), added: Date.now(), source, ...tags };
    try {
      await new Promise((ok, no) => {
        const tx = db.transaction(['tracks', 'audio'], 'readwrite');
        tx.objectStore('tracks').put(t);
        tx.objectStore('audio').put(f, t.id);
        tx.oncomplete = ok; tx.onabort = () => no(tx.error);
      });
      // Если в плейлисте уже есть трек с таким названием без файла, привязываем его
      const stub = tracks.find(x => x.missing && norm(x.title) === norm(t.title));
      if (stub) {
        t.liked = stub.liked; t.genre = t.genre || stub.genre;
        await saveTrack(t); await replaceTrack(stub.id, t.id);
      }
      tracks.push(t); saved.push(t);
    } catch { failed++; }
  }
  if (failed) alert(tr('Не удалось сохранить файлов: {0}. Проверьте свободное место.', failed));
  render();
  return saved;
}
const norm = s => s.trim().toLowerCase();
const saveTrack = t => req(store('tracks', 'readwrite').put(t));

/* ---------- Жанры и теги MP3 (ID3v2.3 / 2.4) ---------- */
const GENRES = ['Поп', 'Рэп и хип-хоп', 'Рок', 'Метал', 'Электроника', 'R&B', 'Инди', 'Фонк', 'Джаз', 'Классика', 'Шансон', 'Другое'];
function mapGenre(raw) {
  const num = { 7: 'hip-hop', 8: 'jazz', 9: 'metal', 13: 'pop', 14: 'r&b', 15: 'rap', 17: 'rock', 18: 'techno', 32: 'classical' };
  let g = raw.split('\0')[0].trim();
  const m = g.match(/^\(?(\d+)\)?$/);
  if (m) g = num[m[1]] || '';
  if (!g) return '';
  const rules = [[/phonk|фонк/i, 'Фонк'], [/hip.?hop|rap|trap|рэп|реп|хип/i, 'Рэп и хип-хоп'], [/metal|метал/i, 'Метал'],
    [/indie|инди/i, 'Инди'], [/r&b|rnb|soul/i, 'R&B'], [/rock|punk|рок|панк/i, 'Рок'],
    [/electro|techno|house|dance|trance|edm|dubstep|электро/i, 'Электроника'], [/pop|поп/i, 'Поп'],
    [/jazz|джаз/i, 'Джаз'], [/classic|классик/i, 'Классика'], [/шансон|chanson/i, 'Шансон']];
  const hit = rules.find(([re]) => re.test(g));
  return hit ? hit[1] : 'Другое';
}
function decodeText(bytes) {
  const enc = bytes[0], body = bytes.subarray(1);
  let name = ['windows-1252', 'utf-16le', 'utf-16be', 'utf-8'][enc] || 'utf-8';
  if (enc === 1 && body[0] === 0xFE) name = 'utf-16be';
  // Русские теги часто записаны в cp1251
  if (enc === 0 && body.some(b => b >= 0xC0)) name = 'windows-1251';
  return new TextDecoder(name).decode(body).replace(/\0+$/, '').trim();
}
async function readTags(file) {
  const h = new Uint8Array(await file.slice(0, 10).arrayBuffer());
  if (h[0] !== 73 || h[1] !== 68 || h[2] !== 51 || (h[3] !== 3 && h[3] !== 4)) return {};
  const safe = (a, i) => (a[i] << 21) | (a[i + 1] << 14) | (a[i + 2] << 7) | a[i + 3];
  const d = new Uint8Array(await file.slice(10, 10 + Math.min(safe(h, 6), 8e6)).arrayBuffer());
  const out = {};
  for (let i = 0; i + 10 <= d.length;) {
    const id = String.fromCharCode(...d.subarray(i, i + 4));
    const size = h[3] === 4 ? safe(d, i + 4) : new DataView(d.buffer).getUint32(i + 4);
    if (!/^[A-Z0-9]{4}$/.test(id) || size <= 0 || i + 10 + size > d.length) break;
    if (id === 'TCON' || id === 'TPE1') {
      const text = decodeText(d.subarray(i + 10, i + 10 + size));
      if (id === 'TCON') out.genre = mapGenre(text); else out.artist = text;
    }
    i += 10 + size;
  }
  return out;
}

/* ---------- Рекомендации по лайкам и прослушиваниям ---------- */
const artistOf = t => norm(t.artist || (/ [-–—] /.test(t.title) ? t.title.split(/ [-–—] /)[0] : ''));
const weight = t => (t.liked ? 3 : 0) + Math.min(t.plays || 0, 10) * 0.5;
function profile() {
  const genres = {}, artists = {};
  let total = 0;
  for (const t of tracks) {
    const w = weight(t); if (!w) continue;
    total += w;
    if (t.genre) genres[t.genre] = (genres[t.genre] || 0) + w;
    const a = artistOf(t); if (a) artists[a] = (artists[a] || 0) + w;
  }
  return { genres, artists, total };
}
function score(t, p) {
  if (!p.total) return 1;
  return 1 + weight(t) + 8 * (p.genres[t.genre] || 0) / p.total + 4 * (p.artists[artistOf(t)] || 0) / p.total;
}
function why(t, p) {
  if (t.liked) return tr('вам понравилось');
  if ((t.plays || 0) >= 2) return tr('часто слушаете');
  if (p.artists[artistOf(t)]) return tr('знакомый исполнитель');
  if (p.genres[t.genre]) return tr('ваш жанр');
  return tr('можно попробовать');
}
// Случайный порядок, где подходящие треки чаще оказываются выше
function smartMix() {
  const p = profile();
  return tracks.filter(t => !t.link && !t.missing)
    .map(t => [t.id, Math.pow(Math.random(), 1 / Math.pow(score(t, p), 2))])
    .sort((a, b) => b[1] - a[1]).map(x => x[0]);
}
async function toggleLike(t) { t.liked = !t.liked; await saveTrack(t); render(); }
function pickGenre(t) {
  showMenu(tr('Жанр'), [...GENRES, 'Без жанра'].map(g => [tr(g), async () => {
    t.genre = g === 'Без жанра' ? '' : g; await saveTrack(t); render();
  }]));
}
async function rename(t) {
  const n = (prompt(tr('Исполнитель - название:'), t.title) || '').trim();
  if (n) { t.title = n; await saveTrack(t); render(); }
}
let toastTimer;
function toast(text) {
  $('toast').textContent = text; $('toast').classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => $('toast').classList.remove('show'), 2800);
}

async function replaceTrack(oldId, newId) {
  for (const p of playlists) if (p.ids.includes(oldId)) {
    p.ids = p.ids.map(i => i === oldId ? newId : i); await savePl(p);
  }
  await req(store('tracks', 'readwrite').delete(oldId));
  tracks = tracks.filter(t => t.id !== oldId);
}

async function removeTrack(t) {
  if (!confirm(tr('Удалить «{0}»?', t.title))) return;
  await req(store('tracks', 'readwrite').delete(t.id));
  await req(store('audio', 'readwrite').delete(t.id));
  for (const p of playlists) { p.ids = p.ids.filter(i => i !== t.id); await savePl(p); }
  tracks = tracks.filter(x => x.id !== t.id);
  const i = queue.indexOf(t.id);
  if (i >= 0) {
    queue.splice(i, 1);
    if (i === pos) { audio.pause(); audio.removeAttribute('src'); pos = -1; hideIsland(); }
    else if (i < pos) pos--;
  }
  render();
}

/* ---------- Плеер ---------- */
const byId = id => tracks.find(t => t.id === id);
const playable = id => { const t = byId(id); return t && !t.link && !t.missing; };

async function loadUrl(id) {
  if (!urls.has(id)) {
    const blob = await req(store('audio').get(id));
    if (blob && !urls.has(id)) urls.set(id, URL.createObjectURL(blob));
  }
  return urls.get(id);
}
function step(d) {
  let i = pos + d;
  if (i < 0 || i >= queue.length) { if (!repeat) return -1; i = (i + queue.length) % queue.length; }
  return i;
}
// Соседние треки готовим заранее: при выключенном экране переключение должно быть мгновенным
async function preload() {
  const keep = [pos, step(1), step(-1)].filter(i => i >= 0).map(i => queue[i]);
  for (const [id, u] of urls) if (!keep.includes(id)) { URL.revokeObjectURL(u); urls.delete(id); }
  await Promise.all(keep.map(loadUrl));
}
function playAt(i) {
  if (i < 0 || !queue[i]) return;
  pos = i;
  const id = queue[i];
  const start = url => {
    if (queue[pos] !== id || !url) return;
    audio.src = url;
    audio.playbackRate = Number(prefs.speed) || 1;
    audio.play().catch(() => {});
    listened = 0; counted = false; lastTime = 0;
    showIsland(byId(id));
    preload(); render(); syncNative();
  };
  urls.has(id) ? start(urls.get(id)) : loadUrl(id).then(start);
}
function playList(ids, startId) {
  queue = ids.filter(playable);
  if (!queue.length) return alert(tr('Здесь нет треков с аудиофайлами.'));
  if (shuffle) {
    for (let i = queue.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [queue[i], queue[j]] = [queue[j], queue[i]]; }
    if (startId) queue = [startId, ...queue.filter(x => x !== startId)];
  }
  playAt(startId ? queue.indexOf(startId) : 0);
}
const toggle = () => {
  if (pos < 0) return playList(tracks.map(t => t.id));
  audio.paused ? audio.play() : audio.pause();
};
$('play').onclick = toggle;
$('next').onclick = () => playAt(step(1));
$('prev').onclick = () => audio.currentTime > 3 ? audio.currentTime = 0 : playAt(step(-1));
$('shuffle').onclick = e => { shuffle = !shuffle; e.currentTarget.classList.toggle('active', shuffle); };
$('repeat').onclick = e => { repeat = !repeat; e.currentTarget.classList.toggle('active', repeat); if (pos >= 0) preload(); };
audio.onended = () => {
  if (sleepAtEnd) { stopSleep(); return toast(tr('Таймер выключил музыку')); }
  playAt(step(1));
};
audio.onplay = () => { setPlayIcon(); syncNative(); };
audio.onpause = () => { setPlayIcon(); syncNative(); };
audio.onseeked = () => { lastTime = audio.currentTime; syncNative(); };
audio.ondurationchange = () => syncNative();
const clock = s => isFinite(s) ? `${s / 60 | 0}:${String(s % 60 | 0).padStart(2, '0')}` : '0:00';
audio.ontimeupdate = () => {
  const part = audio.duration ? audio.currentTime / audio.duration : 0;
  $('seek').value = part * 1000; $('fill').style.width = part * 100 + '%';
  $('tCur').textContent = clock(audio.currentTime); $('tDur').textContent = clock(audio.duration);
  // Прослушивание засчитывается после 30 секунд или половины трека (перемотка не считается)
  const d = audio.currentTime - lastTime; lastTime = audio.currentTime;
  if (d > 0 && d < 2) listened += d;
  checkSleep();
  const t = byId(queue[pos]);
  if (t && !counted && audio.duration && listened >= Math.min(30, audio.duration / 2)) {
    counted = true; t.plays = (t.plays || 0) + 1; saveTrack(t);
  }
};
$('seek').oninput = e => { if (audio.duration) audio.currentTime = e.target.value / 1000 * audio.duration; };

function setPlayIcon() {
  $('play').textContent = audio.paused ? '▶\uFE0E' : '⏸\uFE0E';
  $('island').classList.toggle('is-playing', !audio.paused);
}
function subtitle(t) { return [t.artist, tr(t.genre || 'Без жанра')].filter(Boolean).join(' • '); }
function showIsland(t) {
  $('now').textContent = t.title; $('nowSub').textContent = subtitle(t);
  $('island').classList.remove('off'); document.body.classList.add('playing-bar');
  $('info').classList.remove('swap'); void $('info').offsetWidth; $('info').classList.add('swap');
}
function hideIsland() {
  $('island').classList.add('off'); $('island').classList.remove('open'); document.body.classList.remove('playing-bar');
  window.Android?.stop();
}
// Передаём состояние системному плееру Android (шторка и экран блокировки)
function syncNative() {
  const t = byId(queue[pos]);
  window.Android?.setSpeed?.(audio.playbackRate);
  if (t && audio.src) window.Android?.update(t.title, subtitle(t), !audio.paused,
    audio.currentTime || 0, isFinite(audio.duration) ? audio.duration : 0);
}
window.nativeCmd = (cmd, seconds) => {
  if (cmd === 'play') audio.play().catch(() => {});
  if (cmd === 'pause') audio.pause();
  if (cmd === 'next') playAt(step(1));
  if (cmd === 'prev') audio.currentTime > 3 ? audio.currentTime = 0 : playAt(step(-1));
  if (cmd === 'seek') audio.currentTime = seconds;
};
$('cover').onclick = $('info').onclick = () => $('island').classList.toggle('open');
$('likeNow').onclick = () => { const t = byId(queue[pos]); if (t) toggleLike(t); };
// Свайп по окошку: влево — следующий трек, вправо — предыдущий
let swipe = null;
$('island').addEventListener('touchstart', e => {
  swipe = e.target.id === 'seek' ? null : [e.touches[0].clientX, e.touches[0].clientY];
}, { passive: true });
$('island').addEventListener('touchend', e => {
  if (!swipe) return;
  const dx = e.changedTouches[0].clientX - swipe[0], dy = e.changedTouches[0].clientY - swipe[1];
  swipe = null;
  if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) {
    $('info').style.setProperty('--from', dx < 0 ? '60px' : '-60px');
    playAt(step(dx < 0 ? 1 : -1));
  }
}, { passive: true });

/* ---------- Интерфейс ---------- */
function el(tag, text, cls, onclick) {
  const e = document.createElement(tag);
  e.textContent = text; if (cls) e.className = cls; if (onclick) e.onclick = onclick;
  return e;
}
function showMenu(title, items) {
  $('menuTitle').textContent = title;
  $('menuItems').replaceChildren(...items.map(([label, fn]) =>
    el('button', label, '', () => { $('menu').close(); fn(); })));
  $('menu').showModal();
}
function openExternal(url) {
  if (!navigator.onLine) return alert(tr('Для этого нужен интернет.'));
  window.open(url, '_blank', 'noopener');
}
function hue(text) { let h = 0; for (const c of text) h = (h * 31 + c.charCodeAt(0)) % 360; return h; }
function row(t, listIds, extra = [], note, i = 0) {
  const li = document.createElement('li');
  li.style.setProperty('--i', Math.min(i, 10));
  if (queue[pos] === t.id) li.className = 'playing';
  const art = el('div', t.link ? '↗' : t.missing ? '!' : '♪', 'art');
  art.style.background = `linear-gradient(135deg,hsl(${hue(t.title)} 65% 52%),hsl(${(hue(t.title) + 60) % 360} 65% 34%))`;
  const main = el('button', '', 'main', () => {
    if (t.link) openExternal(t.link);
    else if (t.missing) alert(tr('Добавьте файл с таким же названием, и он привяжется автоматически.'));
    else playList(listIds, t.id);
  });
  const from = t.link ? tr('из {0}', serviceName(t.link)) : sourceText(t.source);
  const info = [from, tr(t.genre || 'Без жанра'), t.missing ? tr('нет файла') : '', note].filter(Boolean).join(' • ');
  main.append(el('span', t.title), el('small', info));
  li.append(art, main,
    el('button', t.liked ? '♥' : '♡', 'heart' + (t.liked ? ' liked' : ''), () => toggleLike(t)),
    el('button', '⋯', '', () => showMenu(t.title, [
      ['Играть следующим', () => playNext(t)], ['Выбрать жанр', () => pickGenre(t)], ['Переименовать', () => rename(t)],
      ['Добавить в плейлист', () => addToPlaylist(t)], ...extra, ['Удалить из библиотеки', () => removeTrack(t)]].map(([label, fn]) => [tr(label), fn]))));
  return li;
}
async function addToPlaylist(t) {
  if (!playlists.length) return alert(tr('Сначала создайте плейлист на вкладке «Плейлисты».'));
  showMenu(tr('Куда добавить?'), playlists.map(p => [p.name, async () => {
    if (!p.ids.includes(t.id)) { p.ids.push(t.id); await savePl(p); render(); }
    toast(tr('Добавлено в плейлист'));
  }]));
}
const empty = text => el('li', text, 'empty');
let genreFilter = '';
function render() {
  const q = norm($('search').value), all = tracks.map(t => t.id);
  const used = [...new Set(tracks.map(t => t.genre).filter(Boolean))];
  if (genreFilter && !used.includes(genreFilter)) genreFilter = '';
  $('chips').replaceChildren(...(used.length ? ['', ...used] : []).map(g =>
    el('button', tr(g || 'Все'), g === genreFilter ? 'active' : '', () => { genreFilter = g; render(); })));
  const shown = tracks.filter(t => norm(t.title).includes(q) && (!genreFilter || t.genre === genreFilter));
  if (prefs.sort === 'title') shown.sort((a, b) => a.title.localeCompare(b.title));
  else if (prefs.sort === 'plays') shown.sort((a, b) => (b.plays || 0) - (a.plays || 0));
  else shown.sort((a, b) => b.added - a.added);
  const shownIds = q ? all : shown.map(t => t.id);
  $('tracks').replaceChildren(...shown.map((t, i) => row(t, shownIds, [], '', i)));
  if (!shown.length) $('tracks').append(empty(tr(tracks.length ? 'Ничего не найдено' : 'Здесь пока тихо. Нажмите «+ Музыка».')));

  renderStats();
  const p = profile();
  const top = Object.entries(p.genres).sort((a, b) => b[1] - a[1]).slice(0, 3).map(x => x[0]);
  $('taste').textContent = top.length ? tr('Ваши жанры: ') + top.map(g => tr(g)).join(', ')
    : tr('Ставьте ♥, слушайте музыку и указывайте жанры, чтобы подборка подстроилась под вас.');
  const best = [...tracks].sort((a, b) => score(b, p) - score(a, p)).slice(0, 20), bestIds = best.map(t => t.id);
  $('recs').replaceChildren(...best.map((t, i) => row(t, bestIds, [], why(t, p), i)));
  if (!best.length) $('recs').append(empty(tr('Сначала добавьте музыку в библиотеку.')));

  const fq = norm($('query').value);
  const mine = fq ? tracks.filter(t => norm(`${t.title} ${t.artist || ''} ${t.genre || ''}`).includes(fq)) : [];
  $('foundTitle').hidden = !mine.length;
  $('found').replaceChildren(...mine.map((t, i) => row(t, mine.map(x => x.id), [], '', i)));

  $('playlists').replaceChildren(...playlists.map((pl, i) => {
    const li = document.createElement('li');
    li.style.setProperty('--i', Math.min(i, 10));
    const b = el('button', '', 'main', () => { openPl = pl.id; render(); });
    b.append(el('span', pl.name), el('small', tr('Треков: {0}', pl.ids.length)));
    li.append(el('div', '☰', 'art accent'), b);
    return li;
  }));
  if (!playlists.length) $('playlists').append(empty(tr('Создайте первый плейлист.')));
  const cur = playlists.find(x => x.id === openPl);
  $('plView').hidden = !cur;
  if (cur) {
    $('plName').textContent = cur.name;
    $('plTracks').replaceChildren(...cur.ids.map(byId).filter(Boolean).map((t, i) => row(t, cur.ids, [
      [tr('Убрать из плейлиста'), async () => { cur.ids = cur.ids.filter(x => x !== t.id); await savePl(cur); render(); }]], '', i)));
  }
  const now = byId(queue[pos]);
  if (now) {
    $('nowSub').textContent = subtitle(now);
    if ($('now').textContent !== now.title) $('now').textContent = now.title;
    $('likeNow').textContent = now.liked ? '♥' : '♡';
    $('likeNow').classList.toggle('liked', !!now.liked);
  }
}
let animTimer;
function animate(section) {
  clearTimeout(animTimer);
  section.classList.add('anim');
  animTimer = setTimeout(() => document.querySelectorAll('.anim').forEach(x => x.classList.remove('anim')), 900);
}
document.querySelectorAll('nav button').forEach(b => b.onclick = () => {
  document.querySelectorAll('nav button').forEach(x => x.classList.toggle('on', x === b));
  document.querySelectorAll('.tab').forEach(s => s.hidden = s.id !== b.dataset.tab);
  render(); animate($(b.dataset.tab)); scrollTo(0, 0);
});
$('search').oninput = render;
$('query').oninput = render;
function searchService(base) {
  const q = $('query').value.trim();
  if (!q) return toast(tr('Введите название или исполнителя'));
  openExternal(base(encodeURIComponent(q)));
}
$('channel').onclick = () => openExternal('https://t.me/soundcloud_youtube_music_bot');
$('goSpotify').onclick = () => searchService(q => 'https://open.spotify.com/search/' + q);
$('goSc').onclick = () => searchService(q => 'https://soundcloud.com/search?q=' + q);
$('goYt').onclick = () => searchService(q => 'https://music.youtube.com/search?q=' + q);
$('mix').onclick = () => {
  const ids = smartMix();
  if (!ids.length) return alert(tr('Добавьте аудиофайлы в библиотеку.'));
  shuffle = false; $('shuffle').classList.remove('active'); playList(ids);
};
$('files').onchange = async e => { await addFiles([...e.target.files]); e.target.value = ''; };
async function addLinkTrack(link, title) {
  let t = tracks.find(x => x.link === link);
  if (!t) {
    t = { id: uid(), title, link, added: Date.now() };
    await saveTrack(t); tracks.push(t); render();
  }
  showSheet(t);
}
// Шторка выбора плейлиста. Трек уже в библиотеке, поэтому закрытие ничего не теряет
function showSheet(t) {
  $('sheetTitle').textContent = t.title;
  $('sheetSource').textContent = t.link ? tr('Из {0}', serviceName(t.link)) : sourceText(t.source);
  const put = async p => {
    if (!p.ids.includes(t.id)) { p.ids.push(t.id); await savePl(p); render(); }
    $('sheet').close(); toast(tr('Добавлено в «{0}»', p.name));
  };
  $('sheetItems').replaceChildren(
    ...playlists.map(p => el('button', '☰  ' + p.name, '', () => put(p))),
    el('button', tr('+  Новый плейлист'), 'accent', async () => {
      const name = (prompt(tr('Название плейлиста:')) || '').trim(); if (!name) return;
      const p = { id: uid(), name, ids: [] };
      playlists.push(p); await put(p);
    }));
  if (!$('sheet').open) $('sheet').showModal();
}

/* ---------- Скачивание аудиофайла по прямой ссылке ---------- */
const SERVICE_HOSTS = /(^|\.)(spotify\.com|spotify\.link|scdn\.co|spotifycdn\.com|soundcloud\.com|sndcdn\.com|youtube\.com|youtu\.be|googlevideo\.com)$/i;
let downloadName = null;
$('download').onclick = () => {
  if (downloadName) return toast(tr('Подождите, файл ещё скачивается'));
  const raw = (prompt(tr('Прямая ссылка на аудиофайл, который вам разрешено скачать (https://…/song.mp3):')) || '').trim();
  if (!raw) return;
  let u; try { u = new URL(raw); } catch { return alert(tr('Это не ссылка.')); }
  if (u.protocol !== 'https:') return alert(tr('Нужна ссылка, начинающаяся с https://'));
  if (SERVICE_HOSTS.test(u.hostname.replace(/\.$/, '')))
    return alert(tr('Из Spotify, SoundCloud и YouTube Music скачивать нельзя. Такую ссылку можно сохранить кнопкой «+ Ссылка».'));
  if (!window.Android?.download) return alert(tr('Скачивание работает только в приложении.'));
  let name = u.pathname.split('/').pop();
  try { name = decodeURIComponent(name); } catch {}
  downloadName = name || tr('Трек');
  toast(tr('Скачиваю…'));
  window.Android.download(u.href);
};
window.downloadDone = async (ok, info) => {
  const name = downloadName; downloadName = null;
  if (!ok) return alert(info);
  try {
    const res = await fetch('/download/file');
    if (!res.ok) throw 0;
    const blob = await res.blob();
    const [t] = await addFiles([new File([blob], name, { type: info.split('|')[0] })], 'Скачано с ' + info.split('|')[1]);
    if (t) showSheet(t);
  } catch { alert(tr('Не удалось сохранить скачанный файл.')); }
  window.Android.downloadSaved();
};
$('addLink').onclick = () => {
  const raw = prompt(tr('Ссылка на Spotify, SoundCloud или YouTube Music:')); if (!raw) return;
  const link = checkLink(raw);
  if (!link) return alert(tr('Нужна ссылка Spotify, SoundCloud или YouTube Music, начинающаяся с https://'));
  addLinkTrack(link, (prompt(tr('Исполнитель - название:')) || '').trim() || link);
};
const serviceName = link => link.includes('spotify.com') ? 'Spotify' : link.includes('music.youtube.com') ? 'YouTube Music' : 'SoundCloud';
// Ссылка, которой поделились из другого приложения
window.receiveShared = text => {
  const found = String(text).match(/https:\/\/\S+/);
  const link = found && checkLink(found[0]);
  if (!link) return toast(tr('Поддерживаются ссылки Spotify, SoundCloud и YouTube Music'));
  const title = String(text).replace(found[0], '').trim().slice(0, 150);
  addLinkTrack(link, title || tr('Трек из {0}', serviceName(link)));
};

/* ---------- Плейлисты и обмен ---------- */
async function createPl(name, ids = []) {
  const p = { id: uid(), name, ids };
  await savePl(p); playlists.push(p); openPl = p.id; render();
}
$('newPl').onclick = () => { const n = (prompt(tr('Название плейлиста:')) || '').trim(); if (n) createPl(n); };
$('playPl').onclick = () => playList(playlists.find(p => p.id === openPl).ids);
$('delPl').onclick = async () => {
  if (!confirm(tr('Удалить плейлист? Треки останутся в библиотеке.'))) return;
  await req(store('playlists', 'readwrite').delete(openPl));
  playlists = playlists.filter(p => p.id !== openPl); openPl = null; render();
};
$('sharePl').onclick = async () => {
  const p = playlists.find(x => x.id === openPl);
  const data = { name: p.name, tracks: p.ids.map(byId).filter(Boolean).map(t => ({ title: t.title, link: t.link, genre: t.genre })) };
  const file = new File([JSON.stringify(data, null, 2)], 'playlist.txt', { type: 'text/plain' });
  if (window.Android) return Android.savePlaylist(await file.text());
  if (navigator.canShare?.({ files: [file] })) {
    try { await navigator.share({ files: [file], title: p.name }); return; }
    catch (e) { if (e.name === 'AbortError') return; }
  }
  const a = el('a', ''); a.href = URL.createObjectURL(file); a.download = file.name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000);
};
$('importPl').onchange = async e => {
  try {
    const data = JSON.parse(await e.target.files[0].text());
    if (typeof data.name !== 'string' || !Array.isArray(data.tracks)) throw 0;
    const ids = [];
    for (const x of data.tracks) {
      if (typeof x?.title !== 'string') continue;
      const link = typeof x.link === 'string' ? checkLink(x.link) : null;
      let t = tracks.find(y => link ? y.link === link : !y.link && norm(y.title) === norm(x.title));
      if (!t) {
        t = { id: uid(), title: x.title, added: Date.now(), genre: GENRES.includes(x.genre) ? x.genre : '', ...(link ? { link } : { missing: true }) };
        await req(store('tracks', 'readwrite').put(t)); tracks.push(t);
      }
      if (!ids.includes(t.id)) ids.push(t.id);
    }
    await createPl(data.name, ids);
  } catch { alert(tr('Не получилось прочитать файл плейлиста.')); }
  e.target.value = '';
};

/* ---------- Новые функции ---------- */
function playNext(t) {
  if (!playable(t.id)) return alert(tr('Здесь нет треков с аудиофайлами.'));
  if (pos < 0) return playList([t.id], t.id);
  if (queue[pos] === t.id) return;
  const old = queue.indexOf(t.id);
  if (old >= 0) { queue.splice(old, 1); if (old < pos) pos--; }
  queue.splice(pos + 1, 0, t.id); preload(); toast(tr('Трек будет следующим'));
}
let sleepAt = 0, sleepAtEnd = false;
function stopSleep() { sleepAt = 0; sleepAtEnd = false; $('sleep').value = '0'; }
function checkSleep() {
  if (sleepAt && Date.now() >= sleepAt) { stopSleep(); audio.pause(); toast(tr('Таймер выключил музыку')); }
}
setInterval(checkSleep, 5000);
$('sleep').onchange = e => {
  const v = e.target.value;
  sleepAtEnd = v === 'end'; sleepAt = Number(v) > 0 ? Date.now() + v * 60000 : 0;
  if (v !== '0') toast(tr('Таймер сна включён'));
};
function renderStats() {
  const items = [['Треков', tracks.length], ['Лайков', tracks.filter(t => t.liked).length],
    ['Прослушиваний', tracks.reduce((n, t) => n + (t.plays || 0), 0)]];
  $('stats').replaceChildren(...items.map(([k, v]) => {
    const d = el('div', '', 'stat'); d.append(el('b', String(v)), el('small', tr(k))); return d;
  }));
}
$('playLiked').onclick = () => {
  const ids = tracks.filter(t => t.liked && playable(t.id)).map(t => t.id);
  ids.length ? playList(ids) : alert(tr('Любимых треков с файлами пока нет.'));
};
$('sort').value = prefs.sort || 'new';
$('sort').onchange = e => { prefs.sort = e.target.value; savePrefs(); render(); };
$('speed').value = prefs.speed || '1';
$('speed').onchange = e => {
  prefs.speed = e.target.value; savePrefs();
  audio.defaultPlaybackRate = audio.playbackRate = Number(prefs.speed); syncNative();
};

/* ---------- Тема, язык, профиль ---------- */
const ACCENTS = [['#8b5cf6', '#ec4899'], ['#2563eb', '#06b6d4'], ['#059669', '#65a30d'], ['#ea580c', '#e11d48']];
function applyTheme() {
  document.documentElement.dataset.theme = prefs.light ? 'light' : 'dark';
  const [a, b] = ACCENTS[prefs.accent] || ACCENTS[0];
  document.documentElement.style.setProperty('--a', a);
  document.documentElement.style.setProperty('--b', b);
  $('accents').replaceChildren(...ACCENTS.map(([x, y], i) => {
    const dot = el('button', (prefs.accent || 0) === i ? '✓' : '', 'dot', () => { prefs.accent = i; savePrefs(); applyTheme(); });
    dot.style.background = `linear-gradient(135deg,${x},${y})`; dot.setAttribute('aria-label', 'Color ' + (i + 1));
    return dot;
  }));
  window.Android?.setTheme?.(!!prefs.light);
}
// Тексты разметки запоминаются на русском до первого рендера
const staticTexts = [], staticHints = [...document.querySelectorAll('[placeholder]')].map(e => [e, e.placeholder]);
(function collect(node) {
  for (const c of node.childNodes) {
    if (c.nodeType === 3) { const key = c.textContent.trim(); if (EN[key]) staticTexts.push([c, c.textContent, key]); }
    else if (c.tagName !== 'SCRIPT') collect(c);
  }
})(document.body);
function applyLanguage() {
  document.documentElement.lang = lang;
  for (const [node, original, key] of staticTexts) node.textContent = original.replace(key, tr(key));
  for (const [e, key] of staticHints) e.placeholder = tr(key);
  window.Android?.setLanguage?.(lang);
}
function showProfile() {
  for (const id of ['ava', 'headAva']) {
    const box = $(id);
    box.style.backgroundImage = prefs.avatar ? `url(${prefs.avatar})` : '';
    box.dataset.letter = prefs.avatar ? '' : (prefs.nick || 'W').trim().charAt(0).toUpperCase();
  }
  $('nick').value = prefs.nick || '';
}
async function setAvatar(e) {
  const file = e.target.files[0]; e.target.value = ''; if (!file) return;
  try {
    const img = await createImageBitmap(file), side = Math.min(img.width, img.height);
    const canvas = document.createElement('canvas'); canvas.width = canvas.height = 256;
    canvas.getContext('2d').drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, 256, 256);
    prefs.avatar = canvas.toDataURL('image/jpeg', 0.85); savePrefs(); showProfile();
  } catch { alert(tr('Не удалось открыть фото.')); }
}
$('avaFile').onchange = $('avaFile2').onchange = setAvatar;
$('nick').onchange = e => { prefs.nick = e.target.value.trim(); savePrefs(); showProfile(); };
$('headAva').onclick = () => document.querySelector('nav [data-tab=set]').click();
$('light').checked = !!prefs.light;
$('light').onchange = e => { prefs.light = e.target.checked; savePrefs(); applyTheme(); };
$('lang').value = lang;
$('lang').onchange = e => {
  lang = prefs.lang = e.target.value; savePrefs(); applyLanguage(); render(); syncNative();
};

/* ---------- Резервная копия ---------- */
$('backup').onclick = async () => {
  const brief = t => ({ title: t.title, link: t.link, genre: t.genre, liked: !!t.liked, plays: t.plays || 0 });
  const text = JSON.stringify({ app: 'W-Werox', tracks: tracks.map(brief),
    playlists: playlists.map(p => ({ name: p.name, tracks: p.ids.map(byId).filter(Boolean).map(brief) })) }, null, 2);
  if (window.Android?.saveFile) return window.Android.saveFile('wwerox-backup.txt', text);
  window.lastBackup = text;
};
// Находит трек по ссылке или названию, а если его нет, создаёт заготовку
async function matchTrack(x) {
  if (typeof x?.title !== 'string') return null;
  const link = typeof x.link === 'string' ? checkLink(x.link) : null;
  let t = tracks.find(y => link ? y.link === link : !y.link && norm(y.title) === norm(x.title));
  if (!t) {
    t = { id: uid(), title: x.title, added: Date.now(), genre: GENRES.includes(x.genre) ? x.genre : '', ...(link ? { link } : { missing: true }) };
    await saveTrack(t); tracks.push(t);
  }
  return t;
}
$('restore').onchange = async e => {
  const file = e.target.files[0]; e.target.value = ''; if (!file) return;
  try {
    const data = JSON.parse(await file.text());
    if (data.app !== 'W-Werox' || !Array.isArray(data.tracks) || !Array.isArray(data.playlists)) throw 0;
    let count = 0;
    for (const x of data.tracks) {
      const t = await matchTrack(x); if (!t) continue;
      t.liked = t.liked || x.liked === true;
      t.plays = Math.max(t.plays || 0, Number(x.plays) || 0);
      if (!t.genre && GENRES.includes(x.genre)) t.genre = x.genre;
      await saveTrack(t); count++;
    }
    for (const item of data.playlists) {
      if (typeof item?.name !== 'string' || !Array.isArray(item.tracks)) continue;
      let p = playlists.find(y => y.name === item.name);
      if (!p) { p = { id: uid(), name: item.name, ids: [] }; playlists.push(p); }
      for (const x of item.tracks) { const t = await matchTrack(x); if (t && !p.ids.includes(t.id)) p.ids.push(t.id); }
      await savePl(p);
    }
    render(); alert(tr('Копия восстановлена. Треков обновлено: {0}', count));
  } catch { alert(tr('Не получилось прочитать копию.')); }
};

applyTheme(); applyLanguage(); showProfile();

(async () => {
  db = await openDb();
  tracks = (await req(store('tracks').getAll())).sort((a, b) => a.added - b.added);
  playlists = await req(store('playlists').getAll());
  render(); animate($('lib'));
  navigator.storage?.persist?.();
  window.Android?.ready();
})().catch(() => alert(tr('Не удалось открыть хранилище. Откройте приложение не в режиме инкогнито.')));
