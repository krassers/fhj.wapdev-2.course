# yamod — WAPDEV-2, Lab 5

Lab 5 continues the YAMOD frontend from Lab 4. Users log in through Authlight, the service from the
backend course, the app sends the token with every request, and it shows each user only what they
may do.

Topic of the day: security. Part 1 connects the login to Authlight and the backend. Part 2 makes the
app aware of who is logged in.

---

## 1. Getting started

Commit your Lab 4 work first. Checking out a new branch changes the whole repo.

This lab runs three programs, each in its own terminal: Authlight on port 8080, the yamod backend on
port 8000, and `ng serve` on port 4200.

### Step 1: fetch the repository and check out `lab5/start`

```bash
git fetch
git checkout -b lab5-part1 origin/lab5/start
```

### Step 2: start Authlight

If you have the `authlight-data` folder from Lab 3 of the backend course, with the users `editor`
and `reader` and the group `Content Editors`, start it from there:

```bash
cd authlight-data
source .venv/bin/activate
authlight runserver 8080
```

On Windows, the second line is `.venv\Scripts\activate`.

Otherwise set it up first, in a folder outside this repository. Authlight needs Python 3.12 or
newer.

```bash
mkdir authlight-data
cd authlight-data
python3 -m venv .venv
source .venv/bin/activate
pip install "git+https://github.com/kaykay-dv/authlight@91a79b63c4dff5c7a9a3b9ffc95ccadc837f86c0"
authlight init
```

On Windows, use `python` instead of `python3`.

Open `.env` in that folder and change two lines. The defaults are a 5-minute token and 5 logins per
hour.

```
JWT_ACCESS_TOKEN_LIFETIME_MINUTES=60
API_THROTTLE_ANON=100/hour
```

Then create an administrator and start Authlight:

```bash
authlight createsuperuser
authlight runserver 8080
```

Sign in at <http://127.0.0.1:8080/console/> with that administrator. Under *Groups*, add the group
`Content Editors`. Under *Users*, add `editor` with the password `Editor-pass-123` and put them in
`Content Editors`, and add `reader` with the password `Reader-pass-123` and no group.

### Step 3: start the backend

In a second terminal:

```bash
cd yamod/backend
source .venv/bin/activate
pip install -r requirements.txt
fastapi dev
```

`pip install` adds PyJWT, which the backend uses to check the tokens from Authlight.

### Step 4: start the frontend

In a third terminal:

```bash
cd yamod/frontend
ng serve
```

No `npm ci` this time; `lab5/start` adds no npm package.

Open <http://localhost:4200>. The movie list loads. Saving, deleting and the genres do not.

### The users

| User | Password | Group | May |
|---|---|---|---|
| `editor` | `Editor-pass-123` | `Content Editors` | read, create, change, delete |
| `reader` | `Reader-pass-123` | none | read, create, change |

---

## 2. Part 1, Part 2, Extension

Everybody starts at Part 1.

| | Page | What it is |
|---|---|---|
| Part 1 | [`part-1.md`](part-1.md) | The movie list needs a login, the token goes with every request, logout. Step-by-step instructions. |
| Part 2 | [`part-2.md`](part-2.md) | The app knows who is logged in: toolbar, guard, Delete by group. Requirements only. |
| Extension | [`extension.md`](extension.md) | Two options to pick from. |

---

## 3. The checkpoint

After about 30 minutes we go through Part 1 together. Before you continue with Part 2, commit your
changes:

```bash
git add -A && git commit -m "my part 1 attempt"
```

Then check the *Done when* list at the end of the [Part 1 page](part-1.md).

- If everything on it is true, continue with Part 2 on your own code.
- If something on it is not true, or you are not sure, start Part 2 from the checkpoint. Your own
  work stays on your branch.

  ```bash
  git checkout -b lab5-part2 origin/lab5/checkpoint
  ```

Leave all three programs running while you switch. The backend reloads by itself, and if you were
logged in, you stay logged in.

---

## 4. Submitting

At the end of the lab, commit your work and pack it into a ZIP file. Use your last name instead of
`mustermann`:

```bash
git add -A
git commit -m "lab 5"
git archive --format=zip -o lab5-mustermann.zip HEAD
```

`git archive` packs what is committed on your branch, and only the files git tracks. `node_modules`
and everything in `.gitignore` stay out. Upload the ZIP to Moodle by the end of the lab day.

---

## 5. What is new in the repo

| Path | What it is |
|---|---|
| `yamod/backend/auth.py` | The check each route runs: it verifies the token with Authlight's public key. Read it; you change one file in Part 1, `main.py`. |
| `yamod/backend/main.py` | Every route except the two that read movies needs a token. Deleting needs the group `Content Editors`. |
| `yamod/frontend/src/proxy.conf.json` | Sends `/api/token/` to Authlight and every other `/api/` request to the backend. |
| `yamod/frontend/src/app/user-service.ts` | Sends the login and keeps the token in local storage. |
| `yamod/frontend/src/app/login/` | Finished example: the login page at `/login`. Read it before you write anything. |

The backend answers **401** when a request has no valid token, and **403** when a user outside
`Content Editors` deletes. A user outside `Content Editors` sees every movie's revenue as `null`.

The backend never asks Authlight whether a token is valid. It loads Authlight's public key once and
checks the signature itself.

The backend's documentation at <http://127.0.0.1:8000/docs> has an *Authorize* button. Paste an
access token there, without `Bearer` in front of it.

---

## 6. If something does not work

1. *The login failed. Is Authlight running?*: start Authlight on port 8080 (step 2).
2. *Wrong username or password.*: the user does not exist in your `authlight-data`, or the password
   differs. Check them at <http://127.0.0.1:8080/console/>.
3. Requests fail with 503 *Authlight is not reachable on port 8080*: the backend could not load the
   public key. Start Authlight.
4. *Too many login attempts.*: Authlight locks a user after five wrong passwords, and limits logins
   per hour. Check the `.env` lines from step 2, or run `authlight axes_reset` in the
   `authlight-data` folder.
5. `ModuleNotFoundError: No module named 'jwt'`: `pip install -r requirements.txt` was not run, or
   not in the activated `.venv`.
6. Every request fails with 401: you are not logged in, or the token has expired (after 60 minutes).
   Log in again.
7. Open the Network tab with F12 and click a request. Its *Headers* show whether `Authorization`
   was sent.
