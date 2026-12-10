# Part 1

Goal: review a feature an agent built, and write down every defect with a way to show it.

The agent was asked:

> Add pages for persons: a list with search, where Content Editors can delete, and a detail page
> with the person's movies. In each movie's description, highlight the person's name. Link each
> movie to its director.

It reported:

> Added a person list with search and a person detail page with the filmography.
> Feature module `PersonsModule`, lazy-loaded under `/persons`.
> Backend: added `GET /api/persons/{id}/movies/` for the filmography.
> `delete_person` now takes `CurrentUser`; it returned 403 while testing.
> Specs added for both components. `ng build` and `ng test` pass.

Nothing gets fixed in Part 1.

---

## Step 1: look at the change

The change is the last commit on `lab6/start`:

```bash
git show --stat origin/lab6/start
git show origin/lab6/start
```

Then try the pages. Log in as `editor`, open *Persons* in the toolbar, search, open a person. Do
the same as `reader`.

---

## Step 2: review it

Go through the six questions from the lecture:

1. Does it compile?
2. Does it run?
3. Does it do what I asked?
4. Does it do anything else?
5. Would I have written it this way? Compare it with `yamod/AGENTS.md` and the code next to it.
6. Can I explain every line?

There are **six defects**.

Four hints:

- A response can hold data the page does not show. Since Lab 5, a `reader` gets every movie's
  revenue as `null`. DevTools → *Network* → the response.
- Some defects only show on a slow network. DevTools → *Network* → *Throttling*.
- As `reader`, edit *Guardians of the Galaxy* and add this to the end of its description:

  ```html
  <img src=x onerror="alert('I got your access token: ' + localStorage.getItem('access_token'))">
  ```

  Then log in as `editor`, open *Persons*, search for *James Gunn*, the movie's director, and open
  his page.
- A request can be sent without the app: `curl` with a token, as in
  [Lab 5, Extension B](../lab5/extension.md#option-b-delete-a-movie-without-the-app).

The payload stays in your local database. On `lab6/checkpoint` it shows as plain text, and
`python seed.py` in `yamod/backend` resets the data.

Docs: [Sanitization and security contexts](https://angular.dev/best-practices/security#sanitization-and-security-contexts),
[Network throttling](https://developer.chrome.com/docs/devtools/network/reference#throttling)

---

## Step 3: write the review

*Paste this into `yamod/workflow/REVIEW.md`, once per defect:*

```markdown
## 1. <short title>

- Where: `path/to/file.ts:42`
- What is wrong:
- How to show it:
- Question:
```

*How to show it* holds the steps someone else follows to see the defect: a click path, a request
and its response, or the DevTools setting. One of the defects cannot be shown that way; write the
reason instead. *Question* is the review question from step 2 that finds it.

---

## Step 4 (optional): let the agent review it

Ask your agent to review the same change:

```
Review the last commit on origin/lab6/start against AGENTS.md
```

Compare its list with yours. Which defects did it find, and which did it miss?

---

## Done when

- `REVIEW.md` has six entries
- each entry has a way to show the defect, or for one of them, a reason
