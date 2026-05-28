Bongo Cat: Deluxe Edition
=========================

Как запустить
-------------
1. Открой папку проекта в VS Code или в проводнике.
2. В терминале выполни:
   npm install
   npm start

Это откроет отдельное окно Electron.

Если нужен локальный сервер:
   python -m http.server 8000
и открыть:
   http://localhost:8000

Как собрать installer EXE
--------------------------
1. Установи зависимости:
   npm install
2. Собери установщик:
   npm run dist

Готовый installer появится в папке dist.

Куда кидать файлы
-----------------

Коты:
  assets/cats/kot.jpg
  assets/cats/kot2.jpg
  assets/cats/kot3.jpg
  assets/cats/kot4.jpg
  assets/cats/kot5.jpg
  assets/cats/kot6.jpg

Миры:
  assets/worlds/world1.jpg
  assets/worlds/world2.jpg
  assets/worlds/world3.jpg
  assets/worlds/world4.jpg
  assets/worlds/world5.jpg
  assets/worlds/world6.jpg
  assets/worlds/world7.jpg
  assets/worlds/world8.jpg
  assets/worlds/world9.jpg
  assets/worlds/world10.jpg

Машины для мини-игры:
  assets/cars/car1.jpg
  assets/cars/car2.jpg
  assets/cars/car3.jpg

Музыка:
  assets/music/music.mp3

Звуки:
  assets/sounds/tap.mp3    — клик по коту
  assets/sounds/shock.mp3  — ход в крестиках-ноликах
  assets/sounds/money.mp3  — награда за победу
  assets/sounds/ydar.mp3   — нажатия кнопок
  assets/sounds/meny.mp3   — возврат в меню

Картинки улучшений:
  assets/boosts/repo.png
  assets/boosts/repo2.png
  assets/boosts/repo3.png

Важно:
- Сейчас игра берёт задний план только из миров.
- Если файла нет, игра не ломается и показывает fallback.
- Файлы можно добавить позже, просто соблюдай названия.
- Промокод для скрытой панели: BongaCat

Как устроена история
--------------------
История идёт как книжка в начале игры.
Кнопка "Дальше" работает сразу.
Кнопка "Играть" открывает основную игру только после последней страницы.

Как добавлять новых котов
-----------------------
1. Добавь картинку в assets/cats/.
2. Открой data/catsData.js.
3. Добавь новый объект в массив APP_CATS_DATA.
4. Укажи image: 'assets/cats/имя_файла.jpg'.

Как добавлять новые миры
------------------------
1. Добавь картинку в assets/worlds/.
2. Открой data/worldsData.js.
3. Добавь новый объект мира в APP_WORLDS_DATA.
4. Укажи art: 'assets/worlds/имя_файла.jpg'.

Порядок миров сейчас такой:
  world1 — 0
  world2 — 2000
  world3 — 3000
  world4 — 4000
  world5 — 5000
  world6 — 6000
  world7 — 7000
  world8 — 8000
  world9 — 9000
  world10 — 10000

Музыка
------
1. Положи трек в assets/music/music.mp3.
2. В игре нажми кнопку "Музыка" слева снизу.
3. Трек автоматически зацикливается.
4. Там же можно изменить громкость и скорость.

Примечание:
- Если используешь свои mp3, просто замени файл music.mp3.
- Можно загрузить трек через окно музыки, он сохранится в библиотеке.

Как устроены мини-игры
----------------------
- Поймай рыбу
- Крестики-нолики


Панель промокода
----------------
Открой настройки и нажми кнопку «Промокод».

Как сделать EXE через Electron
------------------------------
1. Открой терминал в папке проекта.
2. Выполни:
   npm install
   npm run dist
3. После сборки смотри в папку dist.

Путь для файлов лучше без русских букв
--------------------------------------
Если сборка ведёт себя странно, перенеси проект в папку вроде:
  C:\Games\BongoCat
