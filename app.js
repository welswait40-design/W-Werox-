'use strict';
const $ = id => document.getElementById(id);
const audio = $('audio');
let db, tracks = [], playlists = [], openPl = null;
let queue = [], pos = -1, shuffle = false, repeat = false;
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
    const ok = ['open.spotify.com', 'soundcloud.com', 'www.soundcloud.com', 'm.soundcloud.com', 'on.soundcloud.com'];
    return u.protocol === 'https:' && ok.includes(u.hostname) ? u.href : null;
  } catch { return null; }
}

async function addFiles(files) {
  let failed = 0;
  for (const f of files) {
    const t = { id: uid(), title: f.name.replace(/\.[^.]+$/, ''), added: Date.now() };
    try {
      await new Promise((ok, no) => {
        const tx = db.transaction(['tracks', 'audio'], 'readwrite');
        tx.objectStore('tracks').put(t);
        tx.objectStore('audio').put(f, t.id);
        tx.oncomplete = ok; tx.onabort = () => no(tx.error);
      });
      // Если в плейлисте уже есть трек с таким названием без файла, привязываем его
      const stub = tracks.find(x => x.missing && norm(x.title) === norm(t.title));
      if (stub) await replaceTrack(stub.id, t.id);
      tracks.push(t);
    } catch { failed++; }
  }
  if (failed) alert(`Не удалось сохранить файлов: ${failed}. Проверьте свободное место.`);
  render();
}
const norm = s => s.trim().toLowerCase();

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
    if (i === pos) { audio.pause(); audio.removeAttribute('src'); pos = -1; $('now').textContent = 'Ничего не играет'; }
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
    const title = byId(id).title;
    $('now').textContent = title;
    if ('mediaSession' in navigator) navigator.mediaSession.metadata =
      new MediaMetadata({ title, artwork: [{ src: 'icon-512.png', sizes: '512x512', type: 'image/png' }] });
    preload(); render();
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
audio.onplay = () => { $('play').textContent = '⏸'; window.Android?.playing(); };
audio.onpause = () => $('play').textContent = '▶';
audio.ontimeupdate = () => { if (audio.duration) $('seek').value = audio.currentTime / audio.duration * 1000; };
$('seek').oninput = e => { if (audio.duration) audio.currentTime = e.target.value / 1000 * audio.duration; };

// Кнопки на экране блокировки и в наушниках
if ('mediaSession' in navigator) {
  const h = { play: () => audio.play(), pause: () => audio.pause(),
    nexttrack: () => playAt(step(1)), previoustrack: () => playAt(step(-1)),
    seekto: d => audio.currentTime = d.seekTime };
  for (const [k, f] of Object.entries(h)) try { navigator.mediaSession.setActionHandler(k, f); } catch {}
}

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
function row(t, listIds, extra) {
  const li = document.createElement('li');
  const mark = t.link ? '🔗 ' : t.missing ? '⚠️ нет файла: ' : '';
  li.append(el('button', mark + t.title, 'main' + (queue[pos] === t.id ? ' playing' : ''), () => {
    if (t.link) navigator.onLine ? window.open(t.link, '_blank', 'noopener') : alert('Ссылка откроется только с интернетом.');
    else if (t.missing) alert('Добавьте файл с таким же названием, и он привяжется автоматически.');
    else playList(listIds, t.id);
  }), el('button', '⋯', '', () => showMenu(t.title, extra)));
  return li;
}
async function addToPlaylist(t) {
  if (!playlists.length) return alert('Сначала создайте плейлист на вкладке «Плейлисты».');
  showMenu('Куда добавить?', playlists.map(p => [p.name, async () => {
    if (!p.ids.includes(t.id)) { p.ids.push(t.id); await savePl(p); render(); }
  }]));
}
function render() {
  const q = norm($('search').value), all = tracks.map(t => t.id);
  const found = tracks.filter(t => norm(t.title).includes(q));
  $('tracks').replaceChildren(...found.map(t => row(t, all, [
    ['Добавить в плейлист', () => addToPlaylist(t)], ['Удалить', () => removeTrack(t)]])));
  if (!found.length) $('tracks').append(el('li', tracks.length ? 'Ничего не найдено' : 'Пока пусто. Нажмите «+ Файлы».'));
  $('playlists').replaceChildren(...playlists.map(p => {
    const li = document.createElement('li');
    li.append(el('button', `${p.name} (${p.ids.length})`, 'main', () => { openPl = p.id; render(); }));
    return li;
  }));
  const p = playlists.find(x => x.id === openPl);
  $('plView').hidden = !p;
  if (p) {
    $('plName').textContent = p.name;
    $('plTracks').replaceChildren(...p.ids.map(byId).filter(Boolean).map(t => row(t, p.ids, [
      ['Убрать из плейлиста', async () => { p.ids = p.ids.filter(i => i !== t.id); await savePl(p); render(); }]])));
  }
}
document.querySelectorAll('nav button').forEach(b => b.onclick = () => {
  document.querySelectorAll('nav button').forEach(x => x.classList.toggle('on', x === b));
  $('lib').hidden = b.dataset.tab !== 'lib'; $('pl').hidden = b.dataset.tab !== 'pl';
});
$('search').oninput = render;
$('files').onchange = async e => { await addFiles([...e.target.files]); e.target.value = ''; };
$('addLink').onclick = async () => {
  const raw = prompt('Ссылка на Spotify или SoundCloud:'); if (!raw) return;
  const link = checkLink(raw);
  if (!link) return alert('Нужна ссылка вида https://open.spotify.com/… или https://soundcloud.com/…');
  const title = (prompt('Название (исполнитель и трек):') || '').trim() || link;
  const t = { id: uid(), title, link, added: Date.now() };
  await req(store('tracks', 'readwrite').put(t)); tracks.push(t); render();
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
  const data = { name: p.name, tracks: p.ids.map(byId).filter(Boolean).map(t => ({ title: t.title, link: t.link })) };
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
        t = { id: uid(), title: x.title, added: Date.now(), ...(link ? { link } : { missing: true }) };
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
  render();
  navigator.storage?.persist?.();
})().catch(() => alert('Не удалось открыть хранилище. Откройте приложение не в режиме инкогнито.'));
