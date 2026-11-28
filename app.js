'use strict';
const $ = id => document.getElementById(id);
const audio = $('audio');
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

async function addFiles(files) {
  let failed = 0;
  for (const f of files) {
    const tags = await readTags(f).catch(() => ({}));
    const t = { id: uid(), title: f.name.replace(/\.[^.]+$/, ''), added: Date.now(), ...tags };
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
      tracks.push(t);
    } catch { failed++; }
  }
  if (failed) alert(`Не удалось сохранить файлов: ${failed}. Проверьте свободное место.`);
  render();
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
  if (t.liked) return 'вам понравилось';
  if ((t.plays || 0) >= 2) return 'часто слушаете';
  if (p.artists[artistOf(t)]) return 'знакомый исполнитель';
  if (p.genres[t.genre]) return 'ваш жанр';
  return 'можно попробовать';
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
  showMenu('Жанр', [...GENRES, 'Без жанра'].map(g => [g, async () => {
    t.genre = g === 'Без жанра' ? '' : g; await saveTrack(t); render();
  }]));
}
async function rename(t) {
  const n = (prompt('Исполнитель - название:', t.title) || '').trim();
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
  if (!confirm(`Удалить «${t.title}»?`)) return;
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
    audio.play().catch(() => {});
    listened = 0; counted = false; lastTime = 0;
    showIsland(byId(id));
    preload(); render(); syncNative();
  };
  urls.has(id) ? start(urls.get(id)) : loadUrl(id).then(start);
}
function playList(ids, startId) {
  queue = ids.filter(playable);
  if (!queue.length) return alert('Здесь нет треков с аудиофайлами.');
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
audio.onended = () => playAt(step(1));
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
function subtitle(t) { return [t.artist, t.genre || 'Без жанра'].filter(Boolean).join(' • '); }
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
  if (!navigator.onLine) return alert('Для этого нужен интернет.');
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
    else if (t.missing) alert('Добавьте файл с таким же названием, и он привяжется автоматически.');
    else playList(listIds, t.id);
  });
  const info = [t.genre || 'Без жанра', t.link ? 'ссылка' : t.missing ? 'нет файла' : '', note].filter(Boolean).join(' • ');
  main.append(el('span', t.title), el('small', info));
  li.append(art, main,
    el('button', t.liked ? '♥' : '♡', 'heart' + (t.liked ? ' liked' : ''), () => toggleLike(t)),
    el('button', '⋯', '', () => showMenu(t.title, [
      ['Выбрать жанр', () => pickGenre(t)], ['Переименовать', () => rename(t)],
      ['Добавить в плейлист', () => addToPlaylist(t)], ...extra, ['Удалить из библиотеки', () => removeTrack(t)]])));
  return li;
}
async function addToPlaylist(t) {
  if (!playlists.length) return alert('Сначала создайте плейлист на вкладке «Плейлисты».');
  showMenu('Куда добавить?', playlists.map(p => [p.name, async () => {
    if (!p.ids.includes(t.id)) { p.ids.push(t.id); await savePl(p); render(); }
    toast('Добавлено в плейлист');
  }]));
}
const empty = text => el('li', text, 'empty');
let genreFilter = '';
function render() {
  const q = norm($('search').value), all = tracks.map(t => t.id);
  const used = [...new Set(tracks.map(t => t.genre).filter(Boolean))];
  if (genreFilter && !used.includes(genreFilter)) genreFilter = '';
  $('chips').replaceChildren(...(used.length ? ['', ...used] : []).map(g =>
    el('button', g || 'Все', g === genreFilter ? 'active' : '', () => { genreFilter = g; render(); })));
  const shown = tracks.filter(t => norm(t.title).includes(q) && (!genreFilter || t.genre === genreFilter));
  const shownIds = genreFilter ? shown.map(t => t.id) : all;
  $('tracks').replaceChildren(...shown.map((t, i) => row(t, shownIds, [], '', i)));
  if (!shown.length) $('tracks').append(empty(tracks.length ? 'Ничего не найдено' : 'Здесь пока тихо. Нажмите «+ Музыка».'));

  const p = profile();
  const top = Object.entries(p.genres).sort((a, b) => b[1] - a[1]).slice(0, 3).map(x => x[0]);
  $('taste').textContent = top.length ? 'Ваши жанры: ' + top.join(', ')
    : 'Ставьте ♥, слушайте музыку и указывайте жанры, чтобы подборка подстроилась под вас.';
  const best = [...tracks].sort((a, b) => score(b, p) - score(a, p)).slice(0, 20), bestIds = best.map(t => t.id);
  $('recs').replaceChildren(...best.map((t, i) => row(t, bestIds, [], why(t, p), i)));
  if (!best.length) $('recs').append(empty('Сначала добавьте музыку в библиотеку.'));

  const fq = norm($('query').value);
  const mine = fq ? tracks.filter(t => norm(`${t.title} ${t.artist || ''} ${t.genre || ''}`).includes(fq)) : [];
  $('foundTitle').hidden = !mine.length;
  $('found').replaceChildren(...mine.map((t, i) => row(t, mine.map(x => x.id), [], '', i)));

  $('playlists').replaceChildren(...playlists.map((pl, i) => {
    const li = document.createElement('li');
    li.style.setProperty('--i', Math.min(i, 10));
    const b = el('button', '', 'main', () => { openPl = pl.id; render(); });
    b.append(el('span', pl.name), el('small', `Треков: ${pl.ids.length}`));
    li.append(el('div', '☰', 'art accent'), b);
    return li;
  }));
  if (!playlists.length) $('playlists').append(empty('Создайте первый плейлист.'));
  const cur = playlists.find(x => x.id === openPl);
  $('plView').hidden = !cur;
  if (cur) {
    $('plName').textContent = cur.name;
    $('plTracks').replaceChildren(...cur.ids.map(byId).filter(Boolean).map((t, i) => row(t, cur.ids, [
      ['Убрать из плейлиста', async () => { cur.ids = cur.ids.filter(x => x !== t.id); await savePl(cur); render(); }]], '', i)));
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
  if (!q) return toast('Введите название или исполнителя');
  openExternal(base(encodeURIComponent(q)));
}
$('goSpotify').onclick = () => searchService(q => 'https://open.spotify.com/search/' + q);
$('goSc').onclick = () => searchService(q => 'https://soundcloud.com/search?q=' + q);
$('goYt').onclick = () => searchService(q => 'https://music.youtube.com/search?q=' + q);
$('mix').onclick = () => {
  const ids = smartMix();
  if (!ids.length) return alert('Добавьте аудиофайлы в библиотеку.');
  shuffle = false; $('shuffle').classList.remove('active'); playList(ids);
};
$('files').onchange = async e => { await addFiles([...e.target.files]); e.target.value = ''; };
async function addLinkTrack(link, title) {
  if (tracks.some(t => t.link === link)) return toast('Эта ссылка уже есть в библиотеке');
  const t = { id: uid(), title, link, added: Date.now() };
  await saveTrack(t); tracks.push(t); render(); toast('Ссылка сохранена. Жанр можно выбрать через ⋯');
}
$('addLink').onclick = () => {
  const raw = prompt('Ссылка на Spotify, SoundCloud или YouTube Music:'); if (!raw) return;
  const link = checkLink(raw);
  if (!link) return alert('Нужна ссылка Spotify, SoundCloud или YouTube Music, начинающаяся с https://');
  addLinkTrack(link, (prompt('Исполнитель - название:') || '').trim() || link);
};
const serviceName = link => link.includes('spotify.com') ? 'Spotify' : link.includes('music.youtube.com') ? 'YouTube Music' : 'SoundCloud';
// Ссылка, которой поделились из другого приложения
window.receiveShared = text => {
  const found = String(text).match(/https:\/\/\S+/);
  const link = found && checkLink(found[0]);
  if (!link) return toast('Поддерживаются ссылки Spotify, SoundCloud и YouTube Music');
  const title = String(text).replace(found[0], '').trim().slice(0, 150);
  addLinkTrack(link, title || 'Трек из ' + serviceName(link));
};

/* ---------- Плейлисты и обмен ---------- */
async function createPl(name, ids = []) {
  const p = { id: uid(), name, ids };
  await savePl(p); playlists.push(p); openPl = p.id; render();
}
$('newPl').onclick = () => { const n = (prompt('Название плейлиста:') || '').trim(); if (n) createPl(n); };
$('playPl').onclick = () => playList(playlists.find(p => p.id === openPl).ids);
$('delPl').onclick = async () => {
  if (!confirm('Удалить плейлист? Треки останутся в библиотеке.')) return;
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
  } catch { alert('Не получилось прочитать файл плейлиста.'); }
  e.target.value = '';
};

(async () => {
  db = await openDb();
  tracks = (await req(store('tracks').getAll())).sort((a, b) => a.added - b.added);
  playlists = await req(store('playlists').getAll());
  render(); animate($('lib'));
  navigator.storage?.persist?.();
  window.Android?.ready();
})().catch(() => alert('Не удалось открыть хранилище. Откройте приложение не в режиме инкогнито.'));
