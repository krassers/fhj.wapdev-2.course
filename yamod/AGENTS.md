# yamod

A movie database. Angular frontend in `frontend/`, FastAPI backend in `backend/`. Users log in
through Authlight on port 8080; the backend checks their token on every request.

## Commands

| What | Where | Command |
|---|---|---|
| Backend | `backend/`, venv active | `fastapi dev` (port 8000) |
| Backend tests | `backend/`, venv active | `pytest` |
| Frontend | `frontend/` | `ng serve` (port 4200, proxies `/api/`) |
| Frontend build and tests | `frontend/` | `ng build`, `ng test --no-watch` |

A change is finished when all three checks pass: `pytest`, `ng build`, `ng test --no-watch`.

## Backend

- FastAPI with SQLModel and SQLite. Tables and request/response models in `models.py`, routes in
  `main.py`, the token check in `auth.py`.
- A route takes `session: SessionDep` and, last, the user: `user: CurrentUser` or
  `user: ContentEditor`. `ContentEditor` requires the group `Content Editors` and answers 403
  otherwise.
- Current FastAPI and SQLModel only: `Annotated` dependencies, the `lifespan` handler,
  `session.exec(select(...))`, `Model.model_validate(...)`. Not `@app.on_event`, `session.query`,
  `from_orm`, `orm_mode`.
- Each resource has a `...Read` model for responses.
- Tests live in `backend/tests/` and use the fixtures in `conftest.py`: an empty in-memory database
  per test, and the clients `editor`, `reader` and `anonymous`. `make_movie()` creates a movie.
  `tests/test_genres.py` shows the pattern.
- `seed.py` rebuilds the database from the CSV and deletes everything in it. Never run it from a
  test.

## Frontend

Angular 22, zoneless, Angular Material.

- Standalone components only. No `NgModule`, no `standalone: false`.
- `@if`, `@for` with `track`, `@switch`. No `*ngIf`, `*ngFor`.
- Services use `@Service()`. `HttpClient` is used only in the `*-service.ts` files.
- No `provideHttpClient()` anywhere except the existing
  `provideHttpClient(withInterceptors([authInterceptor]))` in `app.config.ts`. It is needed for the
  interceptor; do not change or remove it.
- No `provideZoneChangeDetection()`. No `.component` in file names.
- State in `signal`, derived values in `computed`.
- Reactive forms.
- RxJS operators: `map`, `filter`, `debounceTime`, `switchMap`. No `subscribe` inside a `subscribe`.
- A page that loads data shows a message when loading fails.
- Never bypass Angular's sanitizer (`bypassSecurityTrust…`).
- Routes are in `app.routes.ts`. Every page except `/login` has `canActivate: [authGuard]`.
- Specs: a component that injects a service using `HttpClient` needs
  `providers: [provideHttpClientTesting()]`, and so does every component that renders it. Links need
  `provideRouter([])`. A required input is set with `fixture.componentRef.setInput(...)`.

## Users

| User | Password | Group |
|---|---|---|
| `editor` | `Editor-pass-123` | `Content Editors` |
| `reader` | `Reader-pass-123` | none |

## Working on a ticket

- The ticket is `workflow/TICKET.md`. The plan goes to `workflow/PLAN.md`, the review to
  `workflow/REVIEW.md`.
- Three skills take a ticket through: `plan-ticket`, `implement-ticket`, `review-ticket`.
- Change only what the ticket needs. No new dependency without asking.
- When something is unclear, ask. Do not guess.
