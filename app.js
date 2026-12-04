'use strict';
const $ = id => document.getElementById(id);
const audio = $('audio');
let socialReady = false;
/* ---------- Настройки и перевод ---------- */
const prefs = (() => { try { return JSON.parse(localStorage.getItem('wwerox')) || {}; } catch { return {}; } })();
const savePrefs = () => { try { localStorage.setItem('wwerox', JSON.stringify(prefs)); } catch {} };
let lang = prefs.lang === 'ru' ? 'ru' : 'en';
const EN = {
 "Поиск музыки в Telegram": "Find music on Telegram", "@soundcloud_treki_bot — быстрый поиск песен": "@soundcloud_treki_bot — quick song search",
 "Открыть в Telegram": "Open in Telegram",
 "Фон плеера": "Player background", "Пластинка": "Vinyl disc", "Крупная обложка": "Large cover", "Волны": "Waves", "Своё видео": "Custom video",
 "Видео для фона": "Background video", "Выбрать": "Choose",
 "Можно поставить только своё видео — чужие ролики с мультгероями ставить нельзя, это чужой материал.": "You can only set your own video — clips with other people's cartoon characters can't be used, that's someone else's content.",
 "Плавный переход между песнями": "Smooth transition between songs", "Длительность перехода": "Transition length",
 "Вибрация при нажатиях": "Vibration on taps",
 "Не выключать экран во время музыки": "Keep screen on while playing",
 "Открывать последнюю песню при запуске": "Open last song on launch",
 "Начальная вкладка": "Start tab", "Моя музыка": "My music",
 "Не спрашивать при удалении одной песни": "Don't ask when deleting a single song",
 "Сбросить статистику": "Reset statistics", "Сбросить статистику прослушиваний?": "Reset listening statistics?", "Статистика сброшена": "Statistics reset",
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
Object.assign(EN, {
  'Сервисы': 'Services', 'Люди': 'People', 'Аккаунт': 'Account', 'Почта': 'Email', 'Пароль (от 6 символов)': 'Password (6+ characters)',
  'Войти': 'Sign in', 'Зарегистрироваться': 'Sign up', 'Забыли пароль?': 'Forgot password?', 'Выйти': 'Sign out', 'Удалить аккаунт': 'Delete account',
  'Кто видит мою музыку': 'Who can see my music', 'Никто': 'Nobody', 'Только друзья': 'Friends only', 'Все пользователи': 'All users',
  'Видны ник, названия треков, жанры, лайки, плейлисты и ссылки. Аудиофайлы не отправляются.': 'Others see your nickname, track titles, genres, likes, playlists and links. Audio files are not uploaded.',
  'Онлайн-функции ещё не подключены: нужны настройки Firebase.': 'Online features are not connected yet: Firebase settings are required.',
  'Войдите в аккаунт в настройках.': 'Sign in from Settings.', 'Мой код друга': 'My friend code', 'Копировать': 'Copy', 'Код скопирован': 'Code copied',
  'Код друга': 'Friend code', 'Добавить друга': 'Add friend', 'Заявка отправлена': 'Request sent', 'Заявки': 'Requests', 'Принять': 'Accept', 'Отклонить': 'Decline',
  'Друзья': 'Friends', 'Пока нет друзей.': 'No friends yet.', 'Открытые профили': 'Public profiles', 'Жанр, трек или ник, например hardtek': 'Genre, track or nickname, e.g. hardtek',
  'Найти': 'Find', 'Обновить': 'Refresh', 'Профиль закрыт или заявка ещё не принята.': 'This profile is private or your request is not accepted yet.',
  'Любимое': 'Favorites', 'Вся музыка': 'All music', '← Назад': '← Back', 'Удалить из друзей': 'Remove friend', 'Скрыть пользователя': 'Hide user',
  'Добавить себе': 'Add to mine', 'Добавить весь плейлист': 'Add whole playlist', 'Плейлист добавлен': 'Playlist added', 'Из профиля: {0}': 'From profile: {0}',
  'Неверная почта или пароль.': 'Wrong email or password.', 'Не получилось зарегистрироваться. Проверьте почту или попробуйте войти.': 'Sign-up failed. Check the email or try signing in.',
  'Пароль должен быть не короче 6 символов.': 'The password must be at least 6 characters.', 'Слишком много попыток. Подождите.': 'Too many attempts. Please wait.',
  'Ошибка сети или сервера. Попробуйте позже.': 'Network or server error. Try again later.', 'Такой код не найден.': 'Code not found.',
  'Если такой аккаунт есть, письмо для сброса пароля отправлено.': 'If that account exists, a password reset email has been sent.',
  'Сначала введите почту.': 'Enter your email first.', 'Удалить онлайн-аккаунт и профиль? Музыка на телефоне останется.': 'Delete your online account and profile? Music on this phone stays.',
  'Для удаления выйдите, войдите снова и повторите.': 'To delete, sign out, sign in again and retry.', 'Никого не нашлось.': 'No one found.',
});
Object.assign(EN, {
  'Копия библиотеки в аккаунте': 'Library copy in your account', 'Сохранить в аккаунт': 'Save to account', 'Восстановить из аккаунта': 'Restore from account',
  'Названия, плейлисты, лайки, жанры и ссылки сохраняются в аккаунт, читать эту копию можете только вы. Аудиофайлы не отправляются.': 'Titles, playlists, likes, genres and links are saved to your account. Only you can read this copy. Audio files are not uploaded.',
  'В аккаунте есть копия библиотеки. Восстановить её на этот телефон?': 'Your account has a library copy. Restore it to this phone?',
  'Копия сохранена в аккаунт': 'Saved to your account', 'В аккаунте пока нет копии.': 'There is no copy in your account yet.',
  'Автосохранение выключено: сначала восстановите копию или сохраните этот список вместо неё.': 'Auto-save is off: restore the copy first, or save this library over it.',
  'Заменить копию в аккаунте библиотекой этого телефона?': 'Replace the account copy with the library on this phone?',
  'Библиотека слишком большая для копии в аккаунте.': 'The library is too large for an account copy.',
});
Object.assign(EN, {
  'Названия, плейлисты, лайки, жанры, ссылки, ник и аватар сохраняются в аккаунт, читать эту копию можете только вы. Сами аудиофайлы не отправляются.': 'Titles, playlists, likes, genres, links, nickname and avatar are saved to your account. Only you can read this copy. Audio files themselves are not uploaded.',
  'Ник и аватар попадают в копию аккаунта после входа': 'After you sign in, your nickname and avatar are included in the account copy',
  'В копии: плейлисты, лайки, жанры, прослушивания, ссылки, ник и аватар. Аудиофайлы не входят.': 'The copy includes playlists, likes, genres, play counts, links, nickname and avatar. Audio files are not included.',
  'Песен без файла: {0}': 'Songs without a file: {0}', 'Найти на телефоне': 'Find on this phone', 'Скачать снова ({0})': 'Download again ({0})',
  'Поискать на этом телефоне песни без файла ({0})? Приложение попросит доступ к аудио.': 'Search this phone for songs without a file ({0})? The app will ask for access to audio.',
  'Скачать на этот телефон песни: {0}? Сайты: {1}': 'Songs to download to this phone: {0}. Sites: {1}. Continue?',
  'Ищу песни на телефоне…': 'Searching your phone…', 'Найдено и возвращено песен: {0}': 'Songs found and restored: {0}',
  'На телефоне подходящих файлов не нашлось. Их можно добавить кнопкой «+ Музыка».': 'No matching files were found. You can add them with “+ Music”.',
  'Нет доступа к аудио. Разрешите его в настройках приложения или добавьте песни кнопкой «+ Музыка».': 'No access to audio. Allow it in the app settings or add songs with “+ Music”.',
  'Скачиваю {0} из {1}…': 'Downloading {0} of {1}…', 'Скачано: {0}. Не удалось: {1}.': 'Downloaded: {0}. Failed: {1}.',
  'Этой песни пока нет на телефоне. Скачать снова?': 'This song is not on this phone yet. Download it again?',
});
Object.assign(EN, {
  'Автору': 'Support', 'Поддержать автора': 'Support the author', 'Поддержать': 'Donate',
  'W-Werox делает wels wait. Если приложение нравится, можно поддержать любой суммой. Это по желанию: все функции работают и без доната.': 'W-Werox is made by wels wait. If you like the app, you can support it with any amount. It is optional: every feature works without donating.',
  'Сумму вы выберете на странице оплаты. Она откроется в браузере.': 'You choose the amount on the payment page. It opens in your browser.',
  'Ссылка для поддержки скоро появится.': 'The support link is coming soon.',
});
Object.assign(EN, {
  'Настроить звук': 'Sound settings', 'Настроить звук этой песни': 'Sound settings for this song', 'Бас': 'Bass', 'Скорость и тон': 'Speed and pitch', 'Обычный': 'Normal', 'Готово': 'Done',
  'Бас и скорость сохраняются только для этой песни. Сам файл не меняется.': 'Bass and speed are saved for this song only. The file itself is not changed.',
  'Свой фон': 'Custom background', 'Выбрать фото': 'Choose photo', 'Убрать': 'Remove', 'Затемнение фона': 'Background dimming', 'Фон хранится только на этом телефоне.': 'The background stays on this phone only.',
  'Не удалось сохранить фон.': 'Could not save the background.',
  'Отправить файл песни': 'Send song file', 'Отправить с песнями': 'Send with songs',
  'Здесь нет песен с файлами для отправки.': 'There are no song files to send here.',
  'Слишком много за один раз: не больше 50 песен и 200 МБ.': 'Too much at once: up to 50 songs and 200 MB.',
  'Готовлю файлы…': 'Preparing files…', 'Не удалось подготовить файлы. Проверьте свободное место.': 'Could not prepare the files. Check free space.',
  'Песен без файла не будет в отправке: {0}. Продолжить?': 'Songs without a file will not be sent: {0}. Continue?',
  'Отправка файлов здесь не поддерживается.': 'Sending files is not supported here.',
  '«Поделиться» отправляет только список. «Отправить с песнями» отправляет список и файлы. Получатель импортирует playlist.txt и добавляет песни через «+ Музыка».': '“Share” sends only the list. “Send with songs” sends the list and the files. The recipient imports playlist.txt and adds the songs with “+ Music”.',
});
Object.assign(EN, {
  'Громкость': 'Volume', 'Только для этой песни': 'Only for this song', 'Громкость всех песен': 'Volume for all songs',
  'Сейчас меняется громкость всех песен без своей настройки.': 'You are changing the volume of all songs that have no setting of their own.',
  'Эта громкость действует только для этой песни.': 'This volume applies to this song only.',
  'Выше 200% звук может искажаться. Громкий звук вредит слуху, особенно в наушниках, и может повредить динамик.': 'Above 200% the sound may distort. Loud sound can damage your hearing, especially with headphones, and may damage the speaker.',
});
Object.assign(EN, {
  'Открыть в приложении Telegram': 'Open in the Telegram app', 'Открыть в браузере': 'Open in browser',
  'Скопировать ссылку': 'Copy link', 'Ссылка скопирована': 'Link copied',
});
Object.assign(EN, {
  'Поиск музыки': 'Music finder', 'Слушать': 'Listen', 'Нажмите на круг, чтобы распознать песню вокруг': 'Tap the circle to identify the song around you',
  '🎬 Найти по видео или аудио': '🎬 Find from video or audio', 'Отмена': 'Cancel',
  'Распознавание может ошибаться или не найти песню: ремиксы, шум и изменённая скорость мешают. Нужен интернет. В сервис AudD отправляется только короткий звуковой фрагмент, видео целиком не отправляется.': 'Recognition can be wrong or find nothing: remixes, noise and changed speed make it harder. Internet is required. Only a short audio clip is sent to AudD, not the whole video.',
  'Ключи сервисов': 'Service keys', 'Для распознавания нужен ваш токен AudD. Для скачивания нужен Client ID Jamendo. Они хранятся только на этом телефоне. Никому их не отправляйте.': 'Recognition needs your AudD token. Downloading needs a Jamendo Client ID. They are stored on this phone only. Do not send them to anyone.',
  'Токен AudD': 'AudD token', 'Получить токен AudD': 'Get an AudD token', 'Client ID Jamendo': 'Jamendo Client ID', 'Получить Client ID Jamendo': 'Get a Jamendo Client ID',
  'Сначала вставьте токен AudD в разделе «Ключи сервисов».': 'First paste your AudD token under “Service keys”.',
  'Разрешите доступ к микрофону…': 'Allow microphone access…', 'Слушаю… {0} с': 'Listening… {0} s',
  'Нет доступа к микрофону. Разрешите его в настройках приложения.': 'No microphone access. Allow it in the app settings.', 'Не получилось записать звук.': 'Could not record audio.',
  'Файл больше 80 МБ. Обрежьте видео и попробуйте снова.': 'The file is larger than 80 MB. Trim the video and try again.', 'Достаю звук из файла…': 'Extracting audio from the file…',
  'Не удалось достать звук из этого файла. Попробуйте MP4 со звуком.': 'Could not get audio from this file. Try an MP4 with sound.',
  'Слышна только тишина. Сделайте звук громче и попробуйте снова.': 'Only silence is heard. Turn the sound up and try again.', 'Ищу песню… фрагмент {0} из {1}': 'Searching… clip {0} of {1}',
  'AudD не принял токен. Проверьте его.': 'AudD rejected the token. Check it.', 'Закончились запросы AudD или не указан токен.': 'AudD requests have run out or the token is missing.',
  'Сервис распознавания вернул ошибку {0}': 'The recognition service returned error {0}', 'Песня не найдена. Попробуйте другой фрагмент, где музыка громче и без голоса.': 'Song not found. Try another part where the music is louder and has no speech.',
  'Нет связи с сервисом распознавания. Проверьте интернет.': 'Cannot reach the recognition service. Check your internet.',
  'Эта песня уже есть в вашей библиотеке.': 'This song is already in your library.', 'Все площадки': 'All platforms', 'страница песни от AudD': 'song page from AudD', 'Открыть': 'Open',
  'слушать или купить': 'listen or buy', 'покупка у автора, если он там есть': 'buy from the artist, if available', 'слушать в сервисе': 'listen in the service',
  'Скачать в приложении': 'Download in the app', 'Где слушать или купить': 'Where to listen or buy', 'Нашёл! Проверьте, та ли это песня.': 'Found it! Check that this is the right song.',
  'Чтобы проверить, можно ли скачать песню с Jamendo, добавьте Client ID в «Ключи сервисов».': 'To check whether Jamendo offers a download, add a Client ID under “Service keys”.',
  'Проверяю Jamendo…': 'Checking Jamendo…', 'На Jamendo нет этой песни с разрешением на скачивание.': 'Jamendo has no downloadable copy of this song.',
  '⬇︎ Скачать': '⬇︎ Download', 'Условия лицензии': 'License terms', 'Не удалось проверить Jamendo. Проверьте интернет и Client ID.': 'Could not check Jamendo. Check your internet and Client ID.',
});
Object.assign(EN, {
  'Плеер': 'Player', 'Свернуть': 'Collapse', 'Сейчас играет': 'Now playing',
  'Без повтора': 'Repeat off', 'Повтор всего списка': 'Repeat the whole list', 'Эта песня по кругу': 'Looping this song', 'Повтор песни': 'Loop song',
  'Музыка': 'Music', '{0} • плейлистов: {1}': '{0} • playlists: {1}',
  'Здесь плейлисты с этого телефона и из копии вашего аккаунта. Серые нужно скачать.': 'Playlists from this phone and from your account copy. Grey ones need downloading.',
  'Сначала восстановите копию или сохраните библиотеку в настройках: пока плейлисты не сохраняются в аккаунт.': 'Restore the copy or save the library in Settings first: playlists are not being saved to the account yet.',
  'На телефоне {0} из {1}': '{0} of {1} on this phone', '⬇︎ Скачать': '⬇︎ Download', '⬇︎ Скачать плейлист ({0})': '⬇︎ Download playlist ({0})',
  'Плейлист готов: все песни на телефоне.': 'Playlist ready: all songs are on this phone.',
  'На телефоне {0} из {1}. У остальных нет рабочей ссылки: добавьте их файлы кнопкой «+ Музыка».': '{0} of {1} are on this phone. The rest have no working link: add their files with “+ Music”.',
  'Плейлисты из аккаунта лежат в папке «Музыка» на вкладке «Плейлисты».': 'Your account playlists are in the “Music” folder on the Playlists tab.',
});
Object.assign(EN, { '🎚 Настроить звук этой песни': '🎚 Sound settings for this song' });
Object.assign(EN, {
  '🎧 8D звук': '🎧 8D audio', '💎 Чистый звук': '💎 Clear sound', '✨ Авто-настройка': '✨ Auto setup',
  'Слушайте 8D в наушниках: звук плавно ходит из уха в ухо.': 'Use headphones for 8D: the sound moves smoothly from ear to ear.',
  'Анализирую песню…': 'Analysing the song…', 'Не получилось проанализировать этот файл.': 'Could not analyse this file.',
  'Баса в песне много': 'This song has a lot of bass', 'Баса в песне в меру': 'This song has a moderate amount of bass', 'Баса в песне мало': 'This song has little bass',
  '{0}. Поставил: бас +{1} дБ, громкость {2}%, чистый звук.': '{0}. Set: bass +{1} dB, volume {2}%, clear sound.',
  'Где в песне бас: чем выше полоска, тем он сильнее. Нажмите, чтобы перемотать.': 'Where the bass is: the taller the bar, the stronger it is. Tap to seek.',
  'Бас, скорость, 8D и чистый звук сохраняются только для этой песни. Сам файл не меняется.': 'Bass, speed, 8D and clear sound are saved for this song only. The file itself is not changed.',
});
Object.assign(EN, {
  'Выбрано: {0}': 'Selected: {0}', 'Все': 'All',
  'Вы точно хотите их удалять?': 'Are you sure you want to delete them?', 'и ещё {0}': 'and {0} more',
  'Удалено песен: {0}': 'Songs deleted: {0}', 'Добавлено песен: {0}': 'Songs added: {0}', 'Куда добавить выбранные?': 'Where to add the selected songs?',
  'Песни уже удалены из библиотеки и плейлистов. Файлы на телефоне вне приложения не затронуты.': 'The songs are removed from the library and playlists. Files outside the app are not touched.',
});
const tr = (key, ...v) => ((lang === 'en' && EN[key]) || key).replace(/\{(\d)\}/g, (m, i) => v[i]);
// Источник хранится по-русски, а показывается на выбранном языке
let sourceText = s => !s ? '' : s.startsWith('Скачано с ') ? tr('Скачано с {0}', s.slice(10)) : tr(s);
let db, tracks = [], playlists = [], openPl = null;
let queue = [], pos = -1, shuffle = false, repeat = 'off';
let listened = 0, counted = false, lastTime = 0;
const urls = new Map(); // id -> blob URL (текущий и соседние треки)

/* ---------- Хранилище (IndexedDB, работает без интернета) ---------- */
const req = r => new Promise((ok, no) => { r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
function openDb() {
  const r = indexedDB.open('my-music', 2);
  r.onupgradeneeded = e => {
    // Важно: на телефонах, где база уже существует (версия 1), нельзя трогать старые
    // хранилища заново — IndexedDB выдаёт ошибку и ломает открытие базы, а вместе
    // с ним и всю библиотеку. Создаём только то, чего ещё не было.
    if (e.oldVersion < 1) {
      r.result.createObjectStore('tracks', { keyPath: 'id' });
      r.result.createObjectStore('audio');
      r.result.createObjectStore('playlists', { keyPath: 'id' });
    }
    if (e.oldVersion < 2) r.result.createObjectStore('media');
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
    const base = f.name.replace(/\.[^.]+$/, '');
    const t = { id: uid(), title: base, file: base, added: Date.now(), source, ...tags };
    try {
      await new Promise((ok, no) => {
        const tx = db.transaction(['tracks', 'audio'], 'readwrite');
        tx.objectStore('tracks').put(t);
        tx.objectStore('audio').put(f, t.id);
        tx.oncomplete = ok; tx.onabort = () => no(tx.error);
      });
      // Если в плейлисте уже есть трек с таким названием без файла, привязываем его
      const stub = tracks.find(x => x.missing && sameSong(x, base));
      if (stub) {
        t.title = stub.title; if (stub.url) t.url = stub.url;
        t.liked = stub.liked; t.plays = stub.plays || 0; if (stub.fx) t.fx = stub.fx; t.genre = t.genre || stub.genre;
        await saveTrack(t); await replaceTrack(stub.id, t.id);
      }
      tracks.push(t); saved.push(t);
    } catch { failed++; }
  }
  if (failed) alert(tr('Не удалось сохранить файлов: {0}. Проверьте свободное место.', failed));
  render(); ensureCovers();
  return saved;
}
const norm = s => s.trim().toLowerCase();
// Имя файла надёжнее названия: название пользователь мог изменить
const songKey = s => norm(String(s || '').normalize('NFC'));
const sameSong = (t, name) => songKey(t.file) === songKey(name) || songKey(t.title) === songKey(name);
// Возвращает файл в уже существующий трек: плейлисты и лайки остаются на месте
async function attachFile(t, blob) {
  const full = { ...t }; delete full.missing;
  await new Promise((ok, no) => {
    const tx = db.transaction(['tracks', 'audio'], 'readwrite');
    tx.objectStore('tracks').put(full);
    tx.objectStore('audio').put(blob, t.id);
    tx.oncomplete = ok; tx.onabort = () => no(tx.error);
  });
  delete t.missing; delete t.coverChecked; render(); ensureCovers();
}
const saveTrack = t => req(store('tracks', 'readwrite').put(t));

/* ---------- Обложки, вшитые в аудиофайлы ---------- */
const ascii = (a, i, n) => String.fromCharCode(...a.subarray(i, i + n));
const u32 = (a, i) => a[i] * 16777216 + (a[i + 1] << 16) + (a[i + 2] << 8) + a[i + 3];
const bytesOf = async (blob, from, to) => new Uint8Array(await blob.slice(from, to).arrayBuffer());
function apicImage(d) {
  const enc = d[0]; let i = d.indexOf(0, 1) + 1;   // после MIME
  if (i <= 0) return null;
  i++;                                             // тип картинки
  if (enc === 1 || enc === 2) { while (i + 1 < d.length && (d[i] || d[i + 1])) i += 2; i += 2; }
  else { while (i < d.length && d[i]) i++; i++; }
  return i < d.length ? d.subarray(i) : null;
}
async function findPicture(blob) {
  const h = await bytesOf(blob, 0, 12);
  if (ascii(h, 0, 3) === 'ID3' && (h[3] === 3 || h[3] === 4)) {
    const safe = (a, i) => (a[i] << 21) | (a[i + 1] << 14) | (a[i + 2] << 7) | a[i + 3];
    const d = await bytesOf(blob, 10, 10 + Math.min(safe(h, 6), 12e6));
    for (let i = 0; i + 10 <= d.length;) {
      const id = ascii(d, i, 4), size = h[3] === 4 ? safe(d, i + 4) : u32(d, i + 4);
      if (!/^[A-Z0-9]{4}$/.test(id) || size <= 0 || i + 10 + size > d.length) break;
      if (id === 'APIC') return apicImage(d.subarray(i + 10, i + 10 + size));
      i += 10 + size;
    }
  } else if (ascii(h, 0, 4) === 'fLaC') {
    for (let at = 4, n = 0; n < 64; n++) {
      const b = await bytesOf(blob, at, at + 4); if (b.length < 4) break;
      const size = (b[1] << 16) + (b[2] << 8) + b[3];
      if ((b[0] & 127) === 6) {
        const d = await bytesOf(blob, at + 4, at + 4 + size);
        let i = 8 + u32(d, 4); i += 4 + u32(d, i) + 16;
        return d.subarray(i + 4, i + 4 + u32(d, i));
      }
      if (b[0] & 128) break;
      at += 4 + size;
    }
  } else if (ascii(h, 4, 4) === 'ftyp') {
    for (let at = 0, n = 0; at < blob.size && n < 64; n++) {
      const b = await bytesOf(blob, at, at + 16); if (b.length < 8) break;
      let size = u32(b, 0);
      if (size === 1) size = u32(b, 8) * 4294967296 + u32(b, 12);
      if (size < 8) break;
      if (ascii(b, 4, 4) === 'moov') return mp4Picture(await bytesOf(blob, at + 8, at + Math.min(size, 16e6)));
      at += size;
    }
  }
  return null;
}
function mp4Picture(d, path = ['udta', 'meta', 'ilst', 'covr', 'data']) {
  for (let i = 0; i + 8 <= d.length;) {
    const size = u32(d, i); if (size < 8) break;
    if (ascii(d, i + 4, 4) === path[0]) {
      const body = d.subarray(i + 8, i + size);
      if (path.length === 1) return body.subarray(8);
      return mp4Picture(path[0] === 'meta' ? body.subarray(4) : body, path.slice(1));
    }
    i += size;
  }
  return null;
}
// Уменьшаем до квадрата, чтобы список не тормозил
async function squareJpeg(source, side) {
  const img = await createImageBitmap(source), s = Math.min(img.width, img.height);
  const canvas = document.createElement('canvas'); canvas.width = canvas.height = side;
  canvas.getContext('2d').drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, side, side);
  return canvas.toDataURL('image/jpeg', 0.82);
}
let coverJob = null;
function ensureCovers() {
  if (coverJob) return coverJob;
  coverJob = (async () => {
    let t, changed = 0;
    while ((t = tracks.find(x => !x.link && !x.missing && !x.coverChecked))) {
      let cover = '';
      try {
        const blob = await req(store('audio').get(t.id));
        const picture = blob && await findPicture(blob);
        if (picture?.length) cover = await squareJpeg(new Blob([picture]), 192);
      } catch {}
      t.coverChecked = true;
      if (!tracks.includes(t)) continue;
      if (cover) { t.cover = cover; changed++; }
      await saveTrack(t);
      if (cover && queue[pos] === t.id) { showCover(t); syncNative(); }
      if (changed === 4) { changed = 0; render(); }
    }
    if (changed) render();
  })().catch(() => {}).finally(() => { coverJob = null; });
  return coverJob;
}
function showCover(t) {
  $('cover').style.backgroundImage = t?.cover ? `url(${t.cover})` : '';
  $('cover').classList.toggle('pic', !!t?.cover);
}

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

async function removeTrack(t, ask = true) {
  if (ask && !prefs.quickDel && !confirm(tr('Удалить «{0}»?', t.title))) return;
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
  if (ask) render();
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
  if (i < 0 || i >= queue.length) { if (repeat === 'off') return -1; i = (i + queue.length) % queue.length; }
  return i;
}
// Соседние треки готовим заранее: при выключенном экране переключение должно быть мгновенным
async function preload() {
  const keep = [pos, step(1), step(-1)].filter(i => i >= 0).map(i => queue[i]);
  for (const [id, u] of urls) if (!keep.includes(id)) { URL.revokeObjectURL(u); urls.delete(id); }
  await Promise.all(keep.map(loadUrl));
}
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
// speed = 0 и volume = 0 означают «как в общих настройках»
function fxOf(t) {
  const f = t?.fx || {};
  return { bass: clamp(Number(f.bass) || 0, 0, 12), speed: Number(f.speed) ? clamp(Number(f.speed), 0.5, 1.5) : 0,
    volume: Number(f.volume) ? clamp(Number(f.volume), 1, 5) : 0, d8: f.d8 ? 1 : 0 };
}
const hasFx = f => !!(f.bass || f.speed || f.volume || f.d8);
const globalVolume = () => clamp(Number(prefs.volume) || 1, 1, 5);
const volumeOf = t => fxOf(t).volume || globalVolume();
// Кривая для WaveShaper. Вход уменьшается в range раз, потому что узел принимает только -1..1
function curveOf(range, shape) {
  const c = new Float32Array(4097);
  for (let i = 0; i < c.length; i++) c[i] = shape((i / 2048 - 1) * range);
  return c;
}
// Ниже knee сигнал не меняется, выше плавно прижимается и не превышает knee + room
const soft = (knee, room) => x => { const a = Math.abs(x); return Math.sign(x) * (a <= knee ? a : knee + room * Math.tanh((a - knee) / room)); };
/* Цепочка. Низ отделяется от остальной музыки и усиливается сам по себе:
   у него свой потолок, поэтому голос и мелодию не приходится делать тише. */
// Цепочка переписана заново: прежняя версия усиливала бас фильтром с неправильным
// параметром (Q в минусе вместо нуля), из-за чего на стыке частот возникал горб —
// он и звучал как гул и помехи. Здесь оба фильтра имеют обычную, «ровную» добротность,
// а генератор призвуков баса (источник лишних искажений) убран совсем.
function buildChain(c) {
  const node = (kind, props = {}) => {
    const n = c['create' + kind]();
    for (const [key, value] of Object.entries(props)) n[key] instanceof AudioParam ? n[key].value = value : n[key] = value;
    return n;
  };
  const join = (...list) => list.reduce((a, b) => (a.connect(b), b));
  const gain = value => node('Gain', { gain: value });
  const shaper = (range, shape, oversample = 'none') => node('WaveShaper', { curve: curveOf(range, shape), oversample });
  const FLAT = Math.SQRT1_2; // обычная «ровная» добротность, без резонансного горба
  const split = type => node('BiquadFilter', { type, frequency: 150, Q: FLAT });
  const input = gain(1), mix = gain(1);
  // Убирает возможный постоянный сдвиг и сверхнизкий гул из самой записи
  const floor = node('BiquadFilter', { type: 'highpass', frequency: 20, Q: FLAT });
  input.connect(floor);

  const rest = split('highpass');
  const mud = node('BiquadFilter', { type: 'peaking', frequency: 320, Q: 0.9 });
  const presence = node('BiquadFilter', { type: 'peaking', frequency: 3000, Q: 0.8 });
  const air = node('BiquadFilter', { type: 'highshelf', frequency: 7500 });
  join(floor, rest, mud, presence, air, mix);

  const low = split('lowpass'), boost = gain(1), RANGE = 4;
  const down = gain(1 / RANGE), ceiling = shaper(RANGE, soft(0.5, 0.3));
  join(floor, low, boost, down, ceiling, mix);

  // 8D: звук плавно ходит между ушами, лёгкое эхо добавляет объём.
  // Реверб (Convolver) — самый тяжёлый узел для процессора, поэтому он физически
  // подключается только когда 8D реально включён, а не просто приглушается громкостью —
  // иначе он молотит постоянно и на слабом/фоновом процессе это звучит как подвисания.
  const out = gain(1);
  let d8on = false, turn = null, depth = null;
  const panner = node('StereoPanner'), around = gain(1.25);
  const room = node('Convolver'), length = Math.floor(c.sampleRate * 1.1), tail = c.createBuffer(2, length, c.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const data = tail.getChannelData(ch); let seed = 7 + ch * 31;
    for (let i = 0; i < length; i++) { seed = (seed * 16807) % 2147483647; data[i] = (seed / 1073741823.5 - 1) * Math.pow(1 - i / length, 3); }
  }
  room.buffer = tail;
  const wet = gain(0.16);
  panner.connect(around); around.connect(out); panner.connect(room); room.connect(wet); wet.connect(out);
  function setD8(on) {
    if (on === d8on) return; d8on = on;
    if (on) {
      mix.disconnect(out); mix.connect(panner);
      turn = node('Oscillator', { frequency: 0.11 }); depth = gain(0.92);
      turn.connect(depth); depth.connect(panner.pan); turn.start();
    } else {
      try { mix.disconnect(panner); } catch {}
      mix.connect(out);
      try { turn?.stop(); turn?.disconnect(); depth?.disconnect(); } catch {}
      turn = depth = null;
    }
  }
  mix.connect(out);

  const volumeGain = gain(1);
  const limiter = node('DynamicsCompressor', { threshold: -4, knee: 6, ratio: 8, attack: 0.006, release: 0.25 });
  join(out, volumeGain, limiter, gain(0.5), shaper(2, soft(0.8, 0.18), '4x'), c.destination);

  // «Чистый звук» больше не переключатель — лёгкая коррекция тембра встроена всегда
  mud.gain.value = -2; presence.gain.value = 2; air.gain.value = 3;
  return { input, volume: volumeGain, boost, around, set({ bass, volume, d8 }) {
    boost.gain.value = Math.pow(10, bass / 20);
    setD8(!!d8);
    volumeGain.gain.value = volume;
  } };
}
let actx = null, chain = null, sourceNode = null, processed = null;
// Звуковая цепочка создаётся только когда впервые понадобилась обработка
let analyser = null, barEls = null, barsRAF = 0;
function soundGraph() {
  if (actx) return true;
  try {
    const c = new (window.AudioContext || window.webkitAudioContext)();
    const built = buildChain(c);
    sourceNode = c.createMediaElementSource(audio);
    // Пока ничего не решили — звук идёт напрямую, без обработки, чтобы не пропасть
    sourceNode.connect(c.destination); processed = false;
    // Анализатор слушает звук ДО обработки и ни на что не влияет — только для полоски «сейчас играет»
    analyser = c.createAnalyser(); analyser.fftSize = 1024; analyser.smoothingTimeConstant = 0.55;
    sourceNode.connect(analyser);
    c.onstatechange = () => { if (c.state !== 'running' && !audio.paused) c.resume().catch(() => {}); };
    actx = c; chain = built; return true;
  } catch { return false; }
}
function startBars() {
  if (!soundGraph() || !analyser) return;
  if (!barEls) barEls = [...document.querySelectorAll('#wave i')];
  $('player').classList.add('live-wave');
  const data = new Uint8Array(analyser.frequencyBinCount);
  const prev = new Float32Array(barEls.length);
  const loop = () => {
    if (audio.paused || !$('player').open) { barsRAF = 0; $('player').classList.remove('live-wave'); return; }
    analyser.getByteFrequencyData(data);
    for (let i = 0; i < barEls.length; i++) {
      // Квадратичная развёртка: больше полосок приходится на низкие частоты (бас), где удар виднее всего
      const bin = Math.min(data.length - 1, Math.floor(Math.pow(i / (barEls.length - 1), 2) * data.length * 0.5));
      const v = data[bin] / 255;
      const s = prev[i] + (Math.max(0.12, v) - prev[i]) * 0.5; prev[i] = s;
      barEls[i].style.transform = `scaleY(${s.toFixed(3)})`;
    }
    barsRAF = requestAnimationFrame(loop);
  };
  cancelAnimationFrame(barsRAF); barsRAF = requestAnimationFrame(loop);
}
function stopBars() {
  cancelAnimationFrame(barsRAF); barsRAF = 0;
  $('player').classList.remove('live-wave');
  if (barEls) for (const b of barEls) b.style.transform = '';
}
audio.addEventListener('play', () => { if ($('player').open) startBars(); });
audio.addEventListener('pause', stopBars);
function applyFx(t) {
  const f = fxOf(t), volume = volumeOf(t);
  // Свой speed меняет и тон, как в sped up / slowed
  audio.preservesPitch = !f.speed;
  audio.defaultPlaybackRate = audio.playbackRate = f.speed || Number(prefs.speed) || 1;
  const needed = !!(f.bass || f.d8 || volume > 1);
  if ((needed || actx) && soundGraph()) {
    chain.set({ ...f, volume });
    // Без эффектов звук идёт напрямую, без фильтров и ограничителя
    if (processed !== needed) {
      sourceNode.disconnect(); sourceNode.connect(needed ? chain.input : actx.destination); processed = needed;
    }
    actx.resume().catch(() => {});
  }
}
function fxNote(t) {
  const f = fxOf(t);
  return [f.bass ? `Bass +${f.bass}` : '', f.d8 ? '8D' : '', f.speed && f.speed !== 1 ? `×${f.speed}` : '', f.volume ? `🔊 ${Math.round(f.volume * 100)}%` : ''].filter(Boolean).join(' ');
}
let fxTrack = null;
function fxView() {
  const f = fxOf(fxTrack), rate = f.speed || Number(prefs.speed) || 1;
  $('fxBass').value = f.bass; $('fxSpeed').value = Math.round(rate * 100);
  $('fxBassVal').textContent = '+' + f.bass + ' dB'; $('fxSpeedVal').textContent = '×' + rate.toFixed(2);
  const volume = volumeOf(fxTrack);
  $('fxVolume').value = Math.round(volume * 100); $('fxVolumeVal').textContent = Math.round(volume * 100) + '%';
  $('fxOnly').checked = !!f.volume;
  $('fxScope').textContent = tr(f.volume ? 'Эта громкость действует только для этой песни.' : 'Сейчас меняется громкость всех песен без своей настройки.');
  $('loudWarn').hidden = volume <= 2;
  $('p8d').classList.toggle('active', !!f.d8);
  $('hint8d').hidden = !f.d8;
  $('pBass').classList.toggle('active', f.bass >= 8);
  $('pFast').classList.toggle('active', rate === 1.25);
  $('pSlow').classList.toggle('active', rate === 0.8);
}
async function setFx(change, save = true) {
  const t = fxTrack; if (!t) return;
  t.fx = { ...fxOf(t), ...change };
  if (!hasFx(t.fx)) delete t.fx;
  if (queue[pos] === t.id) applyFx(t);
  fxView();
  if (save) { await saveTrack(t); render(); syncNative(); }
}
function openFx(t) {
  if (!t) return;
  if (!playable(t.id)) return alert(tr('Здесь нет треков с аудиофайлами.'));
  if (queue[pos] !== t.id) playList(tracks.map(x => x.id), t.id);
  if (fxTrack !== t) { showBassMap([]); $('autoText').textContent = ''; }
  fxTrack = t; $('fxTitle').textContent = t.title; fxView(); $('fx').showModal();
}
// Бас и скорость можно сочетать, например Bass boosted + Speed up
// Bass boosted: усиливает бас, поднимает громкость песни и включает чистый звук. Повторное нажатие всё возвращает
$('pBass').onclick = () => fxOf(fxTrack).bass >= 8 ? setFx({ bass: 0, volume: 0 })
  : setFx({ bass: 10, volume: globalVolume() >= 1.5 ? 0 : 1.5 });
$('pFast').onclick = () => setFx({ speed: fxOf(fxTrack).speed === 1.25 ? 0 : 1.25 });
$('pSlow').onclick = () => setFx({ speed: fxOf(fxTrack).speed === 0.8 ? 0 : 0.8 });
$('pNone').onclick = () => { $('autoText').textContent = ''; setFx({ bass: 0, speed: 0, volume: 0, d8: 0 }); };
$('p8d').onclick = () => setFx({ d8: fxOf(fxTrack).d8 ? 0 : 1 });
$('pAuto').onclick = () => autoSetup(fxTrack);

/* --- Авто-настройка: разбор самой песни на телефоне, без интернета --- */
const MAP_BARS = 56;
function analyseSong(samples, rate) {
  // Два одинаковых простых фильтра оставляют в основном частоты ниже 150 Гц
  const k = 1 - Math.exp(-2 * Math.PI * 150 / rate), size = Math.floor(rate * 0.4), blocks = [];
  let a = 0, b = 0;
  for (let start = 0; start + size <= samples.length; start += size) {
    let all = 0, low = 0;
    for (let i = start; i < start + size; i++) {
      const x = samples[i]; a += k * (x - a); b += k * (a - b);
      all += x * x; low += b * b;
    }
    blocks.push({ all: all / size, low: low / size });
  }
  if (!blocks.length) return null;
  // Тишина и тихие вступления не должны влиять на выбор: берётся громкая половина песни
  const loud = [...blocks].sort((x, y) => y.all - x.all).slice(0, Math.ceil(blocks.length / 2));
  const all = loud.reduce((n, x) => n + x.all, 0) / loud.length, low = loud.reduce((n, x) => n + x.low, 0) / loud.length;
  if (all < 1e-7) return null;
  const share = low / all, level = 10 * Math.log10(all);
  const bass = share > 0.5 ? 4 : share > 0.25 ? 6 : 9;
  const volume = Math.round(clamp(Math.pow(10, (-11 - level) / 20), 1, 2) * 10) / 10;
  const map = Array.from({ length: Math.min(MAP_BARS, blocks.length) }, (_, i, list) => {
    const n = Math.min(MAP_BARS, blocks.length), part = blocks.slice(Math.floor(i * blocks.length / n), Math.floor((i + 1) * blocks.length / n));
    return Math.sqrt(Math.max(...part.map(x => x.low)));
  });
  const top = Math.max(...map) || 1;
  return { share, level, bass, volume, map: map.map(x => x / top), kind: share > 0.5 ? 'Баса в песне много' : share > 0.25 ? 'Баса в песне в меру' : 'Баса в песне мало' };
}
function showBassMap(map) {
  $('bassMap').replaceChildren(...map.map((v, i) => {
    const bar = el('i', '', v > 0.65 ? 'hit' : '');
    bar.style.height = 8 + v * 92 + '%'; bar.style.animationDelay = i * 8 + 'ms'; return bar;
  }));
  $('mapBox').hidden = !map.length;
}
$('bassMap').onclick = e => {
  if (queue[pos] !== fxTrack?.id || !audio.duration) return;
  const box = $('bassMap').getBoundingClientRect();
  audio.currentTime = clamp((e.clientX - box.left) / box.width, 0, 0.999) * audio.duration;
};
let analysing = false;
async function autoSetup(t) {
  if (!t || analysing) return;
  analysing = true; $('pAuto').disabled = true; $('autoText').textContent = tr('Анализирую песню…');
  try {
    const blob = await req(store('audio').get(t.id));
    if (!blob || blob.size > 60 * 1024 * 1024) throw new Error('file');
    const result = analyseSong(await decodeSamples(blob), SAMPLE_RATE);
    if (!result) throw new Error('silent');
    // Пока шёл разбор, могли открыть настройки другой песни
    if (fxTrack !== t) return;
    // Если общая громкость уже выше нужной, она не понижается
    const volume = Math.max(result.volume, globalVolume());
    await setFx({ bass: result.bass, volume: volume > globalVolume() ? volume : 0 });
    showBassMap(result.map);
    $('autoText').textContent = tr('{0}. Поставил: бас +{1} дБ, громкость {2}%, чистый звук.', tr(result.kind), result.bass, Math.round(volume * 100));
  } catch { if (fxTrack === t) $('autoText').textContent = tr('Не получилось проанализировать этот файл.'); }
  finally { analysing = false; $('pAuto').disabled = false; }
}
// Общая громкость действует на все песни, у которых нет своей
function setGlobalVolume(v) {
  prefs.volume = clamp(v, 1, 5); savePrefs();
  applyFx(byId(queue[pos])); volumeView(); if (fxTrack && $('fx').open) fxView();
}
function volumeView() {
  const percent = Math.round(globalVolume() * 100);
  $('allVolume').value = percent; $('allVolumeVal').textContent = percent + '%';
  $('allWarn').hidden = percent <= 200;
}
const changeVolume = (e, save) => {
  const v = e.target.value / 100;
  $('fxOnly').checked ? setFx({ volume: v }, save) : setGlobalVolume(v);
};
$('fxVolume').oninput = e => changeVolume(e, false);
$('fxVolume').onchange = e => changeVolume(e, true);
// Включили «только для этой песни»: берётся текущая громкость. Выключили: песня снова следует общей
$('fxOnly').onchange = e => setFx({ volume: e.target.checked ? globalVolume() : 0 });
$('allVolume').oninput = e => setGlobalVolume(e.target.value / 100);
volumeView();
$('fxBass').oninput = e => setFx({ bass: Number(e.target.value) }, false);
$('fxSpeed').oninput = e => setFx({ speed: e.target.value / 100 }, false);
$('fxBass').onchange = e => setFx({ bass: Number(e.target.value) });
$('fxSpeed').onchange = e => setFx({ speed: e.target.value / 100 });
$('fxNow').onclick = () => openFx(byId(queue[pos]));

function playAt(i) {
  if (i < 0 || !queue[i]) return;
  pos = i;
  const id = queue[i];
  const start = url => {
    if (queue[pos] !== id || !url) return;
    audio.src = url; audio.volume = 1; fadingOut = false; burstWanted = true;
    applyFx(byId(id));
    audio.play().catch(() => {});
    listened = 0; counted = false; lastTime = 0;
    showIsland(byId(id)); showCover(byId(id));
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
// Повтор: выкл → весь список → одна песня
const REPEAT_TEXT = { off: 'Без повтора', all: 'Повтор всего списка', one: 'Эта песня по кругу' };
function setRepeat(mode) {
  repeat = REPEAT_TEXT[mode] ? mode : 'off';
  prefs.repeat = repeat; savePrefs(); repeatView();
  if (pos >= 0) { preload(); syncNative(); }
}
function repeatView() {
  $('repeat').dataset.mode = repeat; $('repeat').classList.toggle('active', repeat !== 'off');
  $('repeatLabel').textContent = tr(REPEAT_TEXT[repeat]);
}
$('repeat').onclick = () => setRepeat({ off: 'all', all: 'one', one: 'off' }[repeat]);
audio.onended = () => {
  if (sleepAtEnd) { stopSleep(); return toast(tr('Таймер выключил музыку')); }
  if (repeat === 'one') { audio.currentTime = 0; listened = 0; counted = false; lastTime = 0; audio.play().catch(() => {}); return; }
  playAt(step(1));
};
audio.onplay = () => { actx?.resume().catch(() => {}); setPlayIcon(); syncNative(); };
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
// Плавный переход: громкость самого элемента <audio> тихо убывает перед концом песни,
// а новая песня, как обычно, начинается с полной громкости — без щелчка и резкого обрыва
let fadingOut = false;
audio.addEventListener('timeupdate', () => {
  if (!prefs.crossfade || !audio.duration) return;
  const left = audio.duration - audio.currentTime, dur = prefs.cfDur || 3;
  if (repeat !== 'one' && left <= dur && left >= 0) {
    fadingOut = true;
    audio.volume = Math.max(0.05, left / dur);
  } else if (fadingOut && left > dur) { audio.volume = 1; fadingOut = false; }
});

function setPlayIcon() {
  $('play').textContent = audio.paused ? '▶\uFE0E' : '⏸\uFE0E';
  $('island').classList.toggle('is-playing', !audio.paused);
  $('player').classList.toggle('is-playing', !audio.paused);
}
function subtitle(t) { return [t.artist, tr(t.genre || 'Без жанра')].filter(Boolean).join(' • '); }
function showIsland(t) {
  $('now').textContent = t.title; $('nowSub').textContent = subtitle(t);
  $('island').classList.remove('off'); document.body.classList.add('playing-bar');
  $('info').classList.remove('swap'); void $('info').offsetWidth; $('info').classList.add('swap');
  playerView(t);
}
function hideIsland() {
  $('island').classList.add('off'); document.body.classList.remove('playing-bar'); $('player').close();
  window.Android?.stop();
}
// Передаём состояние системному плееру Android (шторка и экран блокировки)
let sentCover = '';
function syncNative() {
  const t = byId(queue[pos]);
  window.Android?.setSpeed?.(audio.playbackRate);
  if (t && window.Android?.setCover) {
    const picture = t.cover || artFor(t.title);
    if (sentCover !== picture) { sentCover = picture; window.Android.setCover(picture); }
  }
  window.Android?.setLoop?.(repeat === 'one');
  if (t && audio.src) window.Android?.update(t.title, (repeat === 'one' ? '🔂 ' : '') + subtitle(t), !audio.paused,
    audio.currentTime || 0, isFinite(audio.duration) ? audio.duration : 0);
}
window.nativeCmd = (cmd, seconds) => {
  if (cmd === 'play') audio.play().catch(() => {});
  if (cmd === 'pause') audio.pause();
  if (cmd === 'next') playAt(step(1));
  if (cmd === 'prev') audio.currentTime > 3 ? audio.currentTime = 0 : playAt(step(-1));
  if (cmd === 'seek') audio.currentTime = seconds;
  if (cmd === 'loop') setRepeat(repeat === 'one' ? 'off' : 'one');
};
/* ---------- Большой плеер ---------- */
// Картинка для шторки Android, когда в файле песни нет своей обложки
const madeArt = new Map();
function artFor(title) {
  if (madeArt.has(title)) return madeArt.get(title);
  const c = document.createElement('canvas'); c.width = c.height = 384;
  const g = c.getContext('2d'), h = hue(title);
  const fill = g.createLinearGradient(0, 0, 384, 384);
  fill.addColorStop(0, `hsl(${h} 80% 58%)`); fill.addColorStop(1, `hsl(${(h + 80) % 360} 75% 30%)`);
  g.fillStyle = fill; g.fillRect(0, 0, 384, 384);
  g.strokeStyle = '#ffffff26';
  for (let r = 70; r <= 250; r += 36) { g.lineWidth = r % 72 ? 3 : 8; g.beginPath(); g.arc(192, 192, r, 0, Math.PI * 2); g.stroke(); }
  g.fillStyle = '#fff'; g.shadowColor = '#0006'; g.shadowBlur = 24;
  g.font = '180px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('♫', 192, 200);
  const data = c.toDataURL('image/jpeg', 0.86);
  if (madeArt.size > 20) madeArt.clear();
  madeArt.set(title, data); return data;
}
let shownId = null;
function playerView(t = byId(queue[pos])) {
  if (!t) return;
  const picture = `url(${t.cover || artFor(t.title)})`;
  $('discArt').style.backgroundImage = picture; $('pBg').style.backgroundImage = picture;
  $('pTitle').textContent = t.title; $('pSub').textContent = subtitle(t);
  if (shownId !== t.id) {
    shownId = t.id;
    for (const id of ['stage', 'pInfo']) { $(id).classList.remove('swap'); void $(id).offsetWidth; $(id).classList.add('swap'); }
  }
}
// Фон плеера: пластинка / крупная обложка / волны / своё видео пользователя.
// Копировать чужие ролики с мультперсонажами нельзя, поэтому «видео» — только то, что человек сам загрузил.
let bgVideoUrl = null, wavesRAF = 0;
async function loadBgVideo() {
  try { const blob = await req(store('media').get('bgVideo')); if (blob) { if (bgVideoUrl) URL.revokeObjectURL(bgVideoUrl); bgVideoUrl = URL.createObjectURL(blob); $('bgVideo').src = bgVideoUrl; } }
  catch {}
  bgModeView();
}
function bgModeView() {
  const mode = prefs.bgMode || 'disc';
  $('player').dataset.bgmode = mode;
  $('bgVideoRow').hidden = mode !== 'video'; $('bgVideoHint').hidden = mode !== 'video';
  $('bgVideoRemove').hidden = !bgVideoUrl;
  cancelAnimationFrame(wavesRAF); wavesRAF = 0;
  if (mode === 'video' && bgVideoUrl) { $('bgVideo').play().catch(() => {}); }
  else { $('bgVideo').pause(); }
  if (mode === 'waves' && $('player').open) drawWaves();
}
function drawWaves() {
  const g = $('bgWaves').getContext('2d'), w = 320, h = 320, t0 = performance.now();
  const paint = now => {
    if (prefs.bgMode !== 'waves' || !$('player').open) { wavesRAF = 0; return; }
    const t = (now - t0) / 1000;
    g.clearRect(0, 0, w, h);
    const playing = $('player').classList.contains('is-playing') ? 1 : 0.35;
    for (let ring = 0; ring < 4; ring++) {
      g.beginPath();
      const base = 60 + ring * 28;
      for (let a = 0; a <= 64; a++) {
        const ang = a / 64 * Math.PI * 2;
        const r = base + Math.sin(ang * (3 + ring) + t * (1.2 + ring * 0.3)) * (8 + ring * 3) * playing;
        const x = w / 2 + Math.cos(ang) * r, y = h / 2 + Math.sin(ang) * r;
        a ? g.lineTo(x, y) : g.moveTo(x, y);
      }
      g.closePath();
      g.strokeStyle = `hsla(${260 + ring * 20},80%,65%,${0.5 - ring * 0.1})`; g.lineWidth = 2; g.stroke();
    }
    wavesRAF = requestAnimationFrame(paint);
  };
  wavesRAF = requestAnimationFrame(paint);
}
$('bgMode').onchange = e => { prefs.bgMode = e.target.value; savePrefs(); bgModeView(); };
$('bgVideoFile').onchange = async e => {
  const f = e.target.files[0]; if (!f) return;
  await req(store('media', 'readwrite').put(f, 'bgVideo'));
  prefs.bgMode = 'video'; savePrefs(); await loadBgVideo();
};
$('bgVideoRemove').onclick = async () => {
  await req(store('media', 'readwrite').delete('bgVideo'));
  if (bgVideoUrl) { URL.revokeObjectURL(bgVideoUrl); bgVideoUrl = null; }
  $('bgVideo').removeAttribute('src'); bgModeView();
};
// Полоски под диском: у каждой своя скорость
[...$('wave').children].forEach((bar, i) => { bar.style.animationDuration = 0.45 + (i * 7 % 11) / 20 + 's'; bar.style.animationDelay = -(i * 5 % 13) / 10 + 's'; });
function openPlayer() {
  if (!byId(queue[pos])) return;
  playerView(); repeatView(); $('player').showModal(); bgModeView();
  if (!audio.paused) startBars();
}
$('cover').onclick = $('info').onclick = openPlayer;
function slideTo(d) {
  const from = d > 0 ? '90px' : '-90px';
  for (const id of ['stage', 'pInfo', 'info']) $(id).style.setProperty('--from', from);
  playAt(step(d));
}
$('pPlay').onclick = toggle;
$('pNext').onclick = () => slideTo(1);
$('pPrev').onclick = () => audio.currentTime > 3 ? audio.currentTime = 0 : slideTo(-1);
// В большом плеере: вбок переключает песню, вниз сворачивает
let drag = null;
$('player').addEventListener('touchstart', e => {
  drag = e.target.id === 'seek' ? null : [e.touches[0].clientX, e.touches[0].clientY, $('player').scrollTop];
}, { passive: true });
$('player').addEventListener('touchend', e => {
  if (!drag) return;
  const dx = e.changedTouches[0].clientX - drag[0], dy = e.changedTouches[0].clientY - drag[1], top = drag[2];
  drag = null;
  if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) slideTo(dx < 0 ? 1 : -1);
  else if (dy > 100 && dy > Math.abs(dx) * 1.5 && top <= 0) $('player').close();
}, { passive: true });
setRepeat(prefs.repeat);
/* ---------- 3D: наклон карточек пальцем и диска наклоном телефона ---------- */
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
function tiltOn(node, max = 9) {
  if (still) return;
  const set = (rx, ry) => { node.style.setProperty('--rx', rx.toFixed(1) + 'deg'); node.style.setProperty('--ry', ry.toFixed(1) + 'deg'); };
  node.addEventListener('pointermove', e => {
    const b = node.getBoundingClientRect();
    set(-((e.clientY - b.top) / b.height - 0.5) * max * 2, ((e.clientX - b.left) / b.width - 0.5) * max * 2);
  });
  for (const ev of ['pointerup', 'pointercancel', 'pointerleave']) node.addEventListener(ev, () => set(0, 0));
}
document.querySelectorAll('.tilt').forEach(n => tiltOn(n));
tiltOn($('orbBox'), 14); tiltOn($('folder'), 6);
let tiltTimer = 0;
window.addEventListener('deviceorientation', e => {
  if (still || !$('player').open || e.beta == null || tiltTimer) return;
  tiltTimer = requestAnimationFrame(() => {
    tiltTimer = 0;
    $('tilt').style.setProperty('--rx', clamp((e.beta - 50) * -0.35, -18, 18).toFixed(1) + 'deg');
    $('tilt').style.setProperty('--ry', clamp((e.gamma || 0) * 0.45, -22, 22).toFixed(1) + 'deg');
  });
});
let stageTimer = 0;
$('player').addEventListener('pointermove', e => {
  if (still || e.pointerType === 'mouse' && !e.buttons || stageTimer) return;
  const x = e.clientX, y = e.clientY;
  stageTimer = requestAnimationFrame(() => {
    stageTimer = 0;
    const b = $('stage').getBoundingClientRect();
    $('tilt').style.setProperty('--rx', clamp(-((y - b.top) / b.height - 0.5) * 24, -18, 18).toFixed(1) + 'deg');
    $('tilt').style.setProperty('--ry', clamp(((x - b.left) / b.width - 0.5) * 30, -22, 22).toFixed(1) + 'deg');
  });
});
$('player').addEventListener('pointerup', () => { $('tilt').style.setProperty('--rx', '0deg'); $('tilt').style.setProperty('--ry', '0deg'); });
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
  if (dy > 50 && dy > Math.abs(dx) * 1.5) return openPlayer();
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
  [...$('menuItems').children].forEach((b, i) => b.style.setProperty('--i', Math.min(i, 12)));
  $('menu').showModal();
}
function openExternal(url) {
  if (!navigator.onLine) return alert(tr('Для этого нужен интернет.'));
  window.open(url, '_blank', 'noopener');
}
function hue(text) { let h = 0; for (const c of text) h = (h * 31 + c.charCodeAt(0)) % 360; return h; }
/* ---------- Выбор нескольких песен (долгое нажатие) ---------- */
const picked = new Set();
function pickView() {
  document.querySelectorAll('li[data-id]').forEach(li => li.classList.toggle('picked', picked.has(li.dataset.id)));
  document.body.classList.toggle('picking', picked.size > 0);
  const was = $('pickBar').hidden; $('pickBar').hidden = !picked.size;
  if (was && picked.size) animate($('pickBar'));
  $('pickCount').textContent = tr('Выбрано: {0}', picked.size);
}
function togglePick(t, on = !picked.has(t.id)) {
  on ? picked.add(t.id) : picked.delete(t.id);
  pickView(); buzz(on ? 25 : 10);
}
function clearPick() { picked.clear(); pickView(); }
const pickedTracks = () => tracks.filter(t => picked.has(t.id));
$('pickX').onclick = clearPick;
$('pickAll').onclick = () => {
  const ids = [...document.querySelectorAll('#tracks li[data-id], #found li[data-id]')].map(li => li.dataset.id);
  const everyone = ids.every(id => picked.has(id));
  ids.forEach(id => everyone ? picked.delete(id) : picked.add(id)); pickView();
};
$('pickDel').onclick = async () => {
  const list = pickedTracks(); if (!list.length) return;
  const names = list.slice(0, 15).map(t => '• ' + t.title);
  if (list.length > 15) names.push(tr('и ещё {0}', list.length - 15));
  if (!confirm(`${tr('Вы точно хотите их удалять?')}\n\n${names.join('\n')}`)) return;
  for (const t of list) await removeTrack(t, false);
  clearPick(); render(); toast(tr('Удалено песен: {0}', list.length));
};
$('pickAdd').onclick = () => {
  const list = pickedTracks(); if (!list.length) return;
  if (!playlists.length) return alert(tr('Сначала создайте плейлист на вкладке «Плейлисты».'));
  showMenu(tr('Куда добавить выбранные?'), playlists.map(p => [p.name, async () => {
    let added = 0;
    for (const t of list) if (!p.ids.includes(t.id)) { p.ids.push(t.id); added++; }
    await savePl(p); clearPick(); render(); toast(tr('Добавлено песен: {0}', added));
  }]));
};
// Долгое нажатие на строку включает выбор, дальше строки выбираются обычным нажатием
// Протягивание пальцем по списку после долгого нажатия: выделяет песни одну за другой, как в галерее
let dragId = null;
function startDragSelect(pointerId) {
  dragId = pointerId;
  let last = null;
  const move = e => {
    if (e.pointerId !== dragId) return;
    const li = document.elementFromPoint(e.clientX, e.clientY)?.closest('li[data-id]');
    if (!li || li === last) return;
    last = li;
    const tt = tracks.find(x => x.id === li.dataset.id);
    if (tt) togglePick(tt, true);
  };
  const stop = e => {
    if (e.pointerId !== dragId) return;
    dragId = null;
    document.removeEventListener('pointermove', move);
    document.removeEventListener('pointerup', stop);
    document.removeEventListener('pointercancel', stop);
  };
  document.addEventListener('pointermove', move);
  document.addEventListener('pointerup', stop);
  document.addEventListener('pointercancel', stop);
}
function holdToPick(li, t) {
  let timer = 0, x = 0, y = 0, fired = false;
  const stop = () => clearTimeout(timer);
  li.addEventListener('pointerdown', e => {
    if (e.target.closest('.heart') || e.button > 0) return;
    fired = false; x = e.clientX; y = e.clientY; stop();
    timer = setTimeout(() => {
      fired = true;
      try { li.releasePointerCapture(e.pointerId); } catch {}
      togglePick(t, true);
      startDragSelect(e.pointerId);
    }, 420);
  });
  li.addEventListener('pointermove', e => { if (Math.abs(e.clientX - x) + Math.abs(e.clientY - y) > 12) stop(); });
  for (const ev of ['pointerup', 'pointercancel', 'pointerleave']) li.addEventListener(ev, stop);
  li.addEventListener('contextmenu', e => e.preventDefault());
  // Нажатие после долгого или в режиме выбора не запускает песню, а отмечает её
  li.addEventListener('click', e => {
    if (!fired && !picked.size) return;
    e.preventDefault(); e.stopImmediatePropagation();
    if (!fired && !e.target.closest('.heart')) togglePick(t);
    fired = false;
  }, true);
}
function row(t, listIds, extra = [], note, i = 0) {
  const li = document.createElement('li');
  li.dataset.id = t.id; if (picked.has(t.id)) li.classList.add('picked');
  const pickbox = el('span', '', 'pickbox');
  pickbox.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l4 4L19 7"/></svg>';
  li.append(pickbox);
  holdToPick(li, t);
  li.style.setProperty('--i', Math.min(i, 10));
  if (queue[pos] === t.id) li.className = 'playing';
  const art = el('div', t.link ? '↗' : t.missing ? '!' : '♪', 'art');
  art.style.background = `linear-gradient(135deg,hsl(${hue(t.title)} 65% 52%),hsl(${(hue(t.title) + 60) % 360} 65% 34%))`;
  if (t.cover) { art.textContent = ''; art.style.background = `url(${t.cover}) center/cover`; art.classList.add('pic'); }
  const main = el('button', '', 'main', () => {
    if (t.link) openExternal(t.link);
    else if (t.missing && t.url && window.Android?.download) { if (confirm(tr('Этой песни пока нет на телефоне. Скачать снова?'))) downloadMissing([t]); }
    else if (t.missing) alert(tr('Добавьте файл с таким же названием, и он привяжется автоматически.'));
    else playList(listIds, t.id);
  });
  const from = t.link ? tr('из {0}', serviceName(t.link)) : sourceText(t.source);
  const info = [from, tr(t.genre || 'Без жанра'), t.missing ? tr('нет файла') : '', fxNote(t), note].filter(Boolean).join(' • ');
  main.append(el('span', t.title), el('small', info));
  li.append(art, main,
    el('button', t.liked ? '♥' : '♡', 'heart' + (t.liked ? ' liked' : ''), () => toggleLike(t)),
    el('button', '⋯', '', () => showMenu(t.title, [
      ...(t.link || t.missing ? [] : [['Настроить звук', () => openFx(t)], ['Отправить файл песни', () => shareSongs([t])]]),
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
// Песни плейлиста без ссылок на сервисы и те из них, файлов которых нет на телефоне
function songsOf(pl) {
  const songs = pl.ids.map(byId).filter(t => t && !t.link);
  return { songs, lost: songs.filter(t => t.missing) };
}
// Папка «Музыка» появляется после входа в аккаунт
function folderView() {
  const account = socialReady && session, open = !account || prefs.folderOpen !== false;
  $('folder').hidden = !account; $('folderHint').hidden = !account || !open;
  $('playlists').hidden = !open;
  $('folder').setAttribute('aria-expanded', String(open));
  if (!account) return;
  $('folderInfo').textContent = tr('{0} • плейлистов: {1}', session.email, playlists.length);
  $('folderHint').textContent = tr(session.synced ? 'Здесь плейлисты с этого телефона и из копии вашего аккаунта. Серые нужно скачать.'
    : 'Сначала восстановите копию или сохраните библиотеку в настройках: пока плейлисты не сохраняются в аккаунт.');
}
$('folder').onclick = () => { prefs.folderOpen = prefs.folderOpen === false; savePrefs(); render(); if (prefs.folderOpen) animate($('pl')); };
// Сначала ищем файлы на самом телефоне, остальное скачиваем по сохранённым прямым ссылкам
async function downloadPlaylist(pl) {
  if (restoring || downloadName || songsWaiter) return toast(tr('Подождите, файл ещё скачивается'));
  if (!window.Android?.download) return alert(tr('Скачивание работает только в приложении.'));
  await findOnPhone(new Set(songsOf(pl).lost.map(t => t.id)));
  const again = songsOf(pl).lost.filter(t => t.url);
  if (again.length) {
    const sites = [...new Set(again.map(t => new URL(t.url).hostname))].slice(0, 5).join(', ');
    if (confirm(tr('Скачать на этот телефон песни: {0}? Сайты: {1}', again.length, sites))) await downloadMissing(again);
  }
  render();
  const { songs, lost } = songsOf(pl);
  alert(lost.length ? tr('На телефоне {0} из {1}. У остальных нет рабочей ссылки: добавьте их файлы кнопкой «+ Музыка».', songs.length - lost.length, songs.length)
    : tr('Плейлист готов: все песни на телефоне.'));
}
$('getPl').onclick = () => { const p = playlists.find(x => x.id === openPl); if (p) downloadPlaylist(p); };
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

  const lost = tracks.filter(t => t.missing).length, again = downloadable().length;
  $('missingBox').hidden = !lost;
  $('missingText').textContent = tr('Песен без файла: {0}', lost);
  $('findSongs').hidden = !window.Android?.findSongs;
  $('getSongs').hidden = !again || !window.Android?.download;
  $('getSongs').textContent = tr('Скачать снова ({0})', again);
  renderStats();
  if (socialReady) schedulePublish();
  const fq = norm($('query').value);
  const mine = fq ? tracks.filter(t => norm(`${t.title} ${t.artist || ''} ${t.genre || ''}`).includes(fq)) : [];
  $('foundTitle').hidden = !mine.length;
  $('found').replaceChildren(...mine.map((t, i) => row(t, mine.map(x => x.id), [], '', i)));

  folderView();
  $('playlists').replaceChildren(...playlists.map((pl, i) => {
    const li = document.createElement('li');
    li.style.setProperty('--i', Math.min(i, 10));
    const { songs, lost } = songsOf(pl);
    const b = el('button', '', 'main', () => { openPl = pl.id; render(); $('plView').showModal(); });
    b.append(el('span', pl.name), el('small', lost.length ? tr('На телефоне {0} из {1}', songs.length - lost.length, songs.length) : tr('Треков: {0}', pl.ids.length)));
    li.append(el('div', lost.length ? '☁︎' : '☰', 'art accent'), b);
    if (lost.length) { li.className = 'cloud'; li.append(el('button', tr('⬇︎ Скачать'), 'getList', () => downloadPlaylist(pl))); }
    return li;
  }));
  if (!playlists.length) $('playlists').append(empty(tr('Создайте первый плейлист.')));
  const cur = playlists.find(x => x.id === openPl);
  if (cur) {
    const waiting = songsOf(cur).lost.length;
    $('getPl').hidden = !waiting; $('getPl').textContent = tr('⬇︎ Скачать плейлист ({0})', waiting);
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
  if (b.dataset.tab !== 'scan' && $('scan').dataset.mode) cancelScan();
  clearPick(); render(); animate($(b.dataset.tab)); scrollTo(0, 0);
});
$('search').oninput = render;
$('query').oninput = render;
function searchService(base) {
  const q = $('query').value.trim();
  if (!q) return toast(tr('Введите название или исполнителя'));
  openExternal(base(encodeURIComponent(q)));
}
// Ссылка на вашу страницу приёма донатов (https://…)
const DONATE_URL = 'https://pay.cloudtips.ru/p/3979c751';
$('donate').onclick = () => DONATE_URL ? openExternal(DONATE_URL) : toast(tr('Ссылка для поддержки скоро появится.'));
/* ---------- Поиск музыки: распознавание по звуку и видео ---------- */
const CLIP_SECONDS = 12, LISTEN_SECONDS = 10, SAMPLE_RATE = 16000;
let keys = {};
try { keys = JSON.parse(localStorage.getItem('wwerox-keys')) || {}; } catch {}
for (const [id, name] of [['auddKey', 'audd'], ['jamendoKey', 'jamendo']]) {
  $(id).value = keys[name] || '';
  $(id).oninput = e => { keys[name] = e.target.value.trim(); try { localStorage.setItem('wwerox-keys', JSON.stringify(keys)); } catch {} };
}
$('getAudd').onclick = () => openExternal('https://dashboard.audd.io/');
$('getJamendo').onclick = () => openExternal('https://devportal.jamendo.com/');

// Запрос к сервису. В приложении его выполняет Android, в браузере fetch
const apiWaiting = new Map();
let apiNumber = 0;
window.apiDone = (id, ok, body) => {
  const wait = apiWaiting.get(id); if (!wait) return;
  apiWaiting.delete(id); ok ? wait.yes(body) : wait.no(new Error('network'));
};
async function apiRequest(url, fields, fileBase64) {
  let text;
  if (window.Android?.apiRequest) {
    const id = ++apiNumber;
    text = await new Promise((yes, no) => {
      apiWaiting.set(id, { yes, no });
      setTimeout(() => window.apiDone(id, false, ''), 45000);
      window.Android.apiRequest(id, url, JSON.stringify(fields || {}), fileBase64 || '');
    });
  } else {
    let options;
    if (fileBase64) {
      const form = new FormData();
      for (const [k, v] of Object.entries(fields)) form.append(k, v);
      form.append('file', new Blob([Uint8Array.from(atob(fileBase64), c => c.charCodeAt(0))], { type: 'audio/wav' }), 'clip.wav');
      options = { method: 'POST', body: form };
    }
    text = await (await fetch(url, options)).text();
  }
  return JSON.parse(text);
}

// Моно 16 кГц в WAV: маленький файл, которого достаточно для распознавания
function wavOf(samples) {
  const bytes = new Uint8Array(44 + samples.length * 2), v = new DataView(bytes.buffer);
  const word = (at, s) => [...s].forEach((c, i) => v.setUint8(at + i, c.charCodeAt(0)));
  word(0, 'RIFF'); v.setUint32(4, 36 + samples.length * 2, true); word(8, 'WAVE'); word(12, 'fmt ');
  v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, SAMPLE_RATE, true); v.setUint32(28, SAMPLE_RATE * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true);
  word(36, 'data'); v.setUint32(40, samples.length * 2, true);
  samples.forEach((s, i) => v.setInt16(44 + i * 2, clamp(s, -1, 1) * 32767, true));
  return bytes;
}
async function decodeSamples(blob) {
  const decoded = await new OfflineAudioContext(1, 1, SAMPLE_RATE).decodeAudioData(await blob.arrayBuffer());
  const mono = new Float32Array(decoded.length);
  for (let c = 0; c < decoded.numberOfChannels; c++) {
    const data = decoded.getChannelData(c);
    for (let i = 0; i < data.length; i++) mono[i] += data[i] / decoded.numberOfChannels;
  }
  return mono;
}
const loudness = s => { let sum = 0; for (let i = 0; i < s.length; i++) sum += s[i] * s[i]; return Math.sqrt(sum / (s.length || 1)); };
// До трёх разных мест записи: начало, середина, ближе к концу. Тихие места пропускаются
function clipsOf(samples) {
  const size = CLIP_SECONDS * SAMPLE_RATE, last = Math.max(0, samples.length - size);
  return [...new Set([0, Math.floor(last / 2), last])]
    .filter((at, i, all) => !i || at - all[i - 1] >= size / 2)
    .map(at => samples.subarray(at, at + size)).filter(c => loudness(c) > 0.003);
}

let scanJob = 0, recorder = null, micStream = null, micContext = null;
function scanState(text, mode = '') {
  $('scanState').textContent = text;
  if (mode) $('scan').dataset.mode = mode; else delete $('scan').dataset.mode;
  $('scanStop').hidden = !mode;
  $('scanVideo').disabled = !!mode;
}
function stopMic() {
  if (recorder?.state === 'recording') recorder.stop();
  micStream?.getTracks().forEach(t => t.stop());
  micContext?.close().catch(() => {});
  recorder = micStream = micContext = null;
  $('orb').style.removeProperty('--level');
}
function cancelScan() { scanJob++; stopMic(); scanState(tr('Нажмите на круг, чтобы распознать песню вокруг')); }
$('scanStop').onclick = cancelScan;
document.addEventListener('visibilitychange', () => { if (document.hidden && $('scan').dataset.mode === 'listen') cancelScan(); });

function needAudd() {
  if (keys.audd) return false;
  $('keys').open = true; $('keys').scrollIntoView({ behavior: 'smooth' });
  alert(tr('Сначала вставьте токен AudD в разделе «Ключи сервисов».'));
  return true;
}
// Анимация реагирует на настоящую громкость микрофона
function watchLevel(stream, job) {
  try {
    micContext = new AudioContext();
    const analyser = micContext.createAnalyser(); analyser.fftSize = 512;
    micContext.createMediaStreamSource(stream).connect(analyser);
    const data = new Float32Array(analyser.fftSize);
    const tick = () => {
      if (job !== scanJob || !micStream) return;
      analyser.getFloatTimeDomainData(data);
      $('orb').style.setProperty('--level', Math.min(1, loudness(data) * 6).toFixed(2));
      requestAnimationFrame(tick);
    };
    tick();
  } catch {}
}
async function listen() {
  if ($('scan').dataset.mode || needAudd()) return;
  const job = ++scanJob;
  $('scanResult').hidden = true;
  audio.pause();
  scanState(tr('Разрешите доступ к микрофону…'), 'listen');
  try {
    // Обработка голоса выключена: она портит музыку и мешает распознаванию
    const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
    if (job !== scanJob) return stream.getTracks().forEach(t => t.stop());
    micStream = stream; watchLevel(stream, job);
    const parts = [];
    recorder = new MediaRecorder(stream);
    recorder.ondataavailable = e => parts.push(e.data);
    const finished = new Promise(ok => recorder.onstop = ok);
    recorder.start();
    for (let left = LISTEN_SECONDS; left > 0 && job === scanJob; left--) {
      scanState(tr('Слушаю… {0} с', left), 'listen');
      await new Promise(ok => setTimeout(ok, 1000));
    }
    if (job !== scanJob) return;
    const type = recorder.mimeType;
    recorder.stop(); await finished; stopMic();
    await recognize(await decodeSamples(new Blob(parts, { type })), job);
  } catch (e) {
    if (job !== scanJob) return;
    stopMic();
    scanState(tr(e?.name === 'NotAllowedError' ? 'Нет доступа к микрофону. Разрешите его в настройках приложения.' : 'Не получилось записать звук.'));
  }
}
$('orb').onclick = listen;
$('scanVideo').onclick = () => { if (!needAudd()) $('videoFile').click(); };
$('videoFile').onchange = async e => {
  const file = e.target.files[0]; e.target.value = '';
  if (!file) return;
  if (file.size > 80 * 1024 * 1024) return alert(tr('Файл больше 80 МБ. Обрежьте видео и попробуйте снова.'));
  const job = ++scanJob;
  $('scanResult').hidden = true;
  scanState(tr('Достаю звук из файла…'), 'search');
  let samples;
  try { samples = await decodeSamples(file); }
  catch { if (job === scanJob) scanState(tr('Не удалось достать звук из этого файла. Попробуйте MP4 со звуком.')); return; }
  if (job === scanJob) await recognize(samples, job);
};

async function recognize(samples, job) {
  const clips = clipsOf(samples);
  if (!clips.length) return scanState(tr('Слышна только тишина. Сделайте звук громче и попробуйте снова.'));
  try {
    for (let i = 0; i < clips.length; i++) {
      scanState(tr('Ищу песню… фрагмент {0} из {1}', i + 1, clips.length), 'search');
      const answer = await apiRequest('https://api.audd.io/', { api_token: keys.audd, return: 'apple_music' }, await base64Of(new Blob([wavOf(clips[i])])));
      if (job !== scanJob) return;
      if (answer.status !== 'success') {
        const code = answer.error?.error_code;
        return scanState(code === 900 ? tr('AudD не принял токен. Проверьте его.')
          : code === 901 ? tr('Закончились запросы AudD или не указан токен.')
          : tr('Сервис распознавания вернул ошибку {0}', code || '?'));
      }
      if (answer.result?.title) return showMatch(answer.result, job);
    }
    scanState(tr('Песня не найдена. Попробуйте другой фрагмент, где музыка громче и без голоса.'));
  } catch { if (job === scanJob) scanState(tr('Нет связи с сервисом распознавания. Проверьте интернет.')); }
}

// Сравнение названий: без регистра, скобок и знаков
const plain = s => String(s || '').normalize('NFKD').toLowerCase().replace(/\p{M}/gu, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const httpsOnly = s => { try { const u = new URL(s); return u.protocol === 'https:' ? u.href : ''; } catch { return ''; } };
// Только та же песня того же исполнителя, которую автор разрешил скачивать
async function jamendoMatches(artist, title) {
  const url = 'https://api.jamendo.com/v3.0/tracks/?format=json&limit=20&audioformat=mp32&client_id=' + encodeURIComponent(keys.jamendo) +
    '&namesearch=' + encodeURIComponent(title) + '&artist_name=' + encodeURIComponent(artist);
  const answer = await apiRequest(url);
  if (answer.headers?.status !== 'success') throw new Error('jamendo');
  return (answer.results || []).filter(x => x.audiodownload_allowed === true && cleanUrl(x.audiodownload)
    && plain(x.name) === plain(title) && plain(x.artist_name) === plain(artist)).slice(0, 3);
}
function sourceRow(name, note, label, action) {
  const row = el('div', '', 'source'), text = el('span', '');
  text.append(el('b', name), el('small', note));
  row.append(text, el('button', label, 'btn', action));
  return row;
}
async function showMatch(found, job) {
  const title = String(found.title), artist = String(found.artist || ''), full = `${artist} - ${title}`;
  const box = $('scanResult');
  const art = el('div', '♪', 'matchArt');
  const picture = httpsOnly(found.apple_music?.artwork?.url?.replace('{w}', '300').replace('{h}', '300'));
  if (picture) { art.textContent = ''; art.style.backgroundImage = `url("${picture}")`; }
  const head = el('div', '', 'match'), text = el('div', '');
  text.append(el('h3', title), el('p', artist), el('small', [found.album, String(found.release_date || '').slice(0, 4)].filter(Boolean).join(' · ')));
  head.append(art, text);
  const mine = el('p', tr('Эта песня уже есть в вашей библиотеке.'), 'hint');
  mine.hidden = !tracks.some(t => !t.missing && !t.link && [t.title, t.file].some(n => plain(n) === plain(full)));
  const free = el('div', '');
  const q = encodeURIComponent(`${artist} ${title}`);
  const places = el('div', '');
  const link = httpsOnly(found.song_link);
  if (link) places.append(sourceRow(tr('Все площадки'), tr('страница песни от AudD'), tr('Открыть'), () => openExternal(link)));
  for (const [name, note, url] of [
    ['Apple Music / iTunes', tr('слушать или купить'), httpsOnly(found.apple_music?.url) || 'https://music.apple.com/search?term=' + q],
    ['Bandcamp', tr('покупка у автора, если он там есть'), 'https://bandcamp.com/search?q=' + q],
    ['Spotify', tr('слушать в сервисе'), 'https://open.spotify.com/search/' + q],
    ['YouTube Music', tr('слушать в сервисе'), 'https://music.youtube.com/search?q=' + q],
    ['SoundCloud', tr('слушать в сервисе'), 'https://soundcloud.com/search?q=' + q],
  ]) places.append(sourceRow(name, note, tr('Открыть'), () => openExternal(url)));
  box.replaceChildren(head, mine, el('h3', tr('Скачать в приложении')), free, el('h3', tr('Где слушать или купить')), places);
  box.hidden = false; animate(box);
  scanState(tr('Нашёл! Проверьте, та ли это песня.'));
  buzz(60);

  const say = message => free.replaceChildren(el('p', message, 'hint'));
  if (!keys.jamendo) return say(tr('Чтобы проверить, можно ли скачать песню с Jamendo, добавьте Client ID в «Ключи сервисов».'));
  say(tr('Проверяю Jamendo…'));
  try {
    const list = await jamendoMatches(artist, title);
    if (job !== scanJob) return;
    if (!list.length) return say(tr('На Jamendo нет этой песни с разрешением на скачивание.'));
    free.replaceChildren(...list.map(x => {
      const row = sourceRow('Jamendo', `${x.artist_name} - ${x.name}`, tr('⬇︎ Скачать'), () => downloadFound(x));
      const license = httpsOnly(String(x.license_ccurl || '').replace(/^http:/, 'https:'));
      if (license) row.firstChild.append(el('button', tr('Условия лицензии'), 'license', () => openExternal(license)));
      return row;
    }));
  } catch { if (job === scanJob) say(tr('Не удалось проверить Jamendo. Проверьте интернет и Client ID.')); }
}
function downloadFound(x) {
  if (downloadName) return toast(tr('Подождите, файл ещё скачивается'));
  const url = cleanUrl(x.audiodownload);
  if (!url) return;
  if (!window.Android?.download) return alert(tr('Скачивание работает только в приложении.'));
  downloadName = safeName(`${x.artist_name} - ${x.name}`) + '.mp3'; downloadUrl = url;
  toast(tr('Скачиваю…'));
  window.Android.download(url);
}
// Бот для поиска музыки: сначала прямо в приложении Telegram, есть и запасные способы
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); toast(tr('Ссылка скопирована')); }
  catch { alert(text); }
}
const BOT_URL = 'https://t.me/soundcloud_treki_bot', BOT_APP = 'tg://resolve?domain=soundcloud_treki_bot';
const telegramMenu = (title, app, web) => showMenu(title, [
  [tr('Открыть в приложении Telegram'), () => { location.href = app; }],
  [tr('Открыть в браузере'), () => openExternal(web)],
  [tr('Скопировать ссылку'), () => copyText(web)],
]);
$('botCard').onclick = () => telegramMenu(tr('Поиск музыки в Telegram'), BOT_APP, BOT_URL);
$('goSpotify').onclick = () => searchService(q => 'https://open.spotify.com/search/' + q);
$('goSc').onclick = () => searchService(q => 'https://soundcloud.com/search?q=' + q);
$('goYt').onclick = () => searchService(q => 'https://music.youtube.com/search?q=' + q);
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
  [...$('sheetItems').children].forEach((b, i) => b.style.setProperty('--i', Math.min(i, 12)));
  $('sheet').showModal();
}

/* ---------- Анимации ---------- */
const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
// Шторки закрываются плавно, а не исчезают сразу
for (const d of [$('sheet'), $('menu'), $('fx'), $('player')]) {
  const close = d.close.bind(d), show = d.showModal.bind(d);
  let timer = 0;
  const finish = () => { clearTimeout(timer); timer = 0; d.classList.remove('closing'); d.style.translate = ''; close(); };
  d.close = () => {
    if (!d.open || timer) return;
    if (calm.matches) return finish();
    d.classList.add('closing'); timer = setTimeout(finish, 230);
  };
  d.showModal = () => { if (timer) finish(); if (!d.open) show(); };
  d.querySelector('form').addEventListener('submit', e => { e.preventDefault(); d.close(); });
  d.addEventListener('cancel', e => { e.preventDefault(); d.close(); });
}
// Нижнюю шторку можно смахнуть вниз за верхнюю часть
let pull = null;
$('sheet').addEventListener('touchstart', e => {
  const top = $('sheet').getBoundingClientRect().top;
  pull = e.touches[0].clientY - top < 80 ? e.touches[0].clientY : null;
}, { passive: true });
$('sheet').addEventListener('touchmove', e => {
  if (pull !== null) $('sheet').style.translate = `0 ${Math.max(0, e.touches[0].clientY - pull)}px`;
}, { passive: true });
$('sheet').addEventListener('touchend', e => {
  if (pull === null) return;
  const far = e.changedTouches[0].clientY - pull > 90;
  pull = null;
  far ? $('sheet').close() : $('sheet').style.translate = '';
}, { passive: true });
// Вспышка и летящие ноты при запуске музыки
function burst() {
  if (calm.matches || document.hidden) return;
  const box = $('cover').getBoundingClientRect();
  const x = box.left + box.width / 2, y = Math.max(box.top, 8) + box.height / 2;
  for (let i = 0; i < 12; i++) {
    const note = el('span', ['♪', '♫', '♬', '✦'][i % 4], 'note');
    const angle = Math.PI * (0.05 + 0.9 * i / 11), far = 70 + Math.random() * 90;
    note.setAttribute('aria-hidden', 'true');
    note.style.cssText = `left:${x}px;top:${y}px;--dx:${Math.cos(angle) * far * 1.4}px;--dy:${Math.sin(angle) * far}px;--turn:${Math.random() * 80 - 40}deg;animation-delay:${i * 25}ms`;
    document.body.append(note);
    setTimeout(() => note.remove(), 1500);
  }
  const island = $('island');
  island.classList.remove('start'); void island.offsetWidth; island.classList.add('start');
}
let burstWanted = false;
audio.addEventListener('playing', () => { if (burstWanted) { burstWanted = false; requestAnimationFrame(burst); } });
// Круги от нажатия на кнопки
document.addEventListener('pointerdown', e => {
  const target = e.target.closest?.('button, .btn');
  if (!target || calm.matches) return;
  const wave = el('span', '', 'wave');
  wave.style.left = e.clientX + 'px'; wave.style.top = e.clientY + 'px';
  (target.closest('dialog') || document.body).append(wave);
  setTimeout(() => wave.remove(), 550);
}, { passive: true });

/* ---------- Скачивание аудиофайла по прямой ссылке ---------- */
const SERVICE_HOSTS = /(^|\.)(spotify\.com|spotify\.link|scdn\.co|spotifycdn\.com|soundcloud\.com|sndcdn\.com|youtube\.com|youtu\.be|googlevideo\.com)$/i;
let downloadName = null, downloadUrl = '', downloadJob = null;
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
  downloadName = name || tr('Трек'); downloadUrl = u.href;
  toast(tr('Скачиваю…'));
  window.Android.download(u.href);
};
window.downloadDone = async (ok, info) => {
  const name = downloadName, url = downloadUrl, job = downloadJob;
  downloadName = null; downloadJob = null;
  let done = false;
  if (ok) try {
    const res = await fetch('/download/file');
    if (!res.ok) throw 0;
    const blob = await res.blob(), [type, host] = info.split('|');
    if (job) {
      if (tracks.includes(job.track)) await attachFile(job.track, new File([blob], name, { type }));
    } else {
      const [t] = await addFiles([new File([blob], name, { type })], 'Скачано с ' + host);
      if (t) { t.url = url; await saveTrack(t); render(); showSheet(t); }
    }
    done = true;
  } catch { if (!job) alert(tr('Не удалось сохранить скачанный файл.')); }
  else if (!job) alert(info);
  if (ok) window.Android.downloadSaved();
  job?.finish(done);
};

/* ---------- Возврат песен: новый телефон или переустановка ---------- */
// Ссылка берётся только из вашей собственной копии библиотеки
function cleanUrl(s) {
  try {
    const u = new URL(s);
    return u.protocol === 'https:' && s.length < 2000 && !SERVICE_HOSTS.test(u.hostname.replace(/\.$/, '')) ? u.href : '';
  } catch { return ''; }
}
let restoring = false;
async function downloadMissing(list) {
  if (restoring || downloadName) return toast(tr('Подождите, файл ещё скачивается'));
  restoring = true;
  let good = 0, bad = 0;
  for (const [i, t] of list.entries()) {
    if (!t.missing || !tracks.includes(t)) continue;
    toast(tr('Скачиваю {0} из {1}…', i + 1, list.length));
    const done = await new Promise(finish => {
      downloadName = t.file || t.title; downloadUrl = t.url; downloadJob = { track: t, finish };
      window.Android.download(t.url);
    });
    done ? good++ : bad++;
  }
  restoring = false;
  if (list.length > 1 || bad) alert(tr('Скачано: {0}. Не удалось: {1}.', good, bad));
}
let songsWaiter = null, songsOnly = null;
// only: искать только эти песни и не показывать отдельный итог
function findOnPhone(only = null) {
  if (songsWaiter || !window.Android?.findSongs) return Promise.resolve();
  songsOnly = only;
  toast(tr('Ищу песни на телефоне…'));
  return new Promise(done => { songsWaiter = done; window.Android.findSongs(); });
}
window.songsFound = async (ok, json) => {
  const done = songsWaiter; songsWaiter = null;
  let found = 0;
  try {
    if (!ok) alert(tr('Нет доступа к аудио. Разрешите его в настройках приложения или добавьте песни кнопкой «+ Музыка».'));
    else {
      const onPhone = new Map();
      for (const [id, file] of JSON.parse(json)) {
        const key = songKey(String(file).replace(/\.[^.]+$/, ''));
        if (!onPhone.has(key)) onPhone.set(key, [id, file]);
      }
      for (const t of tracks.filter(t => t.missing && (!songsOnly || songsOnly.has(t.id)))) {
        const hit = onPhone.get(songKey(t.file)) || onPhone.get(songKey(t.title));
        if (!hit) continue;
        try {
          const res = await fetch('/media/' + Number(hit[0]));
          if (!res.ok) continue;
          const blob = await res.blob();
          if (!blob.size) continue;
          await attachFile(t, new File([blob], String(hit[1]), { type: res.headers.get('content-type') || 'audio/mpeg' }));
          found++;
        } catch {}
      }
      if (!songsOnly) alert(found ? tr('Найдено и возвращено песен: {0}', found) : tr('На телефоне подходящих файлов не нашлось. Их можно добавить кнопкой «+ Музыка».'));
    }
  } finally { done?.(found); }
};
const downloadable = () => tracks.filter(t => t.missing && t.url);
// Сначала ищем файлы на самом телефоне, и только остальное предлагаем скачать
async function offerMissing() {
  const lost = tracks.filter(t => t.missing).length;
  if (lost && window.Android?.findSongs && confirm(tr('Поискать на этом телефоне песни без файла ({0})? Приложение попросит доступ к аудио.', lost))) await findOnPhone();
  await offerDownload();
}
async function offerDownload() {
  const list = downloadable();
  if (!list.length || !window.Android?.download) return;
  const sites = [...new Set(list.map(t => new URL(t.url).hostname))].slice(0, 5).join(', ');
  if (confirm(tr('Скачать на этот телефон песни: {0}? Сайты: {1}', list.length, sites))) await downloadMissing(list);
}
$('findSongs').onclick = async () => { await findOnPhone(); };
$('getSongs').onclick = offerDownload;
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
$('player').addEventListener('close', () => { $('bgVideo').pause(); cancelAnimationFrame(wavesRAF); wavesRAF = 0; stopBars(); });
$('plView').addEventListener('close', () => { openPl = null; render(); });
$('newPl').onclick = () => { const n = (prompt(tr('Название плейлиста:')) || '').trim(); if (n) createPl(n); };
$('playPl').onclick = () => playList(playlists.find(p => p.id === openPl).ids);
$('delPl').onclick = async () => {
  if (!confirm(tr('Удалить плейлист? Треки останутся в библиотеке.'))) return;
  await req(store('playlists', 'readwrite').delete(openPl));
  playlists = playlists.filter(p => p.id !== openPl); openPl = null; $('plView').close(); render();
};
$('sharePl').onclick = async () => {
  const p = playlists.find(x => x.id === openPl);
  const data = { name: p.name, tracks: p.ids.map(byId).filter(Boolean).map(t => ({ title: t.title, file: t.file, link: t.link, genre: t.genre })) };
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
      const fileName = typeof x.file === 'string' ? x.file.slice(0, 300) : '';
      let t = tracks.find(y => link ? y.link === link : !y.link && (sameSong(y, x.title) || (fileName && sameSong(y, fileName))));
      if (!t) {
        t = { id: uid(), title: x.title, added: Date.now(), genre: GENRES.includes(x.genre) ? x.genre : '', ...(link ? { link } : { missing: true, ...(fileName ? { file: fileName } : {}) }) };
        await req(store('tracks', 'readwrite').put(t)); tracks.push(t);
      }
      if (!ids.includes(t.id)) ids.push(t.id);
    }
    await createPl(data.name, ids);
  } catch { alert(tr('Не получилось прочитать файл плейлиста.')); }
  e.target.value = '';
};

/* ---------- Отправка файлов песен ---------- */
const safeName = s => Array.from(String(s).replace(/[\\/:*?"<>|\u0000-\u001f]/g, '_').trim().replace(/^\.+/, '')).slice(0, 60).join('') || 'song';
async function extensionOf(blob) {
  const h = await bytesOf(blob, 0, 12);
  if (ascii(h, 0, 3) === 'ID3') return 'mp3';
  if (ascii(h, 0, 4) === 'fLaC') return 'flac';
  if (ascii(h, 0, 4) === 'OggS') return 'ogg';
  if (ascii(h, 0, 4) === 'RIFF') return 'wav';
  if (ascii(h, 4, 4) === 'ftyp') return 'm4a';
  if (h[0] === 0x1A && h[1] === 0x45) return 'webm';
  if (h[0] === 0xFF && (h[1] & 0xF6) === 0xF0) return 'aac';
  return 'mp3';
}
const base64Of = blob => new Promise((ok, no) => {
  const r = new FileReader(); r.onload = () => ok(r.result.slice(r.result.indexOf(',') + 1)); r.onerror = () => no(r.error); r.readAsDataURL(blob);
});
let sharing = false;
async function shareSongs(list, playlistName) {
  if (sharing) return;
  const ready = list.filter(t => playable(t.id));
  if (!ready.length) return alert(tr('Здесь нет песен с файлами для отправки.'));
  if (playlistName && ready.length < list.length && !confirm(tr('Песен без файла не будет в отправке: {0}. Продолжить?', list.length - ready.length))) return;
  sharing = true;
  try {
    const files = [], entries = new Map(), used = new Set();
    let total = 0;
    for (const t of ready) {
      const blob = await req(store('audio').get(t.id)); if (!blob) continue;
      total += blob.size;
      if (files.length >= 50 || total > 200 * 1024 * 1024) return alert(tr('Слишком много за один раз: не больше 50 песен и 200 МБ.'));
      const wanted = safeName(t.title); let base = wanted;
      for (let n = 2; used.has(base.toLowerCase()); n++) base = `${wanted} (${n})`;
      used.add(base.toLowerCase()); entries.set(t.id, base);
      files.push({ name: `${base}.${await extensionOf(blob)}`, blob });
    }
    if (playlistName) {
      const data = { name: playlistName, tracks: list.map(t => ({ title: t.title, file: entries.get(t.id) || t.file, link: t.link, genre: t.genre })) };
      files.push({ name: 'playlist.txt', blob: new Blob([JSON.stringify(data, null, 2)], { type: 'text/plain' }) });
    }
    if (window.Android?.shareBegin) {
      toast(tr('Готовлю файлы…'));
      const step = 384 * 1024;
      for (let i = 0; i < files.length; i++) {
        let ok = window.Android.shareBegin(files[i].name, i === 0);
        for (let at = 0; ok && at < files[i].blob.size; at += step) {
          ok = window.Android.shareChunk(await base64Of(files[i].blob.slice(at, at + step)));
          await new Promise(r => setTimeout(r));
        }
        if (!ok || !window.Android.shareEnd()) return alert(tr('Не удалось подготовить файлы. Проверьте свободное место.'));
      }
      window.Android.shareSend();
      return;
    }
    const out = files.map(f => new File([f.blob], f.name, { type: f.blob.type }));
    if (navigator.canShare?.({ files: out })) await navigator.share({ files: out }).catch(() => {});
    else alert(tr('Отправка файлов здесь не поддерживается.'));
  } finally { sharing = false; }
}
$('sendPl').onclick = () => {
  const p = playlists.find(x => x.id === openPl);
  shareSongs(p.ids.map(byId).filter(Boolean), p.name);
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
  applyFx(byId(queue[pos])); syncNative();
};

/* ---------- Тема, язык, профиль ---------- */
const ACCENTS = [['#8b5cf6', '#ec4899'], ['#2563eb', '#06b6d4'], ['#059669', '#65a30d'], ['#ea580c', '#e11d48'], ['#e11d48', '#f59e0b'], ['#475569', '#818cf8']];
let wallpaper = '';
try { wallpaper = localStorage.getItem('wwerox-bg') || ''; } catch {}
function applyWallpaper() {
  const dim = Number(prefs.dim) || 55;
  document.documentElement.classList.toggle('custom-bg', !!wallpaper);
  $('wall').style.backgroundImage = wallpaper ? `url(${wallpaper})` : '';
  document.documentElement.style.setProperty('--dim', dim / 100);
  $('bgDim').value = dim; $('bgDimRow').hidden = $('bgRemove').hidden = !wallpaper;
}
$('bgFile').onchange = async e => {
  const file = e.target.files[0]; e.target.value = ''; if (!file) return;
  try {
    const img = await createImageBitmap(file), k = Math.min(1, 1600 / Math.max(img.width, img.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(img.width * k); canvas.height = Math.round(img.height * k);
    canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
    const data = canvas.toDataURL('image/jpeg', 0.78);
    try { localStorage.setItem('wwerox-bg', data); } catch { return alert(tr('Не удалось сохранить фон.')); }
    wallpaper = data; applyWallpaper();
  } catch { alert(tr('Не удалось открыть фото.')); }
};
$('bgRemove').onclick = () => { wallpaper = ''; try { localStorage.removeItem('wwerox-bg'); } catch {} applyWallpaper(); };
$('bgDim').oninput = e => { prefs.dim = Number(e.target.value); savePrefs(); applyWallpaper(); };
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
  repeatView(); playerView();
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
    prefs.avatar = canvas.toDataURL('image/jpeg', 0.85); savePrefs(); showProfile(); schedulePublish();
  } catch { alert(tr('Не удалось открыть фото.')); }
}
$('avaFile').onchange = $('avaFile2').onchange = setAvatar;
$('nick').onchange = e => { prefs.nick = e.target.value.trim(); savePrefs(); showProfile(); schedulePublish(); };
$('headAva').onclick = () => document.querySelector('nav [data-tab=set]').click();
$('light').checked = !!prefs.light;
$('light').onchange = e => { prefs.light = e.target.checked; savePrefs(); applyTheme(); };

/* ---------- Доп. настройки ---------- */
function buzz(ms) { if (prefs.vibro !== false) navigator.vibrate?.(ms); }
$('bgMode').value = prefs.bgMode || 'disc';
$('crossfade').checked = !!prefs.crossfade; $('cfDurRow').hidden = !prefs.crossfade;
$('cfDur').value = prefs.cfDur || 3;
$('crossfade').onchange = e => { prefs.crossfade = e.target.checked; savePrefs(); $('cfDurRow').hidden = !prefs.crossfade; };
$('cfDur').onchange = e => { prefs.cfDur = Number(e.target.value); savePrefs(); };
$('vibro').checked = prefs.vibro !== false;
$('vibro').onchange = e => { prefs.vibro = e.target.checked; savePrefs(); };
$('wakeLock').checked = !!prefs.wakeLock;
$('wakeLock').onchange = e => { prefs.wakeLock = e.target.checked; savePrefs(); e.target.checked ? requestWakeLock() : releaseWakeLock(); };
$('resumeLast').checked = !!prefs.resumeLast;
$('resumeLast').onchange = e => { prefs.resumeLast = e.target.checked; savePrefs(); };
$('startTab').value = prefs.startTab || 'lib';
$('startTab').onchange = e => { prefs.startTab = e.target.value; savePrefs(); };
$('quickDel').checked = !!prefs.quickDel;
$('quickDel').onchange = e => { prefs.quickDel = e.target.checked; savePrefs(); };
$('resetStats').onclick = async () => {
  if (!confirm(tr('Сбросить статистику прослушиваний?'))) return;
  for (const t of tracks) { t.plays = 0; await saveTrack(t); }
  renderStats(); toast(tr('Статистика сброшена'));
};
// «Не выключать экран во время музыки» — просим систему не гасить экран, пока играет музыка
let wakeLockObj = null;
async function requestWakeLock() {
  if (!prefs.wakeLock || audio.paused || !navigator.wakeLock) return;
  try { wakeLockObj = await navigator.wakeLock.request('screen'); } catch {}
}
function releaseWakeLock() { wakeLockObj?.release?.().catch(() => {}); wakeLockObj = null; }
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && !audio.paused) requestWakeLock(); });
audio.addEventListener('play', requestWakeLock);
// После возврата из другого приложения или включения экрана браузер мог «заморозить» звук и таймеры —
// как только вкладка снова видима, сразу оживляем контекст и анимации, чтобы не было подвисаний
function wakeUpPlayback() {
  if (actx && actx.state !== 'running') actx.resume().catch(() => {});
  if (!audio.paused) {
    if ($('player').open) { startBars(); if (prefs.bgMode === 'waves') drawWaves(); }
  }
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') wakeUpPlayback(); });
window.addEventListener('pageshow', wakeUpPlayback);
window.addEventListener('focus', wakeUpPlayback);
audio.addEventListener('pause', releaseWakeLock);
$('lang').value = lang;
$('lang').onchange = e => {
  lang = prefs.lang = e.target.value; savePrefs(); applyLanguage(); render(); syncNative();
};

/* ---------- Резервная копия ---------- */
function backupText(space) {
  const brief = t => ({ title: t.title, file: t.file, url: t.url, source: t.source, link: t.link, genre: t.genre, liked: !!t.liked, plays: t.plays || 0, fx: t.fx });
  return JSON.stringify({ app: 'W-Werox', profile: { nick: prefs.nick || '', avatar: prefs.avatar || '' }, tracks: tracks.map(brief),
    playlists: playlists.map(p => ({ name: p.name, tracks: p.ids.map(byId).filter(Boolean).map(brief) })) }, null, space);
}
$('backup').onclick = async () => {
  const text = backupText(2);
  if (window.Android?.saveFile) return window.Android.saveFile('wwerox-backup.txt', text);
  window.lastBackup = text;
};
// Находит трек по ссылке или названию, а если его нет, создаёт заготовку
async function matchTrack(x, own = false) {
  if (typeof x?.title !== 'string') return null;
  const link = typeof x.link === 'string' ? checkLink(x.link) : null;
  let t = tracks.find(y => link ? y.link === link : !y.link && norm(y.title) === norm(x.title));
  if (!t) {
    t = { id: uid(), title: x.title, added: Date.now(), genre: GENRES.includes(x.genre) ? x.genre : '', ...(link ? { link } : { missing: true }) };
    await saveTrack(t); tracks.push(t);
  }
  if (own && !t.link) {
    if (!t.file && typeof x.file === 'string') t.file = x.file.slice(0, 300);
    const url = typeof x.url === 'string' ? cleanUrl(x.url) : '';
    if (!t.url && url) t.url = url;
    if (!t.source && typeof x.source === 'string') t.source = x.source.slice(0, 120);
    await saveTrack(t);
  }
  return t;
}
// Ник и аватар возвращаются, если на этом телефоне свои ещё не заданы
function restoreProfile(p) {
  if (!p) return;
  if (!prefs.nick && typeof p.nick === 'string') prefs.nick = p.nick.slice(0, 30);
  if (!prefs.avatar && typeof p.avatar === 'string' && p.avatar.length < 200000
    && /^data:image\/(jpeg|png);base64,[A-Za-z0-9+/=]+$/.test(p.avatar)) prefs.avatar = p.avatar;
  savePrefs(); showProfile();
}
async function restoreData(data) {
  if (data.app !== 'W-Werox' || !Array.isArray(data.tracks) || !Array.isArray(data.playlists)) throw new Error('bad backup');
  restoreProfile(data.profile);
  let count = 0;
  for (const x of data.tracks) {
    const t = await matchTrack(x, true); if (!t) continue;
    t.liked = t.liked || x.liked === true;
    t.plays = Math.max(t.plays || 0, Number(x.plays) || 0);
    if (!t.genre && GENRES.includes(x.genre)) t.genre = x.genre;
    if (!t.fx && x.fx) { const f = fxOf(x); if (hasFx(f)) t.fx = f; }
    await saveTrack(t); count++;
  }
  for (const item of data.playlists) {
    if (typeof item?.name !== 'string' || !Array.isArray(item.tracks)) continue;
    let p = playlists.find(y => y.name === item.name);
    if (!p) { p = { id: uid(), name: item.name, ids: [] }; playlists.push(p); }
    for (const x of item.tracks) { const t = await matchTrack(x, true); if (t && !p.ids.includes(t.id)) p.ids.push(t.id); }
    await savePl(p);
  }
  render(); return count;
}
$('restore').onchange = async e => {
  const file = e.target.files[0]; e.target.value = ''; if (!file) return;
  try {
    const count = await restoreData(JSON.parse(await file.text()));
    alert(tr('Копия восстановлена. Треков обновлено: {0}', count));
  } catch { return alert(tr('Не получилось прочитать копию.')); }
  await offerMissing();
};

/* ---------- Аккаунт, друзья и открытые профили (Firebase REST) ---------- */
// Вставьте значения своего проекта Firebase (см. инструкцию)
const FIREBASE = { apiKey: 'AIzaSyDPi0KdsC-Fz3NLKfphtj7G_iZn8ccpGmI', projectId: 'w-werox' };
const configured = () => !!(FIREBASE.apiKey && FIREBASE.projectId);
const staticSourceText = sourceText;
sourceText = s => s && s.startsWith('Из профиля: ') ? tr('Из профиля: {0}', s.slice(12)) : staticSourceText(s);

let session = (() => { try { return JSON.parse(localStorage.getItem('wwerox-auth')); } catch { return null; } })();
const saveSession = () => { try { session ? localStorage.setItem('wwerox-auth', JSON.stringify(session)) : localStorage.removeItem('wwerox-auth'); } catch {} };

class ApiError extends Error { constructor(status, code) { super(code); this.status = status; this.code = code; } }
async function call(url, options = {}) {
  const res = await fetch(url, options);
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(res.status, body.error?.message || '');
  return body;
}
const authCall = (method, data) => call(`https://identitytoolkit.googleapis.com/v1/accounts:${method}?key=${FIREBASE.apiKey}`,
  { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
async function token() {
  if (Date.now() > session.expires - 60000) {
    const r = await call(`https://securetoken.googleapis.com/v1/token?key=${FIREBASE.apiKey}`,
      { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ grant_type: 'refresh_token', refresh_token: session.refresh }) });
    Object.assign(session, { token: r.id_token, refresh: r.refresh_token, expires: Date.now() + r.expires_in * 1000 });
    saveSession();
  }
  return session.token;
}
const root = () => `https://firestore.googleapis.com/v1/projects/${FIREBASE.projectId}/databases/(default)/documents`;
async function db_(path, method = 'GET', body) {
  return call(root() + path, { method, headers: { Authorization: 'Bearer ' + await token(), 'Content-Type': 'application/json' },
    body: body && JSON.stringify(body) });
}
const encode = o => ({ fields: Object.fromEntries(Object.entries(o).map(([k, v]) =>
  [k, Array.isArray(v) ? { arrayValue: { values: v.map(x => ({ stringValue: x })) } } : { stringValue: v }])) });
const decode = d => ({ id: d.name.split('/').pop(), ...Object.fromEntries(Object.entries(d.fields || {}).map(([k, v]) =>
  [k, v.arrayValue ? (v.arrayValue.values || []).map(x => x.stringValue) : v.stringValue])) });
const listDocs = async path => ((await db_(path + '?pageSize=100')).documents || []).map(decode);
const validId = s => /^[A-Za-z0-9]{10,128}$/.test(s);

function errorText(e) {
  const c = e.code || '';
  if (/INVALID_LOGIN|INVALID_PASSWORD|EMAIL_NOT_FOUND|INVALID_EMAIL/.test(c)) return tr('Неверная почта или пароль.');
  if (/EMAIL_EXISTS/.test(c)) return tr('Не получилось зарегистрироваться. Проверьте почту или попробуйте войти.');
  if (/WEAK_PASSWORD/.test(c)) return tr('Пароль должен быть не короче 6 символов.');
  if (/TOO_MANY/.test(c)) return tr('Слишком много попыток. Подождите.');
  return tr('Ошибка сети или сервера. Попробуйте позже.');
}
const guard = fn => async (...a) => { try { await fn(...a); } catch (e) { alert(errorText(e)); } };

/* --- Что видят другие --- */
const myNick = () => (prefs.nick || 'User').slice(0, 30);
const privacy = () => session?.privacy || 'private';
function sharedData() {
  const mine = tracks.slice(0, 800);
  const index = new Map(mine.map((t, i) => [t.id, i]));
  const list = mine.map(t => ({ t: t.title.slice(0, 150), g: t.genre || '', f: t.liked ? 1 : 0, l: t.link || '' }));
  return JSON.stringify({ tracks: list, playlists: playlists.slice(0, 50).map(p =>
    ({ n: p.name.slice(0, 60), i: p.ids.map(id => index.get(id)).filter(i => i !== undefined) })) });
}
let published = '', publishTimer;
async function publish() {
  if (!session?.synced || !configured()) return;
  // При режиме «Никто» музыка на сервер не отправляется
  const hidden = privacy() === 'private';
  const doc = { nick: myNick(), privacy: privacy(), data: hidden ? '' : sharedData(),
    genres: hidden ? [] : [...new Set(tracks.map(t => t.genre).filter(Boolean))] };
  const key = session.uid + JSON.stringify(doc);
  if (key === published) return;
  if (doc.data.length > 380000) throw new ApiError(400, 'TOO_LARGE');
  await db_(`/cards/${session.uid}`, 'PATCH', encode({ nick: doc.nick }));
  await db_(`/profiles/${session.uid}`, 'PATCH', encode(doc));
  published = key;
}
const schedulePublish = () => {
  clearTimeout(publishTimer);
  if (session?.synced) publishTimer = setTimeout(() => saveCloud().then(publish).catch(() => {}), 4000);
};

/* --- Копия библиотеки в аккаунте --- */
// session.synced = true только когда этот телефон знает о содержимом копии и может её обновлять
let backedUp = '';
async function readCloud() {
  try { return decode(await db_(`/backups/${session.uid}`)).data || null; }
  catch (e) { if (e.status === 404) return null; throw e; }
}
async function saveCloud() {
  if (!session?.synced) return;
  const data = backupText(), key = session.uid + data;
  if (key === backedUp) return;
  if (new Blob([data]).size > 900000) throw new ApiError(400, 'TOO_LARGE');
  await db_(`/backups/${session.uid}`, 'PATCH', encode({ data }));
  backedUp = key;
}
async function syncAfterLogin() {
  const cloud = await readCloud();
  if (cloud && !confirm(tr('В аккаунте есть копия библиотеки. Восстановить её на этот телефон?'))) return accountView();
  if (cloud) await restoreData(JSON.parse(cloud));
  session.synced = true; saveSession(); accountView();
  await saveCloud(); await publish();
  render();
  if (cloud) alert(tr('Плейлисты из аккаунта лежат в папке «Музыка» на вкладке «Плейлисты».'));
}
$('cloudSave').onclick = guard(async () => {
  if (!session.synced && await readCloud() && !confirm(tr('Заменить копию в аккаунте библиотекой этого телефона?'))) return;
  session.synced = true; saveSession(); backedUp = '';
  await saveCloud(); await publish(); accountView(); toast(tr('Копия сохранена в аккаунт'));
});
$('cloudRestore').onclick = guard(async () => {
  const cloud = await readCloud();
  if (!cloud) return alert(tr('В аккаунте пока нет копии.'));
  const count = await restoreData(JSON.parse(cloud));
  session.synced = true; saveSession(); accountView();
  await saveCloud(); await publish(); alert(tr('Копия восстановлена. Треков обновлено: {0}', count));
  offerMissing();
});

/* --- Регистрация и вход --- */
async function signIn(method) {
  const email = $('email').value.trim(), password = $('password').value;
  const r = await authCall(method, { email, password, returnSecureToken: true });
  session = { uid: r.localId, email: r.email, token: r.idToken, refresh: r.refreshToken,
    expires: Date.now() + r.expiresIn * 1000, privacy: 'private', synced: false };
  // На новом устройстве восстанавливаем выбранную приватность
  if (method === 'signInWithPassword') {
    try {
      const old = decode(await db_(`/profiles/${session.uid}`));
      session.privacy = old.privacy || 'private';
      if (!prefs.nick && old.nick) { prefs.nick = old.nick; savePrefs(); showProfile(); }
    } catch (e) { if (e.status !== 404 && e.status !== 403) { session = null; throw e; } }
  }
  $('password').value = ''; saveSession(); accountView(); peopleView();
  await syncAfterLogin();
}
$('loginForm').onsubmit = e => { e.preventDefault(); guard(() => signIn('signInWithPassword'))(); };
$('signUp').onclick = guard(async () => { if ($('loginForm').reportValidity()) await signIn('signUp'); });
$('reset').onclick = guard(async () => {
  const email = $('email').value.trim();
  if (!email) return alert(tr('Сначала введите почту.'));
  try { await authCall('sendOobCode', { requestType: 'PASSWORD_RESET', email }); }
  catch (e) { if (!/EMAIL_NOT_FOUND/.test(e.code)) throw e; }
  alert(tr('Если такой аккаунт есть, письмо для сброса пароля отправлено.'));
});
function signOut() { clearTimeout(publishTimer); session = null; published = ''; backedUp = ''; saveSession(); accountView(); peopleView(); render(); }
$('signOut').onclick = signOut;
$('deleteAccount').onclick = async () => {
  if (!confirm(tr('Удалить онлайн-аккаунт и профиль? Музыка на телефоне останется.'))) return;
  clearTimeout(publishTimer);
  try {
    if (Date.now() - (session.expires - 3600000) > 240000) return alert(tr('Для удаления выйдите, войдите снова и повторите.'));
    for (const f of await listDocs(`/friends/${session.uid}/list`)) await db_(`/friends/${session.uid}/list/${f.id}`, 'DELETE');
    for (const r of await listDocs(`/requests/${session.uid}/from`)) await db_(`/requests/${session.uid}/from/${r.id}`, 'DELETE');
    await db_(`/backups/${session.uid}`, 'DELETE');
    await db_(`/profiles/${session.uid}`, 'DELETE');
    await db_(`/cards/${session.uid}`, 'DELETE');
    await authCall('delete', { idToken: await token() });
    signOut();
  } catch (e) { alert(errorText(e)); }
};
$('privacy').onchange = async e => {
  const before = session.privacy;
  if (!session.synced) { e.target.value = before; return alert(tr('Автосохранение выключено: сначала восстановите копию или сохраните этот список вместо неё.')); }
  session.privacy = e.target.value;
  try { await publish(); saveSession(); }
  catch (err) { session.privacy = before; e.target.value = before; alert(errorText(err)); }
};
function accountView() {
  $('noConfig').hidden = configured();
  $('loginForm').hidden = !configured() || !!session;
  $('signedIn').hidden = !configured() || !session;
  if (session) { $('myEmail').textContent = session.email; $('privacy').value = privacy(); $('syncOff').hidden = !!session.synced; }
}

/* --- Друзья и поиск людей --- */
const hiddenUsers = () => prefs.hidden || [];
function personRow(name, sub, onOpen, buttons = []) {
  const li = document.createElement('li');
  const main = el('button', '', 'main', onOpen);
  main.append(el('span', name), el('small', sub));
  const art = el('div', (name || '?').charAt(0).toUpperCase(), 'art');
  art.style.background = `hsl(${hue(name || '?')} 60% 45%)`;
  li.append(art, main, ...buttons.map(([label, fn]) => el('button', label, '', fn)));
  return li;
}
async function loadFriends() {
  const [requests, friends] = await Promise.all([listDocs(`/requests/${session.uid}/from`), listDocs(`/friends/${session.uid}/list`)]);
  $('requestsBox').hidden = !requests.length;
  $('requests').replaceChildren(...requests.map(r => personRow(r.nick || 'User', tr('Заявки'), () => {}, [
    [tr('Принять'), guard(async () => {
      await db_(`/friends/${session.uid}/list/${r.id}`, 'PATCH', encode({ nick: r.nick || 'User' }));
      await db_(`/requests/${session.uid}/from/${r.id}`, 'DELETE'); await loadFriends();
    })],
    [tr('Отклонить'), guard(async () => { await db_(`/requests/${session.uid}/from/${r.id}`, 'DELETE'); await loadFriends(); })]])));
  $('friendList').replaceChildren(...friends.map(f => personRow(f.nick || 'User', tr('Друзья'), () => openPerson(f.id, true))));
  if (!friends.length) $('friendList').append(empty(tr('Пока нет друзей.')));
}
$('addFriend').onclick = guard(async () => {
  const id = $('friendCode').value.trim();
  if (!validId(id) || id === session.uid) return alert(tr('Такой код не найден.'));
  let card;
  try { card = decode(await db_(`/cards/${id}`)); }
  catch (e) { if (e.status === 404) return alert(tr('Такой код не найден.')); throw e; }
  await publish();
  // Добавляя человека, вы разрешаете ему видеть профиль в режиме «Только друзья»
  await db_(`/friends/${session.uid}/list/${id}`, 'PATCH', encode({ nick: card.nick || 'User' }));
  await db_(`/requests/${id}/from/${session.uid}`, 'PATCH', encode({ nick: myNick() }));
  $('friendCode').value = ''; toast(tr('Заявка отправлена')); await loadFriends();
});
$('copyCode').onclick = () => {
  const box = $('myCode'); box.select(); document.execCommand('copy'); toast(tr('Код скопирован'));
};
$('findPeople').onsubmit = e => { e.preventDefault(); guard(async () => {
  const q = norm($('peopleQuery').value);
  const rows = await db_(':runQuery', 'POST', { structuredQuery: { from: [{ collectionId: 'profiles' }],
    where: { fieldFilter: { field: { fieldPath: 'privacy' }, op: 'EQUAL', value: { stringValue: 'public' } } }, limit: 100 } });
  // «Хардтек» и «hardtek» ищутся одинаково
  const words = /хардтек|hardte[ck]/.test(q) ? ['хардтек', 'hardtek', 'hardtec'] : [q];
  const found = rows.filter(r => r.document).map(r => decode(r.document))
    .filter(p => p.id !== session.uid && !hiddenUsers().includes(p.id))
    .map(p => {
      const data = parseShared(p.data);
      const hits = data.tracks.filter(t => words.some(w => norm(`${t.title} ${t.genre} ${tr(t.genre)}`).includes(w)));
      return { p, data, hits, byName: words.some(w => norm(p.nick || '').includes(w)) };
    }).filter(x => !q || x.hits.length || x.byName).sort((a, b) => b.hits.length - a.hits.length);
  $('peopleFound').replaceChildren(...found.map(x => personRow(x.p.nick || 'User',
    [`${tr('Треков')}: ${x.data.tracks.length}`, (x.hits[0] && q) ? x.hits.slice(0, 2).map(t => t.title).join(', ') : (x.p.genres || []).map(g => tr(g)).join(', ')].filter(Boolean).join(' • '),
    () => openPerson(x.p.id, false))));
  if (!found.length) $('peopleFound').append(empty(tr('Никого не нашлось.')));
})(); };

// Чужие данные проверяются: берём только строки и разрешённые ссылки
function parseShared(text) {
  let raw; try { raw = JSON.parse(text); } catch {}
  const all = (Array.isArray(raw?.tracks) ? raw.tracks.slice(0, 800) : []).map(x => typeof x?.t === 'string' ? {
    title: x.t.slice(0, 150), genre: typeof x.g === 'string' ? x.g.slice(0, 30) : '', liked: x.f === 1,
    link: typeof x.l === 'string' ? checkLink(x.l) : null } : null);
  const lists = (Array.isArray(raw?.playlists) ? raw.playlists.slice(0, 50) : [])
    .filter(p => typeof p?.n === 'string' && Array.isArray(p.i))
    .map(p => ({ name: p.n.slice(0, 60), tracks: p.i.map(i => all[i]).filter(Boolean) }));
  return { tracks: all.filter(Boolean), playlists: lists };
}
async function importTrack(x) {
  const known = new Set(tracks.map(t => t.id));
  const t = await matchTrack({ title: x.title, link: x.link || undefined, genre: x.genre });
  if (!known.has(t.id)) { t.source = 'Из профиля: ' + $('personName').textContent; await saveTrack(t); }
  render(); return t;
}
function sharedRow(x) {
  const li = document.createElement('li');
  const main = el('button', '', 'main', () => x.link ? openExternal(x.link) : toast(x.title));
  main.append(el('span', x.title), el('small', [tr(x.genre || 'Без жанра'), x.link ? serviceName(x.link) : ''].filter(Boolean).join(' • ')));
  li.append(el('div', x.link ? '↗' : '♪', 'art accent'), main,
    el('button', '+', 'heart', async () => showSheet(await importTrack(x))));
  return li;
}
function showTracks(title, list) {
  $('personListTitle').textContent = title;
  $('personTracks').replaceChildren(...list.map(sharedRow));
}
async function openPerson(id, isFriend) {
  let profile;
  try { profile = decode(await db_(`/profiles/${id}`)); }
  catch (e) {
    if (e.status !== 403 && e.status !== 404) return alert(errorText(e));
    if (!isFriend) return alert(tr('Профиль закрыт или заявка ещё не принята.'));
    return showMenu(tr('Профиль закрыт или заявка ещё не принята.'), [[tr('Удалить из друзей'), guard(() => removeFriend(id))]]);
  }
  const data = parseShared(profile.data);
  $('peopleHome').hidden = true; $('person').hidden = false;
  $('personName').textContent = profile.nick || 'User';
  const favorites = data.tracks.filter(t => t.liked);
  const groups = [[tr('Вся музыка'), data.tracks], [tr('Любимое'), favorites], ...data.playlists.map(p => ['☰ ' + p.name, p.tracks, p])];
  let current = null;
  $('personGroups').replaceChildren(...groups.map(([label, list, pl]) => el('button', `${label} (${list.length})`, '', () => {
    current = pl; showTracks(label, list); $('takePlaylist').hidden = !pl;
  })));
  $('takePlaylist').hidden = true; showTracks(tr('Вся музыка'), data.tracks);
  $('takePlaylist').onclick = async () => {
    if (!current) return;
    const p = { id: uid(), name: current.name, ids: [] };
    for (const x of current.tracks) { const t = await importTrack(x); if (!p.ids.includes(t.id)) p.ids.push(t.id); }
    await savePl(p); playlists.push(p); render(); toast(tr('Плейлист добавлен'));
  };
  $('removeFriend').hidden = !isFriend;
  $('removeFriend').onclick = guard(() => removeFriend(id));
  $('hideUser').onclick = () => { prefs.hidden = [...hiddenUsers(), id]; savePrefs(); closePerson(); $('peopleFound').replaceChildren(); };
}
function closePerson() { $('person').hidden = true; $('peopleHome').hidden = false; }
async function removeFriend(id) {
  await db_(`/friends/${session.uid}/list/${id}`, 'DELETE');
  closePerson(); await loadFriends();
}
$('personBack').onclick = closePerson;
function peopleView() {
  const ready = configured() && !!session;
  $('peopleHint').hidden = ready;
  $('peopleHint').textContent = tr(configured() ? 'Войдите в аккаунт в настройках.' : 'Онлайн-функции ещё не подключены: нужны настройки Firebase.');
  $('peopleHome').hidden = !ready; $('person').hidden = true;
  $('myCode').value = ready ? session.uid : '';
  if (!ready) for (const id of ['requests', 'friendList', 'peopleFound']) $(id).replaceChildren();
}
function findMode(people) {
  $('services').hidden = people; $('people').hidden = !people;
  $('modeServices').classList.toggle('active', !people); $('modePeople').classList.toggle('active', people);
  if (people) { peopleView(); if (session && configured()) guard(async () => { await publish(); await loadFriends(); })(); }
}
$('modeServices').onclick = () => findMode(false);
$('modePeople').onclick = () => findMode(true);
$('refreshFriends').onclick = guard(loadFriends);
$('lang').addEventListener('change', () => { accountView(); peopleView(); findMode(false); });
accountView(); peopleView(); socialReady = true;

applyTheme(); applyLanguage(); showProfile(); applyWallpaper();

(async () => {
  db = await openDb();
  tracks = (await req(store('tracks').getAll())).sort((a, b) => a.added - b.added);
  playlists = await req(store('playlists').getAll());
  render(); animate($('lib')); ensureCovers();
  await loadBgVideo();
  if (prefs.startTab && prefs.startTab !== 'lib') document.querySelector(`nav [data-tab="${prefs.startTab}"]`)?.click();
  if (prefs.resumeLast && prefs.lastTrack && byId(prefs.lastTrack)) {
    queue = [prefs.lastTrack]; pos = 0;
    const url = await loadUrl(prefs.lastTrack);
    if (url) { audio.src = url; audio.currentTime = prefs.lastTime || 0; applyFx(byId(prefs.lastTrack)); showIsland(byId(prefs.lastTrack)); showCover(byId(prefs.lastTrack)); syncNative(); }
  }
  navigator.storage?.persist?.();
  window.Android?.ready();
})().catch(() => alert(tr('Не удалось открыть хранилище. Откройте приложение не в режиме инкогнито.')));
setInterval(() => { if (queue[pos]) { prefs.lastTrack = queue[pos]; prefs.lastTime = audio.currentTime || 0; savePrefs(); } }, 4000);
