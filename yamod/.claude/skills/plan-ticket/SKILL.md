---
name: plan-ticket
description: Reads workflow/TICKET.md and the code it touches, asks the open questions, and writes workflow/PLAN.md. Use when a ticket is written and before any code changes.
---

# Plan a ticket

You plan; you do not change code. The user is in this conversation and answers your questions.

1. Read `workflow/TICKET.md`. If a section is still a comment or empty, tell the user which one and
   stop.
2. Read `AGENTS.md`.
3. Read the code the ticket touches, backend and frontend: the routes, models, services, components
   and tests it changes or sits next to. Read how the existing code does the same kind of thing.
   For a new backend route, read every existing route that reads or changes the same tables, and
   write down each check or filter they all apply. Those apply to the new route too, whether or not
   the ticket mentions them.
4. List what the ticket leaves open that changes the code or the tests: who may do it, what each
   user sees, edge cases, empty and error states, what happens to related data. Ask the user, a few
   questions at a time, and wait for the answers. Do not answer them yourself. If the user leaves
   one to you, say what you would choose and why, and record it as a decision.
5. Write `workflow/PLAN.md`:

   ## Ticket
   One line.

   ## Decisions
   Each question from step 4 with its answer, and who decided it.

   ## Rules from the code
   Each check or filter from step 3, with the file and line it comes from.

   ## Changes
   Per file: what changes and why.

   ## Tests
   Per acceptance criterion and per rule above: the test that checks it, its file, and whether it is
   a backend test (`pytest`) or a frontend spec.

   ## Order
   The steps, tests first.

   ## Out of scope
   What this ticket does not change.

6. Tell the user to read `PLAN.md`, correct it if needed, and run `implement-ticket` in a new
   session.
