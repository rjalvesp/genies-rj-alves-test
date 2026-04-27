# Backend Coding Test — TypeScript

A pre-configured TypeScript + Fastify + Zod starter project. Everything is set up so you can focus on writing code.

## Getting Started

```bash
npm install
npm run dev
```

The server starts on `http://localhost:3000`. A health check is available at `GET /health`.

## Available Scripts

| Script              | Description                      |
| ------------------- | -------------------------------- |
| `npm run dev`       | Start dev server with hot reload |
| `npm run build`     | Compile TypeScript to `dist/`    |
| `npm start`         | Run compiled output              |
| `npm run typecheck` | Type-check without emitting      |

## Stack

- **Runtime:** Node.js
- **Language:** TypeScript (strict mode)
- **Framework:** [Fastify](https://fastify.dev/)
- **Validation:** [Zod](https://zod.dev/)

## Developer Notes

### To be added

- Unit tests
- Documentation
- Providers for the process manager
- Aliased paths
- Add environment variables configuration for max concurrent workers and delay default time
