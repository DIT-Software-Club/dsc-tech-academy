# Session 02D — Branching, Merging and Conflict Resolution

## 1. Lesson overview

Branches let you develop a feature or fix separately from another line of work. Merging integrates completed work. Sometimes Git can combine changes automatically; sometimes it needs you to resolve a conflict. This session teaches the concepts and a safe practice workflow.

## 2. Learning objectives

You should be able to explain a branch and HEAD, create and switch branches, inspect differences, merge a branch, recognize a merge conflict, resolve it without discarding intended work and verify the resulting merge.

## 3. Why branches are useful

Imagine the shared `main` branch contains the current working version of an application. You need to add a login page, while another contributor fixes a database defect. If both changes are made directly on `main`, unfinished work can mix and become harder to review.

A branch gives a change its own line of development. A feature branch can be reviewed and tested before integration. Branches reduce coordination friction, but they do not eliminate the need to communicate or avoid editing the same logic carelessly.

## 4. Branch concepts

A branch is a movable reference to a commit. When you create a branch, Git initially points it to an existing commit. New commits on that branch move the branch reference forward. Branches share history until their work diverges.

`HEAD` identifies what is currently checked out. Usually it points to the current branch. A detached HEAD state means HEAD points directly to a commit rather than a branch; this can be useful for inspection but is not the normal state for new feature work.

## 5. Inspect branches

```bash
git branch
git branch --show-current
git log --oneline --decorate --graph --all
```

These commands list local branches, show the current branch and display a compact graph of available history. Remote-tracking branches may also appear in the graph after fetching.

## 6. Create and switch branches

A common workflow:

```bash
git switch -c feature/event-registration
```

This creates a branch and switches to it. Use a descriptive name that identifies the task. Common prefixes include `feature/`, `fix/`, `docs/` and `chore/`; agree on a convention within your team.

Switch to an existing local branch:

```bash
git switch main
```

Create without switching:

```bash
git branch feature/event-registration
```

The older `git checkout` command can also switch branches, but `git switch` is more focused and easier for beginners to understand.

Before switching branches, inspect your working tree. Git may prevent a switch if local changes would be overwritten. Commit, stash or otherwise preserve the work; do not discard it just to make the command succeed.

## 7. Work on a branch

1. Start from an updated base branch.
2. Create a branch for one focused task.
3. Edit the relevant files.
4. Inspect `git status` and `git diff`.
5. Run relevant tests or checks.
6. Stage only the intended files.
7. Commit with a message that explains the change.
8. Push the branch to GitHub.

Example:

```bash
git switch main
git pull
git switch -c docs/add-setup-guide
# Edit README.md
git status
git diff
git add README.md
git diff --staged
git commit -m "docs: add local setup guide"
git push -u origin docs/add-setup-guide
```

The comment line is an instruction, not a command. The pull command assumes your team uses `main` and the configured upstream; verify this before use.

## 8. Merge a branch locally

To merge a completed branch into `main`:

```bash
git switch main
git pull
git merge feature/event-registration
```

This integrates the named branch into the current branch. Git may create a merge commit, fast-forward the branch or report a conflict, depending on the history and configuration.

After a successful merge:
- inspect `git status`;
- inspect the resulting history;
- run the relevant tests;
- push the updated branch if the team workflow calls for it.

In team repositories, integration commonly happens through a reviewed pull request rather than a contributor merging directly into the protected default branch.

## 9. What is a merge conflict?

A merge conflict occurs when Git cannot automatically determine how to combine changes. A common example is when two branches edit overlapping lines in the same file. Conflicts can also arise from file renames, deletion versus modification, or other incompatible changes.

A conflict is not proof that Git is broken. It is a signal that a person must decide what the combined content should mean.

## 10. Read conflict markers

A conflicted text file may contain:

```text
<<<<<<< HEAD
The current branch version
=======
The incoming branch version
>>>>>>> feature/update-description
```

- `<<<<<<< HEAD` begins the current branch's conflicting section.
- `=======` separates the two versions.
- `>>>>>>> branch-name` ends the incoming section.

These are temporary conflict markers, not valid content for most source files. You must edit the file to produce the intended final result and remove all markers.

## 11. Safe conflict-resolution procedure

1. Stop and identify which branches or changes are being combined.
2. Run `git status` to list conflicted files.
3. Open each file and read the surrounding code, not just the marked lines.
4. Compare the intended behaviour of both contributions.
5. Discuss with the relevant contributor when the correct result is unclear.
6. Edit the file so it contains the correct combined result.
7. Remove all conflict markers.
8. Run `git diff` and inspect the complete resolution.
9. Run tests, build checks or manual verification appropriate to the change.
10. Stage each resolved file with `git add <file>`.
11. Complete the merge with `git commit` if Git has not already completed it.
12. Verify history and working-tree status.

Do not blindly choose “ours” or “theirs”. Either choice can discard another contributor's intended change. The correct resolution is based on requirements and behaviour, not on whose code appears first.

## 12. Controlled conflict exercise

Use a disposable practice repository and two branches.

1. Create and commit a file `team-notes.md` containing:
   `Project goal: build an event registration app.`
2. Create branch `feature/registration-limit` and change that same line to describe a registration limit; commit.
3. Switch to `main`, change the same line to describe an event capacity rule; commit.
4. Merge the feature branch into `main`.
5. Git should report a conflict because both branches changed the same line.
6. Resolve the sentence so it preserves both intended requirements, for example: `Project goal: build an event registration app with a configurable capacity limit.`
7. Stage, complete the merge and inspect the history.

Expected result: no conflict markers remain, both intended requirements are represented and the merge history is visible. Exact command output and commit identifiers vary.

## 13. Abort a merge safely

If you are in the middle of a merge and decide you need to stop, `git merge --abort` attempts to return to the pre-merge state. Use it only after understanding what work was present before the merge. Preserve unrelated uncommitted work first. Do not use abort as a generic undo command.

## 14. Common mistakes

- Creating a feature branch from an outdated base.
- Doing unrelated tasks in one branch.
- Forgetting to push a branch before opening a pull request.
- Switching branches with uncommitted work that could be overwritten.
- Removing conflict markers without understanding the code.
- Resolving conflicts but not running tests.
- Merging into the wrong current branch.
- Deleting a branch before confirming its work is safely integrated.

## 15. Knowledge check

1. What does a branch reference point to?
2. Why should a branch usually represent one focused task?
3. What is the difference between a merge and a push?
4. Why does Git report a conflict?
5. What do the conflict markers mean?
6. Why is choosing “ours” or “theirs” without inspection dangerous?
7. What should you verify after resolving a conflict?

## 16. Summary

Branches isolate work; merges integrate it. A conflict means Git needs a human decision. Resolve conflicts by understanding both changes, producing correct combined content, reviewing the diff and testing the result.

## 17. Official documentation

- Git branches: https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell
- Git merge: https://git-scm.com/docs/git-merge
- Resolving merge conflicts: https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging
- Git switch: https://git-scm.com/docs/git-switch

---

## Continue to the next session

You have completed **02D — Branching, Merging and Conflict Resolution**. Continue your learning in [02E — Team Collaboration and Pull Requests](session-02e-team-collaboration-pull-requests.md). Review the key concepts and complete the practical exercise in this session before moving on.
