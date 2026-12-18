# DriveGo — новий сайт

Статичний багатосторінковий сайт (Запоріжжя): вантажні перевезення, оренда авто, робота водієм таксі, СТО.

- `src/build.js` — контент і шаблони сторінок, `node src/build.js` збирає сайт у `docs/`
- `src/style.css`, `src/main.js` — стилі та скрипти
- `build_images.py` — оптимізація оригінальних зображень у WebP (потрібна папка `img/raw` з оригіналами)
- `docs/` — готовий сайт (GitHub Pages: Settings → Pages → Branch `main`, папка `/docs`)

Форми: за замовчуванням відкривають WhatsApp із готовим текстом. Щоб надсилати на сервер, вкажіть endpoint у `data-endpoint` на `<body>` (`src/build.js`, функція `page`).
