# Extension

Start this once Part 2 is done. Until then, stay on [Part 2](part-2.md); it covers what matters
most today.

The Extension is open-ended, and you do not have to finish it. There is no solution branch for it,
because it is about the decisions you make, and more than one answer is fine.

There are two options. Pick one.

---

## Option A: log out when the backend rejects the token

A token is valid for 60 minutes. When it expires while the app is open, the app still shows the user
as logged in, and every request fails with 401. When any request comes back with 401, log the user
out and show the login page.

The interceptor sees every response. `next(req)` returns an Observable; `catchError` in its `pipe`
runs when the request fails. After handling the error, pass it on with `throwError(() => error)`, so
the component that sent the request still shows its own message. Both come from `rxjs`.

A wrong password also answers 401. That one belongs to the login page and must not log anyone out.

Docs: [Interceptors](https://angular.dev/guide/http/interceptors#intercepting-response-events),
[`catchError`](https://rxjs.dev/api/operators/catchError),
[`throwError`](https://rxjs.dev/api/index/function/throwError)

To test it: set `JWT_ACCESS_TOKEN_LIFETIME_MINUTES=1` in Authlight's `.env`, restart Authlight, log
in, wait a minute, then open another page. Set it back to 60 afterwards.

---

## Option B: delete a movie without the app

As `reader`, the app shows no *Delete* button. Delete a movie as `reader` anyway, with `curl` in a
terminal:

```bash
curl -X POST http://127.0.0.1:8080/api/token/ -d "username=reader&password=Reader-pass-123"
```

```bash
curl -i -X DELETE http://127.0.0.1:8000/api/movies/1/ -H "Authorization: Bearer <token>"
```

Replace `<token>` with the `access` token from the first command. On Windows PowerShell, type
`curl.exe` instead of `curl`.

Note the status code. Then remove `user: ContentEditor` from `delete_movie` in
`yamod/backend/main.py`, run the second command again, and note the status code.

Put the line back and run `python seed.py` in `yamod/backend`, which brings the movie back. What
does the result say about the hidden *Delete* button?

