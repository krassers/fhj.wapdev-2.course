# Part 2

In Part 1 you reviewed what an agent built from a short request. In Part 2 you write the ticket,
take it through a workflow with your agent, and then review your partner's result.

You start from `lab6/checkpoint` on the branch `lab6-part2` (README, section 4).

---

## The two briefs

Agree with your partner who takes A and who takes B.

- **A.** A statistics page per genre: number of movies and average rating.
- **B.** Each user can put movies on a personal watchlist and see it on a *My watchlist* page.

---

## What you have to do

1. Write the ticket in `yamod/workflow/TICKET.md`. The brief leaves a lot open. What the ticket
   does not say, the agent asks you about or decides itself.

2. Take the ticket through the three skills. Commit after each step.

   | Step | Who | Result | Commit message |
   |---|---|---|---|
   | Write the ticket | you | `workflow/TICKET.md` | `ticket` |
   | `/plan-ticket` | agent; answer its questions | `workflow/PLAN.md` | `plan` |
   | `/implement-ticket`, in a new session | agent | the code and its tests | `implementation` |
   | `/review-ticket` | agent; then you fill in `Decision:` for each finding and have the agent fix the ones you marked | `workflow/REVIEW.md` | `review` |

   Commit with `git add -A && git commit -m "<message>"`. Claude Code runs `review-ticket` in a
   context of its own, without the conversation that wrote the code. With another agent, start a
   new session for it.

3. At the announced time, swap seats with your partner, whatever state the branches are in. Review
   your partner's branch against their `TICKET.md` and their brief. Write each finding into
   `yamod/workflow/FINDINGS.md` on their laptop, your name in the first line, in the format of
   Part 1's `REVIEW.md`. Every finding needs proof: a request or `curl` and its response, a click
   path, or a failing test. Your partner commits the file.

---

## Where to look in the review

In this order:

1. What the ticket asks. Try each acceptance criterion and find the test that checks it. Read the
   brief too: something the ticket leaves out is a finding.

   Parts of a brief can be read in more than one way, and each reading leads to a different
   feature. Either reading can be correct. Check whether the ticket or `PLAN.md` chooses one, and
   ask your partner why. If neither file chooses, write it down as a finding. The proof is the
   sentence from the brief and the readings it allows.

2. Who may do what. Try it as `reader` and as `editor`. Compare what each one sees, and send what
   the page hides with `curl`.
3. The data. Compare the new code with the existing routes that read the same data. Check numbers
   against something you can count. Try empty, missing and duplicate input.
4. Errors. Unknown ids, a backend that answers with an error, a step that fails halfway.
5. The tests. Would they fail if the feature were wrong?
6. Code quality. Compare with `AGENTS.md` and the code next to it. Here a reason is enough as
   proof, as for one defect in Part 1.

---

## Hints

- `git diff origin/lab6/checkpoint` shows everything the branch changed.
- `pytest -k <name>` in `yamod/backend` runs only the tests whose name contains `<name>`.
- `python seed.py` brings the database back to the start of the lab.

### Docs

- [Skills](https://code.claude.com/docs/en/skills), and the
  [skill format](https://agentskills.io/specification#frontmatter) other agents read too
- [Testing with `TestClient`](https://fastapi.tiangolo.com/tutorial/testing/#using-testclient)
- [pytest: create your first test](https://docs.pytest.org/en/stable/getting-started.html#create-your-first-test)
