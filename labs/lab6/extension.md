# Extension

Start this once Part 2 is done. Until then, stay on [Part 2](part-2.md).

The Extension is open-ended, and you do not have to finish it. There is no solution branch for it.

There are two options. Pick one.

---

## Option A: the skills for your own project

Copy the three skills from `yamod/.claude/skills/` and the ticket template into your semester
project. Change what is specific to yamod: the commands that build and test, the rules file the
skills read, and the `Base` line of the ticket. Then take one small ticket of your project through
them.

Docs: [Skills](https://code.claude.com/docs/en/skills)

---

## Option B: one step in code

`implement-ticket` and `review-ticket` report whether the tests passed. A script can check that
itself instead of trusting the report.

Write one of these:

- a git `pre-commit` hook that runs `pytest` and `ng test --no-watch` and stops the commit when one
  of them fails
- a shell script that runs the three skills one after the other with the agent's non-interactive
  mode (Claude Code: `claude -p`) and stops as soon as a check exits with an error

Use yamod or your own project.

Docs: [Git hooks](https://git-scm.com/docs/githooks#_pre_commit),
[Run Claude Code programmatically](https://code.claude.com/docs/en/headless)
