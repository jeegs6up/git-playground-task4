# Unit 4 Git playground — Lesson 4

A tiny command-line notes tool, used as the practice repo for Unit 4, Lesson 4 (reviewing code). This repo has a branch called `review-me` with a small change on it — and a bug planted in that change on purpose. Your job is to have Claude review it and see whether it catches the bug.

### The app
- `node notes.js add <text>` — add a note
- `node notes.js list` — list all notes
- `node notes.js search <term>` — list notes containing a term
- `node notes.js edit <id> <new text>` — replace the text of a note
- `node notes.js delete <id>` — delete a note

Layout: `notes.js` is the entry point, `lib/store.js` loads, saves, and searches notes, `lib/config.js` holds settings, and `tests/` holds the test suite (`npm test`).

### Set up
1. Make sure you have your own copy of this repo (created from the lesson on the platform). On the GitHub fork page, **uncheck "Copy the `main` branch only"** before you click Create fork, otherwise `review-me` will not come across.
2. Clone it locally, and run `gh auth login` so Claude can open pull requests through the `gh` CLI.
3. Open Claude Code in the folder.
4. Run `git branch -a` and check that `review-me` is in the list. If your fork was created without it, copy it from this repo:
   ```
   git remote add upstream https://github.com/mate-academy/git-playground-task4.git
   git fetch upstream review-me
   git checkout -b review-me upstream/review-me
   git push -u origin review-me
   git checkout main
   ```

### Lesson 4 task — review a pull request
Goal: open the `review-me` pull request, have Claude review it, and judge whether it caught the planted bug.

1. **Check the branch is there.** Run `git branch -a` — you should see `review-me`. If it is not there, see Set up step 4.
2. **Open the PR.** Ask Claude: *"Open a pull request for the `review-me` branch."*
3. **Have Claude review it.** Ask: *"Review this PR — look for bugs, edge cases, and anything risky."*
4. **Judge the review.** One bug was planted on purpose. Did Claude catch it? Note what it flagged and whether it found the real problem.
5. **Write your note.** Write one line in the PR description saying whether Claude caught the bug. Do not put it in a comment: the AI mentor reads only the description.
6. **Resolve.** Resolve the conflict with main and push.
7. **Open** the pull request against the main repository, not your fork.
