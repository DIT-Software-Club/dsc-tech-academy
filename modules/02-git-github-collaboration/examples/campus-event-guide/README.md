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

## View the page
Open **index.html**** in a browser. No build tools or server are required. Edit **events.md** to practise documentation; the static HTML page is a separate starter page and does not automatically read the Markdown file.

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

Open a pull request on GitHub from **docs/add-event-details** into **main**. Describe the change, its purpose and how it was checked. Ask a teammate to review it. Address feedback with another commit, then merge according to the team's agreed policy.

### 4. Practise a controlled merge conflict
Only do this in your disposable training repository with a teammate:

1. Both contributors start from the same latest **main**.
2. Contributor A creates a branch and changes the first event title in **events.md**.
3. Contributor B creates a different branch from that same earlier **main** and changes that same title differently.
4. Commit and push both branches.
5. Merge one branch first. Then update the other branch with the latest **main** and observe the conflict.
6. Open the conflicted file. Identify the conflict markers, discuss the intended final wording and remove the markers while preserving the agreed content.
7. Run **git status**, stage the resolved file and complete the merge.
8. Verify the final file and history.

Do not resolve a conflict by blindly choosing one side. Understand both changes first.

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

## Important
This is a starter repository for practising Git and GitHub. The sample event information is fictional. It is not a production event platform. The example is not an assignment answer: complete the Module 02 lab and assignment independently.
