# Pocker

A Telegram Mini App with two features:

- **Planning Poker** — create a room, share its code and password, vote on estimates with a card set, reveal the round, and see min / average / max. Everyone can filter the results by role for themselves; the room owner controls when a round is revealed and when the next one starts.
- **Desk booking** — pick an office, view its floor plan, and book a free desk for a given weekday (up to two weeks ahead, one desk per day).

## Stack

- **Backend:** Java 21, Spring Boot, PostgreSQL, Flyway, WebSocket/STOMP, JWT auth.
- **Frontend:** React, TypeScript, Vite, React Router, TanStack Query.

## Running

```bash
cp .env.example .env
docker compose up --build
```

Set `TELEGRAM_BOT_TOKEN` and `JWT_SECRET` in `.env` first. The app is then served at `http://localhost:8081`.
