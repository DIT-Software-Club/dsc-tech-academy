# Practical Example — Campus Event Guide

This small project is a practice repository for Module 02. Its purpose is to give learners real files to manage while practising Git and GitHub. The website is intentionally simple; the main learning outcome is the collaboration workflow, not advanced web development.

## Connection to the module
| Session | How this example relates |
|---|---|
| 02A | Understand why a shared project needs version control |
| 02B | Initialize Git, inspect status, stage and commit files |
| 02C | Create a GitHub repository, clone it and synchronize remotes |
| 02D | Create branches, merge changes and resolve a controlled conflict |
| 02E | Open pull requests and review a teammate's changes |
| 02F | Use Markdown documentation and Issues to coordinate work |
| 02G | Practise safe repository and credential habits |
| 02I–02K | Review personal, repository and organization settings safely |
| 02L | Identify suitable GitHub platform tools and integrations |
| 02H | Complete the integrated workflow and provide evidence |

## Project files
- **index.html** — a small page that can be opened directly in a browser.
- **events.md** — event information in Markdown.
- **about.md** — project purpose and scope.
- **CONTRIBUTING.md** — contribution expectations.
- **.gitignore** — examples of files that should not be committed.
- **.github/PULL_REQUEST_TEMPLATE.md** — a reusable structure for PR descriptions.
- **.github/workflows/markdown-quality.yml** — a basic automated Markdown check.

## View the page
Open **index.html** in a browser. No build tools or server are required. Edit **events.md** to practise documentation; the static HTML page is a separate starter page and does not automatically read the Markdown file.

## Practise the Git workflow

Use a copy of this folder as your practice repository. If working in a team, one person can create a new empty GitHub repository and invite contributors with the minimum access they need.

### 1. Initialize and inspect
~~~bash
git init
git status
git add .
git status
git commit -m "chore: add campus event guide starter"
git log --oneline
~~~

### 2. Connect a GitHub remote
Create an empty repository on GitHub. Do not initialize it with a README if you are pushing this existing local history.

~~~bash
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/campus-event-guide.git
git remote -v
git push -u origin main
~~~

Replace the URL with the repository you created. Never paste a password, personal access token or private key into a command, source file or chat.

### 3. Make a focused contribution
~~~bash
git switch -c docs/add-event-details
~~~

Edit **events.md**, then run:

~~~bash
git diff
git status
git add events.md
git commit -m "docs: add campus event details"
git push -u origin docs/add-event-details
~~~

Open a pull request on GitHub from **docs/add-event-details** into **main**. Use the repository's pull request template to describe the purpose, changes and verification. Ask a teammate to review it. Address feedback with another commit, then merge according to the team's agreed policy.

### 4. Practise a controlled merge conflict
Only do this in your disposable training repository with a teammate. Each contributor should work in a separate clone of the same remote repository.

1. Both contributors start from the same latest `main`.
2. Contributor A creates branch `events/update-title-a`, changes the first event title in `events.md`, commits and pushes the branch.
3. Contributor B creates branch `events/update-title-b` from that same earlier `main`, changes the same title to different wording, commits and pushes the branch.
4. Merge Contributor A's branch into `main` first, using a pull request or the agreed training workflow.
5. Contributor B switches to their branch and fetches the updated remote history:

   ```bash
   git switch events/update-title-b
   git fetch origin
   git merge origin/main
   ```

6. Git should report a conflict in `events.md` because both branches changed the same line differently. Open the file and inspect the conflict markers.
7. Discuss the intended final wording, edit the file, and remove all conflict markers. Preserve the agreed content rather than blindly choosing one side.
8. Verify the file, then complete the merge:

   ```bash
   git status
   git add events.md
   git merge --continue
   git push
   ```

9. Update or reopen the pull request if needed, then verify the final file and history on GitHub.

If Git reports that there is no merge in progress, stop and inspect `git status`; do not run `git merge --continue` blindly. The exact conflict behaviour depends on both branches containing different edits to the same lines.

### 5. Explore GitHub settings safely
Use a disposable repository, not the DIT Software Club organization or a real production project, to inspect:
- repository visibility and access roles;
- branch protection or repository rules, where available;
- pull request review requirements;
- Issues and Projects;
- Actions permissions and workflow permissions;
- secret and variable locations;
- installed GitHub Apps and their granted permissions.

For account and organization settings, inspect the relevant controls and document what they do. Do not change organization-wide policies, invite users, grant admin access or create credentials unless the owner has explicitly authorized the action. Feature availability can depend on GitHub plan and repository visibility.


## 6. Practise a basic GitHub Actions workflow

This example includes `.github/workflows/markdown-quality.yml`. It runs when changes are pushed to the repository or a pull request targets the default branch.

1. Open the workflow file and identify its trigger, job, runner and steps.
2. Push a documentation change to a feature branch.
3. Open a pull request and select the **Actions** tab on GitHub.
4. Inspect the workflow run and read its logs.
5. In your disposable copy, remove one closing triple-backtick fence from a temporary Markdown file, push the change and observe the check fail. Restore the fence, commit the correction and verify that the check passes.
6. Remove the trailing space, commit the correction and verify that the check passes.

For GitHub to detect the workflow and pull request template, the contents of this Campus Event Guide folder must be the root of your disposable training repository. If the folder remains nested inside the full academy repository, GitHub will not treat its nested `.github` directory as the repository's workflow directory.\n\nThe workflow checks for trailing tab characters and balanced fenced code blocks. It deliberately allows Markdown's two-space hard line breaks. It is a teaching example, not a complete Markdown linter or security scanner. The example uses version tags for readability; production workflows should follow the repository's security policy, which may require pinning third-party actions to verified full commit SHAs. The workflow uses GitHub-hosted runners and requires Actions to be enabled for the training repository. Never add secrets to this workflow.

## Experiment ideas
- Add a clearly labelled fictional event to **events.md**.
- Ask a teammate to review your wording through a pull request.
- Create an Issue describing a missing event detail and reference it in your pull request.
- Add a section to **CONTRIBUTING.md** and explain why the rule helps contributors.
- Compare repository history before and after merging a pull request.

## Evidence checklist
Keep evidence of:
- local repository status and commit history;
- a feature branch and its focused commit;
- the remote repository and successful push;
- a pull request description and review;
- a resolved conflict;
- a short settings/security review;
- a reflection explaining what you learned.

## Verify your work

After completing the workflow, verify the actual repository state rather than relying only on command success:

1. Run `git status` and confirm there are no unintended uncommitted changes.
2. Run `git log --oneline --graph --decorate --all` and identify the starter commit, feature commits and merge history.
3. Run `git diff --check` to check for whitespace errors in the current diff.
4. Open the GitHub repository and confirm the expected files and branches are present.
5. Open the pull request and confirm its base branch, changed files, review discussion and merge status.
6. After the conflict exercise, inspect `events.md` and confirm the agreed final content is present with no conflict markers.
7. Reopen `index.html` in a browser and confirm the static sample page still displays its title and two fictional event cards.

Record what you actually verified. A clean local status does not by itself prove that the remote repository or pull request is correct.

## Important
This is a starter repository for practising Git and GitHub. The sample event information is fictional. It is not a production event platform. The example is not an assignment answer: complete the Module 02 lab and assignment independently.
