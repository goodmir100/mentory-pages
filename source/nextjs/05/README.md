# 05 — Граница Server и Client Components

Запуск из этой папки: `npm ci`, затем `npm run dev -- --hostname 127.0.0.1`.

## Дерево компонентов
```
RootLayout [Server]
└── CatalogLayout [Server]
    ├── CatalogPage [Server] — список
    └── CoursePage [Server] — карточка
        └── FavoriteButton [Client] — состояние и обработчик
```

`use client` расположен только в FavoriteButton: там нужны useState и обработчик нажатия.
Сервер передаёт только сериализуемые строки id и title; обработчик создаётся на клиенте. Состояние локальное и сбрасывается при размонтировании.

