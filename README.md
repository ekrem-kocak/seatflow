# Seatflow

A ticketing app for events, shows, seats and reservations.
Built with Angular and ASP.NET Core (.NET 10).

> Status: in progress. The first version (v0.1) is under development.

## The core problem

Two people click the same seat at the same time. Only one of them gets it.
The other sees a clear conflict message. Tests prove it.

## Stack

- **Frontend:** Angular, Nx, Signals, NgRx SignalStore, PrimeNG, Tailwind CSS
- **Backend:** ASP.NET Core Web API, EF Core, PostgreSQL
- **Auth:** Keycloak (OAuth 2.0 / OIDC)
- **Tests:** xUnit, Testcontainers, Vitest, Playwright
- **Infra:** Docker Compose, GitHub Actions

## Roadmap

| Version | Focus                                                                |
| ------- | -------------------------------------------------------------------- |
| v0.1    | End-to-end booking: events, shows, seat selection, no double booking |
| v0.2    | Clean Architecture, query performance, Redis cache                   |
| v0.3    | Concurrency, idempotency, live seat map with SignalR                 |
| v0.4    | Event search with Elasticsearch, messaging with RabbitMQ             |
| v0.5    | Resilience, observability, quality gates                             |

## Repository layout

One repository for both sides. The Angular apps live in an Nx workspace at the root, the API lives in `server/`.

```
apps/web        Customer app (Angular)
apps/admin      Admin app (Angular)
apps/*-e2e      Playwright end-to-end tests
libs/           Shared Angular libraries (coming next)
server/         ASP.NET Core API, .NET 10 (coming next)
```

## Getting started

Requirements: Node.js 24 and pnpm 10.

```bash
pnpm install
pnpm start:web      # customer app on http://localhost:4200
pnpm start:admin    # admin app on http://localhost:4300
pnpm test           # unit tests (Vitest)
pnpm lint
```

Backend setup will be added with the API.

## License

[MIT](LICENSE)
