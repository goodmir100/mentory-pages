# 06 — Асинхронная загрузка серверной страницы

Из этой папки: `npm ci`; скопируйте `.env.example` в `.env.local`.
В отдельном терминале: `cd stand`, `npm install`, `npm start`.
В первом терминале: `npm run dev -- --hostname 127.0.0.1`.
Production: `npm run build`, затем `npm run start -- --hostname 127.0.0.1`.

`/catalog` — Server Component: GET /courses с `cache: "no-store"`, проверка статуса и формы данных. При ошибке отображается состояние с повторной загрузкой.
Браузер получает уже отрендеренный ответ Next.js; запрос к стенду выполняется на сервере, поэтому браузеру не требуется обращаться к backend.