---
name: implement-ticket
description: Implements workflow/PLAN.md, tests first, then runs pytest, ng build and ng test. Use in a new session after plan-ticket.
---

# Implement a ticket

1. Read `workflow/TICKET.md`, `workflow/PLAN.md` and `AGENTS.md`. If `PLAN.md` is missing, or a
   question in it has no answer, stop and tell the user.
2. Write the tests listed under *Tests* first. Run them. They must fail, and fail because the
   feature is missing, not because the test is broken. Show the user which tests fail and why.
3. Implement the changes in the order of the plan. Follow the existing code and `AGENTS.md`. Change
   nothing the plan does not list. If the plan turns out to be wrong, stop, say what and why, and
   change `PLAN.md` only after the user agrees.
4. Never change, weaken, skip or delete a test to make it pass. If a test looks wrong, stop and ask.
5. Run the three checks: `pytest` in `backend/`, `ng build` and `ng test --no-watch` in
   `frontend/`. All three must pass. If one fails, fix the code and run all three again.
6. Report to the user: the files changed, the tests added, the last lines each check printed, and
   anything from the plan that is not done. Do not commit. Suggest running `review-ticket` next.
