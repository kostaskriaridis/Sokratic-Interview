# Sokratic Interview

Монорепа на Turborepo: Next.js фронтенд + Fastify бэкенд.

## Структура

```
modules/
  web/      — Next.js приложение (порт 3000)
  server/   — Fastify сервер + OpenAI + SQLite (порт 4000)
```

## Как запускать

```bash
npm install

# настроить ключи (один раз)
cp modules/server/.env.example modules/server/.env   # вписать OPENAI_API_KEY

# запустить web + server одной командой
npm run dev
```

- web → http://localhost:3000
- server → http://localhost:4000
