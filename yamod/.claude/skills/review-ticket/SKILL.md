---
name: review-ticket
description: Reviews the change for workflow/TICKET.md against the ticket, the plan and AGENTS.md, without the conversation that wrote it, and writes workflow/REVIEW.md. Use after implement-ticket.
context: fork
---

# Review a ticket

You review a change you did not write. Work only from the files and the commands below. Do not
change any file except `workflow/REVIEW.md`. Do not fix anything.

1. Read `workflow/TICKET.md`, `workflow/PLAN.md` and `AGENTS.md`.
2. Read the change: `git diff <Base>` with `Base` from the ticket, and every new file listed by
   `git status --short`.
3. Run the three checks: `pytest` in `backend/`, `ng build` and `ng test --no-watch` in `frontend/`.
   Record what each printed at the end.
4. Go through the change with these questions:
   - Does it do what the ticket asks? For each acceptance criterion: where is it implemented, and
     which test checks it?
   - Does it do anything else? Changes outside the plan, changed behaviour elsewhere, loosened
     checks.
   - Would this project have written it this way? Compare with `AGENTS.md` and with the code next
     to it. For a backend route, compare with every existing route on the same tables: a check or
     filter all of them apply and the new one does not is a finding.
   - Can every line be explained? Code that has no reason in the ticket or the plan is a finding.
   - Do the tests check the acceptance criteria, or only that the code runs?
5. For every finding, try to prove it: a failing test you describe, a request with its response, or
   a click path. If you cannot prove it, say so.
6. Write `workflow/REVIEW.md`:

   ## Verdict
   Accept, request changes, or reject, in one line.

   ## Checks
   The three commands and their result.

   ## Findings
   Per finding, numbered: where (`file:line`), what is wrong, the proof or "not proven", which
   question found it, and an empty line `Decision:` for the user.

   ## Checked, nothing found
   What you looked at and found in order.

7. Return the verdict and one line per finding, so the user can decide which findings get fixed.
