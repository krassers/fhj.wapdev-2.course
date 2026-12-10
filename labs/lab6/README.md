# yamod — WAPDEV-2, Lab 6

Lab 6 works with code an agent wrote. Part 1 reviews a feature built by an agent. Part 2 takes a
ticket through a workflow with a coding agent, and then your partner reviews the result.

---

## 1. Getting started

Commit your Lab 5 work first. Checking out a new branch changes the whole repo.

This lab runs Authlight, the backend and `ng serve` as in Lab 5, and your coding agent in a fourth
terminal.

### Step 1: fetch the repository and check out `lab6/start`

```bash
git fetch
git checkout -b lab6-part1 origin/lab6/start
```

### Step 2: start Authlight

In the `authlight-data` folder from Lab 5:

```bash
cd authlight-data
source .venv/bin/activate
authlight runserver 8080
```

On Windows, the second line is `.venv\Scripts\activate`. If you do not have the folder, set it up
as in [Lab 5, step 2](../lab5/README.md#step-2-start-authlight).

### Step 3: start the backend and load the data again

In a second terminal:

```bash
cd yamod/backend
source .venv/bin/activate
pip install -r requirements.txt
python seed.py
fastapi dev
```

`pip install` adds pytest, which runs the backend tests. `python seed.py` rebuilds the database
with today's data. **It deletes every change you made to the data in Lab 5.**

### Step 4: start the frontend

In a third terminal:

```bash
cd yamod/frontend
ng serve
```

### Step 5: start your coding agent

In a fourth terminal, in the `yamod` folder. Claude Code:

```bash
cd yamod
claude
```

### The users

| User | Password | Group | May |
|---|---|---|---|
| `editor` | `Editor-pass-123` | `Content Editors` | read, create, change, delete |
| `reader` | `Reader-pass-123` | none | read, create, change |

---

## 2. Part 1, Part 2, Extension

Everybody starts at Part 1, for about 30 minutes.

| | Page | What it is |
|---|---|---|
| Part 1 | [`part-1.md`](part-1.md) | Review the Persons pages an agent built. Step-by-step instructions. |
| Part 2 | [`part-2.md`](part-2.md) | A ticket through plan, implement and review with an agent, then your partner reviews it. Requirements only. |
| Extension | [`extension.md`](extension.md) | Two options for your own project. |

---

## 3. The checkpoint

After Part 1 we go through the six defects together. Then everyone continues from the checkpoint,
so Part 2 starts from the same code for everybody. Your Part 1 review stays on `lab6-part1`.

```bash
git add -A && git commit -m "lab 6 part 1"
git checkout -b lab6-part2 origin/lab6/checkpoint
```

Then, in the backend terminal, stop `fastapi dev` with Ctrl+C and load the data again:

```bash
python seed.py
fastapi dev
```

`ng serve` keeps running.

---

## 4. Submitting

Two ZIP files: your Part 1 review and your Part 2 branch. Use your last name instead of
`mustermann`. On `lab6-part2`, at the end of the lab:

```bash
git add -A
git commit -m "lab 6"
git archive --format=zip -o lab6-mustermann-part1.zip lab6-part1
git archive --format=zip -o lab6-mustermann.zip HEAD
```

`git archive` packs what is committed, and only the files git tracks. Upload both ZIP files to
Moodle by the end of the lab day.

---

## 5. What is new in the repo

| Path | What it is |
|---|---|
| `yamod/AGENTS.md` | The project rules. Agents read it at the start of every session. |
| `yamod/CLAUDE.md` | One line, `@AGENTS.md`, which loads `AGENTS.md` into Claude Code. |
| `yamod/.claude/skills/` | Three skills: `plan-ticket`, `implement-ticket`, `review-ticket`. |
| `yamod/workflow/TICKET.md` | The ticket template. |
| `yamod/backend/tests/` | Backend tests. Run them with `pytest` in `yamod/backend`. |
| `yamod/frontend/src/app/persons/` | The Persons pages. Part 1 reviews them. |

---

## 6. If something does not work

1. Lab 5's list: [If something does not work](../lab5/README.md#6-if-something-does-not-work).
2. `pytest: command not found`: `pip install -r requirements.txt` was not run, or not in the
   activated `.venv`.
3. The agent does not list the skills: it was started outside the `yamod` folder. Quit it and start
   it again in `yamod`.
