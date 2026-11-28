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

## Getting started

Setup steps will be added with the first runnable version.

## License

[MIT](LICENSE)
