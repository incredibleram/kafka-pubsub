# Kafka mini project (Node + Express + TypeScript)

A small learning project that shows a simple HTTP API producing messages to Kafka and a consumer logging them.

## Prereqs
- Node.js 18+
- Docker + Docker Compose

## Quick start
```bash
docker compose up -d
cp .env.example .env
npm install
npm run dev
```

## Endpoints
- `GET /health`
  - returns `{ "status": "ok" }`
- `POST /messages`
  - body: `{ "value": "hello", "key": "optional" }`
  - sends a Kafka message to the configured topic

Example:
```bash
curl -X POST http://localhost:3000/messages \
  -H 'Content-Type: application/json' \
  -d '{"value":"hello from kafka"}'
```

## Useful scripts
- `npm run dev` - start API in watch mode
- `npm run build` - compile TypeScript
- `npm run start` - run compiled server
- `npm run lint` - lint TypeScript files
- `npm run typecheck` - typecheck without emitting

## Notes
- Consumer logs each message to stdout.
- Topic defaults to `demo-messages` and is auto-created by Kafka if enabled.
