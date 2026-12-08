# Session 02B — Install, Configure and Use Git Locally

## 1. Lesson overview

You will install Git, configure the identity recorded in your commits, create a local repository, inspect file changes, stage selected changes, commit them and examine history. Work in a practice folder, not in a valuable project.

## 2. Learning objectives

You should be able to install and verify Git, configure a name and email, initialize or clone a repository, inspect status and differences, stage and commit changes, use a useful commit message and inspect history.

## 3. Prerequisites

You need a computer and permission to install software. On Windows, use PowerShell or Git Bash. On macOS, use Terminal. On Linux, use your distribution's package manager or the official installation instructions.

## 4. Install Git

Download Git from https://git-scm.com/downloads and follow the instructions for your operating system. Use the official installer or trusted package manager; avoid unofficial download sites.

Verify installation by opening a new terminal and running:

```bash
git --version
```

Expected result: a line similar to `git version 2.x.y`. The exact version depends on the release installed. If the command is not found, reopen the terminal, check the installation and confirm Git is on your system PATH. Do not copy an example version as if it were your installed version.

## 5. Configure your commit identity

Git records author and committer identity in commits. Configure a name and an email address you are comfortable associating with your work.

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

Replace the example values with your own intended identity. The `--global` option applies to your user account on this computer. You can omit it to configure a repository-specific value from inside that repository.

Verify:

```bash
git config --global --get user.name
git config --global --get user.email
git config --list --show-origin
```

The final command shows configuration values and where they came from. Review the output before sharing screenshots; it may reveal local paths or identity details. Git identity fields are commit metadata, not proof of account authentication.

### 5.1 Set the default initial branch name

Many teams use `main` as the default branch name:

```bash
git config --global init.defaultBranch main
```

This affects newly initialized repositories; it does not rename branches in existing repositories.

### 5.2 Line endings on Windows

Windows and Unix-like systems can represent line endings differently. Git has settings to manage conversion. A common Windows configuration is:

```bash
git config --global core.autocrlf true
```

Do not change line-ending settings blindly in an established project. Follow the repository's documented policy and use a consistent configuration across the team.

## 6. Create a practice repository

Create a folder for practice, move into it and initialize Git:

```bash
mkdir git-practice
cd git-practice
git init
```

Expected result: Git reports that an empty repository was initialized. A hidden `.git` directory stores repository metadata. Do not manually edit or delete its internal files.

Check:

```bash
git status
```

You should see that the current branch has no commits yet and there are no tracked changes.

## 7. Create and inspect a file

Create a file named `README.md` in the folder with this content:

```markdown
# Git Practice

This repository is used to learn version control.
```

Now run:

```bash
git status
git diff
```

The new file appears as untracked. `git diff` normally compares tracked working-tree changes; it does not show the full contents of an untracked file by default. This distinction is important.

## 8. Stage changes

Stage the file:

```bash
git add README.md
git status
```

The file should now appear under changes to be committed. Staging selects what will be included in the next commit.

To inspect staged changes:

```bash
git diff --staged
```

### 8.1 Why stage selected files?

Suppose you changed a README and a source file, but only the README is ready. Stage the README alone. This keeps a commit focused and avoids recording unfinished work accidentally.

`git add .` stages changes under the current directory. It is convenient, but inspect `git status` first so you do not stage generated files, private data or unrelated changes.

## 9. Create your first commit

```bash
git commit -m "docs: add Git practice README"
```

Expected result: Git creates a commit and reports the number of files and lines changed. Exact identifiers and counts vary.

A good commit message:
- describes the change;
- uses concise, specific wording;
- starts with an action or clear summary;
- does not claim more than the commit contains.

Weak: `update`, `changes`, `final work`.  
Better: `docs: explain local setup in README`.

The `docs:` prefix is a common convention, not a Git requirement. Teams may adopt Conventional Commits or another documented style.

## 10. Modify, compare and commit again

Add a second line to README, for example:

`The first commit records the initial project description.`

Then inspect:

```bash
git status
git diff
```

Stage and commit:

```bash
git add README.md
git diff --staged
git commit -m "docs: describe the first practice commit"
```

The first `git diff` shows unstaged tracked changes. `git diff --staged` shows selected changes that will enter the next commit.

## 11. Inspect history

```bash
git log
git log --oneline
git show
```

- `git log` displays commit history.
- `git log --oneline` gives a compact summary.
- `git show` displays details of a selected commit; without an identifier it shows the current commit.

A commit hash identifies a particular commit. Do not assume it will be the same on another repository or after history changes.

## 12. Understand the three main local states

| State | Meaning | Common command |
|---|---|---|
| Untracked | Git is not yet tracking this new file | `git status` |
| Modified, unstaged | A tracked file changed in the working tree | `git diff` |
| Staged | Selected changes are prepared for a commit | `git diff --staged` |
| Committed | Changes are recorded in local repository history | `git log` |

A file can contain both staged and unstaged changes if you stage it and then edit it again. Always inspect status and staged differences before committing.

## 13. Ignore files safely

A `.gitignore` file tells Git which untracked files or patterns to ignore. For example:

```gitignore
# Dependencies
node_modules/

# Build output
dist/
build/

# Local environment configuration
.env
.env.*

# Editor and operating-system noise
.DS_Store
Thumbs.db
.vscode/
```

This is an example only. Some projects intentionally track template files such as `.env.example`; do not ignore useful, non-secret templates. Do not ignore files merely to hide a problem.

**Critical:** `.gitignore` does not remove a file that is already tracked, and it does not erase a secret from previous commits. If a credential was committed, revoke or rotate it immediately and follow the repository's incident procedure.

## 14. Useful inspection commands

```bash
git status
git diff
git diff --staged
git log --oneline
git show <commit-id>
git branch --show-current
git remote -v
git config --list
```

Replace placeholders such as `<commit-id>` with real values. These commands inspect state; they do not all perform the same kind of operation.

## 15. Common errors and troubleshooting

- **`git: command not found` / not recognized:** Git may not be installed or may not be on PATH. Verify installation and open a fresh terminal.
- **`Author identity unknown`:** configure `user.name` and `user.email`.
- **Nothing to commit:** inspect `git status`; perhaps no tracked file changed or the changes were already committed.
- **File does not appear in status:** check whether it is ignored with `git check-ignore -v path/to/file`.
- **Unexpected files staged:** inspect `git diff --staged`; unstage a file safely with `git restore --staged <file>`. This keeps the working-tree content.
- **Wrong commit message:** if the commit is the latest local commit and has not been shared, `git commit --amend` can replace its message or contents. Do not amend shared history without team agreement.

Avoid destructive commands such as `git reset --hard`, `git clean -fd` and force-push while learning. They can discard work. Understand the effect and make a backup before any recovery operation.

## 16. Guided exercise

1. Create a folder called `student-profile-practice`.
2. Initialize Git.
3. Create `README.md` with a project title and a short description.
4. Check status and stage only README.
5. Inspect the staged diff.
6. Commit with a descriptive message.
7. Add a section named `Learning goals`.
8. Inspect the unstaged diff, stage the change and create a second commit.
9. Display the compact history.
10. Create a `.gitignore` file and explain each pattern you add.

Evidence: terminal output showing Git version, configured identity (redact personal details if publishing), status, staged diff and commit history. Never include tokens or passwords.

## 17. Knowledge check

1. What does `git init` create?
2. Why do you inspect `git status` before committing?
3. What is the difference between `git diff` and `git diff --staged`?
4. Does `git commit` upload changes to GitHub?
5. Why should a commit contain a coherent change?
6. What does `.gitignore` do, and what does it not do?
7. Why is `git reset --hard` risky?

## 18. Summary

You installed and configured Git, created a local repository, staged selected changes, committed them and inspected history. These local concepts are the foundation for connecting to GitHub in the next session.

## 19. Official documentation

- Git downloads: https://git-scm.com/downloads
- Git reference: https://git-scm.com/docs
- Pro Git book — Getting Started: https://git-scm.com/book/en/v2/Getting-Started-About-Version-Control
- Git configuration: https://git-scm.com/docs/git-config
- Git ignore: https://git-scm.com/docs/gitignore

---

## Continue to the next session

You have completed **02B — Install, Configure and Use Git Locally**. Continue your learning in [02C — GitHub Repositories and Remote Synchronization](session-02c-github-repositories-and-remotes.md). Review the key concepts and complete the practical exercise in this session before moving on.
