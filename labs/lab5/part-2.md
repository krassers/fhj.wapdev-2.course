# Part 2

In Part 1 the app learned to log in and send the token. In Part 2 it knows who is logged in, and
shows each user only what they may do.

This time you get requirements, and you decide how to solve them.

---

## Where you start

If everything on Part 1's *Done when* list was true, you continue with your own code. Otherwise you
start from `lab5/checkpoint`, which has the same state.

---

## What it has to do

1. `UserService` knows whether someone is logged in, as a signal. After a reload the app still
   knows. A token that has already expired when the app loads counts as logged out.

2. The toolbar shows *Log in* when nobody is logged in. When someone is, it shows the menus, the
   username and *Log out*.

3. Every page except `/login` needs a login. Opening one while logged out shows the login page.

4. *Delete* appears only for a user in the group `Content Editors`. The token's `groups` claim
   lists the user's groups.

5. As `reader` you can create and change movies, and no movie has a *Delete* button. As `editor`
   you see *Delete* as well.

---

## Hints

### Reading the token

The payload is the middle part of the token, Base64URL-encoded JSON. *Paste this into
`user-service.ts`, above the class:*

```ts
interface TokenPayload {
  username: string;
  groups: string[];
  exp: number;
}

function readPayload(token: string | null): TokenPayload | null {
  if (!token) {
    return null;
  }
  try {
    const part = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(atob(part));
  } catch {
    return null;
  }
}
```

jwt.io shows the same payload. `exp` is in seconds, `Date.now()` in milliseconds.

### The login state

Keep the token in a `signal`. The username, the groups and whether someone is logged in are
`computed` from it. Login and logout set the signal as well as local storage.

### The guard

```bash
ng generate guard auth
```

It asks which type of guard; keep `CanActivate`. A guard is a function. It returns `true` to let
the navigation through, or a `UrlTree` to redirect: `inject(Router).parseUrl('/login')`.

### A group that changed

A user added to a group in Authlight gets it at the next login. The groups are in the token, and a
token is only issued at login.

### Docs

- [Computed signals](https://angular.dev/guide/signals#computed-signals)
- [Route guards](https://angular.dev/guide/routing/route-guards#canactivate),
  [what a guard can return](https://angular.dev/guide/routing/route-guards#route-guard-return-types)
- [`Router.parseUrl`](https://angular.dev/api/router/Router#parseUrl)
- [`atob()`](https://developer.mozilla.org/en-US/docs/Web/API/Window/atob)

---

Hiding a button changes what the user sees. What the user may do is decided by the backend, which
checked every delete request from the start of this lab. Extension B shows it.
