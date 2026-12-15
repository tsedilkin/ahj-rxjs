# Polling сообщений на RxJS (AHJ)

![CI](https://github.com/tsedilkin/ahj-rxjs/actions/workflows/web.yml/badge.svg)

**GitHub Pages:** https://tsedilkin.github.io/ahj-rxjs/

## Что реализовано

Обязательная задача из ДЗ «11. RxJS» (ветка AHJ-50):

- REST endpoint `GET /messages/unread` с генерацией сообщений через `@faker-js/faker`
- Виджет входящих на клиенте: опрос через RxJS `interval` + `ajax.getJSON`
- Новые сообщения добавляются сверху, предыдущие не удаляются
- `subject` длиннее 15 символов сокращается с многоточием
- Дата `received` в формате `ЧЧ:ММ ДД.ММ.ГГГГ`
- Ошибки запроса (сервер недоступен / не 200) обрабатываются как отсутствие новых сообщений
- Сборка Webpack + деплой frontend на GitHub Pages через GitHub Actions

Задачи со звёздочкой (Posts with comments, Project Management Dashboard) не реализованы.

## Структура

```
frontend  — клиент (Webpack + RxJS)
backend   — сервер Express + /messages/unread
```

## Важно про GitHub Pages

Frontend на Pages — это только статика. Backend на Pages **не работает**.

Без запущенного/задеплоенного сервера опрос уйдёт на недоступный адрес (по умолчанию `localhost:3000`). На Pages клиент сразу подскажет, что нужен backend, и даст поле для URL сервера.

## Запуск backend

```bash
cd backend
npm install
npm start
# http://localhost:3000
# GET /messages/unread
```

### Деплой backend (по желанию, ★ в ТЗ)

Можно выложить на [Render](https://render.com/) или [Vercel](https://vercel.com/):

1. Root Directory: `backend`
2. Build: `npm install`
3. Start: `npm start` (для Render)
4. После деплоя скопируйте URL вида `https://YOUR-SERVICE.onrender.com`

Подключите клиент:

- поле «Адрес сервера» на странице
- query-параметр: `?host=https://YOUR-SERVICE.onrender.com`
- `localStorage`: ключ `rxjsHttpHost`
- при сборке frontend: `API_HTTP_HOST`

Пример для Pages:

`https://tsedilkin.github.io/ahj-rxjs/?host=https://YOUR-SERVICE.onrender.com`

## Запуск frontend

```bash
cd frontend
npm install
npm start
# http://localhost:8080
```

По умолчанию клиент ходит на `http://localhost:3000` — этого достаточно для локальной разработки (`npm start` + backend на :3000).

```bash
cd frontend
npm run build
```
