# Part 1

Goal: the movie list needs a login, the app sends the token with every request, and the user can
log out.

Before you start, read `src/app/login/login.ts` and `src/app/user-service.ts`, then log in as
`editor` and look at what happened:

- `UserService.login()` sends username and password to `POST /api/token/`. The development server
  forwards that request to Authlight on port 8080 (`proxy.conf.json`), and every other `/api/`
  request to the backend.
- The response holds two tokens, `access` and `refresh`. `Login` stores `access` with
  `storeToken()` in local storage. In DevTools: *Application* → *Local storage*.
- Paste the token into <https://www.jwt.io/>. The payload shows `username`, `groups` and the expiry
  (`exp`). jwt.io cannot check the signature here, because the key address in the token is not
  public; the payload is readable anyway.

Saving still fails after the login. Nothing sends the token yet.

Docs: [`localStorage`](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)

---

## Step 1: protect the movie list in the backend

`GET /api/movies/` and `GET /api/movies/{id}/` still answer without a token. Every other route in
`yamod/backend/main.py` already asks for one. The genre routes show how:

```python
def list_genres(session: SessionDep, user: CurrentUser):
```

`CurrentUser` comes from `auth.py`. FastAPI runs its check before the route: without a valid token
the request ends with 401, and with one, `user` holds the token's payload.

*Put this comment above `list_movies` in `main.py`:*

```python
# TODO (Part 1): list_movies and get_movie only for a logged-in user
```

Add `user: CurrentUser` to `list_movies` and `get_movie`. In `list_movies`, put it before the
parameters that have a default value; Python does not allow it after them.

Both routes return `MovieRead.model_validate(movie)`. Replace that with `movie_read(movie, user)`.
`movie_read` is above the routes; it hides the revenue from users outside `Content Editors`.

Reload the movie list. It fails now, with 401 in the Network tab.

Docs: [Dependencies](https://fastapi.tiangolo.com/tutorial/dependencies/),
[`HTTPBearer`](https://fastapi.tiangolo.com/reference/security/#fastapi.security.HTTPBearer)

---

## Step 2: send the token with every request

An interceptor is a function every request of `HttpClient` passes through. It can change the
request before it is sent, here by adding the header the backend reads:

```
Authorization: Bearer eyJhbGciOi…
```

```bash
ng generate interceptor auth
```

*Paste this into `auth-interceptor.ts`, replacing the line with `return`:*

```ts
  // TODO (Part 1): read the token from UserService. Without a token, pass req on unchanged.
  // With one, pass on a copy of req with the Authorization header.
```

A request cannot be changed, only copied: `req.clone({ setHeaders: { … } })` returns a copy with
the extra header. `inject(UserService)` works inside the interceptor.

The interceptor has to be registered. *Paste this into `app.config.ts`, as the last entry of
`providers`:*

```ts
    provideHttpClient(withInterceptors([authInterceptor])),
```

`HttpClient` works without `provideHttpClient()`, but interceptors are only registered through it.
Its imports:

```ts
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './auth-interceptor';
```

Log in as `editor`. The list loads, and saving and deleting work. In the Network tab, the *Headers*
of every request show `Authorization: Bearer ey…`.

Docs: [Interceptors](https://angular.dev/guide/http/interceptors#modifying-requests),
[Configuring interceptors](https://angular.dev/guide/http/interceptors#configuring-interceptors),
[`Authorization`](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Authorization)

---

## Step 3: log out

*Paste this into `app.html`, after the Log in link:*

```html
  <button matButton type="button" (click)="logout()">Log out</button>
```

*And this comment into the `UserService` class:*

```ts
  // TODO (Part 1): logout() removes the token from local storage
```

*And this into the `App` class:*

```ts
  // TODO (Part 1): logout() logs out through UserService and opens /login
```

Both buttons show all the time for now. Part 2 changes that.

After *Log out*, the key `access_token` is gone from *Local storage*, and the movie list fails
again.

Docs: [`removeItem()`](https://developer.mozilla.org/en-US/docs/Web/API/Storage/removeItem)

---

## Done when

- logged out, the movie list does not load
- logged in as `editor`, it loads, and saving a movie works
- logged in as `reader`, saving works and deleting fails
- the Network tab shows the token in the `Authorization` header of every request
- *Log out* removes the token from local storage
- `ng build` exits without errors
