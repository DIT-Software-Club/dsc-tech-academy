# Instructor Guide — Module 02: Version Control and Collaborative Development with Git and GitHub

## Purpose and audience

This guide supports facilitators teaching learners with mixed experience, including complete beginners. It is a teaching reference, not a learner lesson or a fixed timetable. Use as many meetings as needed for learners to demonstrate the required outcomes.

Module 02 builds practical collaboration skills. Learners should understand the reason behind each Git command and GitHub setting, not merely reproduce a sequence of clicks. The intended progression is:

**Understand change management → practise local Git → synchronize with GitHub → collaborate through branches and pull requests → organize work → protect repositories → understand account and administrative settings → explore platform services → complete an integrated team workflow.**

## 1. Teaching principles

- Begin with a problem learners recognize: multiple people editing the same project, losing files or overwriting one another's work.
- Demonstrate a concept, explain the underlying state change, then let learners repeat it in a disposable repository.
- Ask learners to predict command results before running commands.
- Use the terminal and GitHub web interface together. Explain what each is responsible for.
- Make learners inspect `git status`, diffs and history frequently; do not let them run commands blindly.
- Require meaningful commits rather than one large commit containing unrelated changes.
- Treat security, privacy, attribution and least privilege as part of normal collaboration.
- Do not reward speed over correctness, understanding and verification.
- GitHub's interface, available settings and plan entitlements can change. Teach the purpose and scope of a control, then consult the current official documentation if the interface differs.

## 2. Before teaching

### Environment checklist

Prepare and verify:

- A computer with a terminal. Use PowerShell on Windows, Terminal on macOS or a shell on Linux.
- Git installed and available on PATH.
- A text editor.
- A browser and internet access for GitHub activities.
- A GitHub account for each learner who will participate in remote collaboration.
- A disposable practice repository for each learner or team.
- A separate demonstration repository where the facilitator can safely show branches, pull requests and settings.
- A working copy of the [Campus Event Guide example](../modules/02-git-github-collaboration/examples/campus-event-guide/README.md).

Run the initial checks on the teaching machine:

```bash
git --version
git config --get init.defaultBranch
git config --get user.name
git config --get user.email
```

The last three commands may return no value if a setting has not been configured. Do not display a facilitator's private email or account information to the class. Explain how learners can inspect their own settings privately.

### Safety and account preparation

1. Ask learners to create and verify their own GitHub accounts before the practical collaboration session where possible.
2. Encourage 2FA and secure recovery methods. Learners should configure them privately; never ask them to show passwords, one-time codes, recovery codes, private keys or tokens.
3. Do not use real student records, personal documents, credentials or confidential institutional information in practice repositories.
4. Do not ask learners to change settings in the DIT Software Club organization or any production repository.
5. Use a training organization only when an authorized owner has approved the activity. Otherwise, inspect screenshots or a facilitator-controlled demonstration and mark inaccessible settings as not inspected.
6. Never ask a learner to share an account or authenticate on behalf of another learner.
7. Never use `git push --force` or destructive reset commands as a routine teaching shortcut. A controlled conflict exercise must use disposable files and repositories.

### Materials

- A board or shared document for the Git state model.
- A simple diagram of local repository ↔ remote repository.
- A short prepared change for a branch and pull request demonstration.
- A deliberately conflicting text file in a disposable repository.
- A checklist for reviewing pull requests and repository permissions.

## 3. Teaching sequence by session

### Session 02A — Version Control, Git and GitHub Fundamentals

**Teaching goal:** learners understand why version control exists and distinguish Git from GitHub.

Suggested sequence:
1. Ask how a team might manage multiple copies of the same document or project.
2. Demonstrate the risks of filenames such as `final`, `final-new` and `final-final`.
3. Explain local, centralized and distributed version control.
4. Define repository, working tree, staging area, commit, branch, HEAD, remote, clone, fetch, pull, push, merge and tag.
5. Draw the path from working-tree changes to staging, commit and remote synchronization.
6. Explain that Git records project history locally; GitHub hosts repositories and provides collaboration services.
7. Ask learners to describe which problem each concept solves.

**Demonstration:** create a small text file and show how a sequence of saved copies differs from a sequence of Git commits.

**Check for understanding:** ask whether committing uploads code to GitHub, whether a branch is a separate copy of the entire project in the ordinary sense, and why Git and GitHub are not synonyms.

**Common misconception:** Git is not a backup service by itself, and a commit is not automatically a remote upload.

### Session 02B — Install, Configure and Use Git Locally

**Teaching goal:** learners can create a local repository, inspect changes and create meaningful commits.

Suggested sequence:
1. Verify installation using `git --version`.
2. Explain the difference between `user.name` / `user.email` commit metadata and GitHub sign-in credentials.
3. Configure identity and the initial branch name.
4. Create a practice directory and initialize Git.
5. Create a README, inspect status, stage a selected file, inspect the staged diff and commit.
6. Modify the file and compare unstaged and staged changes.
7. Inspect history with `git log --oneline`.
8. Introduce `.gitignore` and explain that it does not remove a file already tracked by Git.
9. Explain line-ending configuration carefully, especially for Windows teams.

Useful command sequence:

```bash
git --version
git config --global user.name "Your Name"
git config --global user.email "your-verified-or-noreply-email"
git config --global init.defaultBranch main
mkdir git-practice
cd git-practice
git init
git status
git add README.md
git diff --staged
git commit -m "Add project introduction"
git log --oneline
```

Do not copy a placeholder email literally. Learners should choose an appropriate verified or GitHub-provided noreply address.

**Check for understanding:** ask learners to explain what changed after `git add`, what a commit records and why they should inspect the staged diff before committing.

**Common misconceptions:** `git add` does not upload files; `git commit` does not push to GitHub; `.gitignore` does not untrack a previously committed secret.

### Session 02C — GitHub Repositories and Remote Synchronization

**Teaching goal:** learners can create or clone a repository and explain local/remote synchronization.

Suggested sequence:
1. Show the repository page and explain owner, name, description, visibility and default branch.
2. Create an empty training repository. Avoid initializing a second README if connecting an existing local repository with its own first commit.
3. Demonstrate cloning an existing repository.
4. Connect an existing local repository using `git remote add origin`.
5. Inspect remote configuration using `git remote -v`.
6. Explain HTTPS and SSH authentication options. Do not expose tokens or private keys.
7. Demonstrate fetch, inspect, pull and push as separate operations.
8. Show a rejected push caused by remote changes and explain how to inspect and integrate them safely.

Core commands:

```bash
git clone <repository-url>
git remote -v
git remote add origin <repository-url>
git fetch origin
git pull
git push -u origin main
```

Use the actual branch name rather than assuming every repository uses `main`.

**Check for understanding:** ask what changes after fetch, why pull usually fetches and integrates, and what push sends to the remote.

**Common misconception:** fetch alone does not update the current working tree; remote URLs are not credentials; a successful local commit is not proof that the remote has received it.

### Session 02D — Branching, Merging and Conflict Resolution

**Teaching goal:** learners can isolate work, merge a branch and resolve a simple conflict without losing intended changes.

Suggested sequence:
1. Explain why a branch isolates a line of work.
2. Inspect current branch and status.
3. Create a short-lived feature branch.
4. Make a focused edit and commit it.
5. Return to the base branch and merge.
6. Create a controlled conflict by editing the same line differently on two branches.
7. Read conflict markers and compare both intended changes.
8. Edit the final content, remove all markers, stage and complete the merge.
9. Verify the result and inspect history.
10. Demonstrate `git merge --abort` only while a merge is in progress and explain when it is appropriate.

Core commands:

```bash
git status
git branch
git switch -c docs/update-guide
git add README.md
git commit -m "Update project guide"
git switch main
git merge docs/update-guide
git log --oneline --graph --all
```

Use a disposable repository for the conflict exercise. Do not manufacture a conflict in a learner's real project.

**Check for understanding:** ask why a conflict occurs, what the markers mean and why choosing one side without understanding it may discard another person's work.

### Session 02E — Team Collaboration and Pull Requests

**Teaching goal:** learners contribute through a reviewable workflow.

Suggested sequence:
1. Explain contributor, reviewer and maintainer responsibilities.
2. Start from an up-to-date base branch.
3. Create a focused feature branch.
4. Make a small change, commit and push the branch.
5. Open a pull request with purpose, changes, verification, evidence and limitations.
6. Demonstrate reviewing the diff, leaving a constructive comment and requesting a change.
7. Update the branch and respond to feedback.
8. Explain merge strategies and the effect of branch protection or rulesets.
9. Merge only after the team's required checks and reviews are satisfied.

**Check for understanding:** ask what a PR reviews, why a commit message is not a PR description and what a reviewer should inspect besides formatting.

**Common misconception:** approval is not proof that code has no defects. Review is a risk-reduction activity and should be supported by tests and clear evidence.

### Session 02F — Issues, Projects, Markdown and Documentation

**Teaching goal:** learners can communicate work and maintain useful project documentation.

Suggested sequence:
1. Compare an issue, pull request and discussion.
2. Write a reproducible bug report with steps, expected behaviour, actual behaviour and environment.
3. Show labels, milestones and assignment as coordination aids.
4. Create a simple Projects board or table using a small number of meaningful statuses.
5. Demonstrate Markdown headings, lists, links, images, code blocks, tables and task lists.
6. Review what belongs in README, CONTRIBUTING, CODE_OF_CONDUCT and SECURITY files.
7. Link an issue to a pull request and show how work can be closed or tracked.

**Check for understanding:** ask learners to turn a vague report such as “the page is broken” into a reproducible issue.

**Common misconception:** more labels and project columns do not automatically create better project management. Documentation should have one clear authoritative location.

### Session 02G — Repository Security and Professional Practices

**Teaching goal:** learners protect credentials, code, contributors and project integrity.

Suggested sequence:
1. Explain why public repositories expose commit history, not just the latest file state.
2. Inspect a safe `.gitignore` and a sample environment template containing placeholder values only.
3. Explain secrets, tokens, private keys and sensitive data.
4. Explain what to do when a real credential is exposed: revoke or rotate it immediately, investigate access and notify the responsible owner.
5. Explain least privilege, repository visibility, licensing and attribution.
6. Introduce dependency and supply-chain risks.
7. Inspect a simple GitHub Actions workflow and discuss token permissions and untrusted pull-request code.
8. Complete a repository security review checklist.

**Check for understanding:** ask why deleting a token from the latest commit is insufficient and why a private repository does not make weak credentials safe.

**Critical rule:** never create a real secret to demonstrate secret scanning. Use clearly fake strings in a disposable repository.

### Session 02I — GitHub Account, Profile and Personal Settings

**Teaching goal:** learners can manage a professional public profile and secure their own account.

Suggested sequence:
1. Explain personal account, repository, organization and enterprise settings as separate scopes.
2. Review username, display name, bio, avatar, profile README and public contact information.
3. Explain commit identity versus sign-in identity.
4. Explain password, 2FA, passkeys, security keys and recovery methods.
5. Distinguish SSH public/private keys, signing keys and personal access tokens.
6. Review sessions, authorized applications and notification preferences.
7. Discuss public contribution activity and privacy choices.

**Practical activity:** learners privately inspect their own account using a checklist. Ask them to report only whether a control is configured, not its secret value or recovery material.

**Safety:** do not ask learners to enable or test account recovery in front of the group. Do not collect screenshots containing personal details, codes, tokens, keys or billing information.

**Check for understanding:** ask what a private SSH key is for, why a PAT needs limited permissions and what to do about an unfamiliar session.

### Session 02J — GitHub Repository Settings, Governance and Protection

**Teaching goal:** learners understand repository-level controls and the effect of changing them.

Suggested sequence:
1. Explain who can administer a repository and how organization policies may constrain repository settings.
2. Review general settings, description, topics, default branch and enabled features.
3. Compare public, private and internal visibility; explain that visibility is not a software license.
4. Explain repository roles and least privilege.
5. Compare branch protection rules with repository rulesets and discuss plan/visibility eligibility.
6. Explain pull request settings, required reviews, status checks, force-push restrictions and deletion restrictions.
7. Introduce Actions permissions, workflow tokens, secrets, variables and environments.
8. Explain webhooks, integrations, security analysis, Pages, releases, archive, transfer and deletion.
9. Complete a settings review on a disposable repository or use a read-only demonstration.

**Check for understanding:** ask what could break after changing the default branch, what a ruleset protects and why making a repository public requires a history-wide review.

**Safety:** do not change settings on the club's live repository during a lesson. Treat visibility changes, transfer, archive and deletion as high-impact operations.

### Session 02K — GitHub Organizations, Teams and Administrative Settings

**Teaching goal:** learners distinguish personal ownership, organization governance and enterprise administration.

Suggested sequence:
1. Compare personal accounts, organizations and enterprise accounts.
2. Explain organization members, outside collaborators, owners, team maintainers and repository roles.
3. Demonstrate teams and team-based repository access.
4. Explain invitations, pending invitations and the account that must accept them.
5. Review organization policies, member privileges, repository defaults and security controls.
6. Explain 2FA requirements, SAML SSO, approved applications, audit logs and Actions policies at a conceptual level.
7. Discuss owner continuity, offboarding and access reviews.
8. Distinguish settings an organization owner can manage from enterprise-level settings that require enterprise administrator access.

**Practical activity:** inspect a training organization only with explicit owner authorization. Otherwise use a facilitator demonstration or ask learners to classify a provided settings list by scope.

**Check for understanding:** ask why an organization owner should be limited, why two trusted owners support continuity and why an organization member should not automatically receive repository admin rights.

**Safety:** never invite, remove or change the role of a real organization member as a classroom exercise without authorization. Do not assume the DIT Software Club organization is a sandbox.

### Session 02L — The GitHub Platform: Development Tools, Services and Integrations

**Teaching goal:** learners can select appropriate platform features and evaluate permissions, cost and risk.

Suggested sequence:
1. Map a repository to issues, pull requests, Projects, Discussions and documentation.
2. Compare Gists, Wiki and README-based documentation.
3. Explain Pages and its static-site boundary.
4. Explain tags, releases and package registries.
5. Introduce Actions, workflows, jobs, steps, runners, artifacts and environments.
6. Explain Codespaces and development environment cost/security considerations.
7. Compare GitHub Apps, OAuth Apps and webhooks.
8. Introduce REST API, GraphQL API and GitHub CLI.
9. Use a feature-selection exercise: choose only the services needed for a fictional project.

**Check for understanding:** ask why a secret Gist is not a private repository, why a successful Actions workflow does not prove an application is secure and why integrations should request minimal permissions.

### Session 02H — Integrated Collaborative Practical

**Teaching goal:** learners demonstrate the full workflow in a team and explain their decisions.

Run this after learners have studied the concepts and settings sessions.

Suggested sequence:
1. Form small teams and agree on a simple documentation or static-site project.
2. Assign a coordinator/maintainer, contributors and reviewers; rotate roles where practical.
3. Create or use an approved training repository.
4. Create issues with clear acceptance criteria.
5. Ask each contributor to create a feature branch and make a focused commit.
6. Push branches and open pull requests.
7. Require peer review and a meaningful response to feedback.
8. Resolve one controlled merge conflict in a disposable file.
9. Review personal, repository and organization settings without exposing private information or changing production settings.
10. Ask the team to choose relevant GitHub platform features and explain why unnecessary features were rejected.
11. Verify the final repository, history, PRs, issue links and documentation.
12. Conduct an individual reflection so each learner explains their own contribution.

**Completion evidence:** repository URL, commit history, branch names, PR links, review notes, conflict-resolution explanation, settings-scope review, security checklist and individual reflection. Evidence must be genuine; do not claim that a test, review or setting change happened if it did not.

## 4. Command-line demonstration reference

Use the following as a teaching reference. Explain each command before learners execute it.

| Purpose | Command |
|---|---|
| Check Git installation | `git --version` |
| Inspect current state | `git status` |
| Inspect unstaged changes | `git diff` |
| Stage selected files | `git add <file>` |
| Inspect staged changes | `git diff --staged` |
| Create a commit | `git commit -m "Describe the change"` |
| View history | `git log --oneline --graph --decorate` |
| List branches | `git branch` |
| Create and switch branch | `git switch -c <branch-name>` |
| Switch branch | `git switch <branch-name>` |
| List remotes | `git remote -v` |
| Download remote history | `git fetch <remote>` |
| Integrate remote changes | `git pull` |
| Publish commits | `git push` |
| Clone a repository | `git clone <repository-url>` |
| Unstage a file but keep edits | `git restore --staged <file>` |
| Discard unstaged edits to a file | `git restore <file>` |

The last command discards local unstaged changes to the named file. Explain this clearly and have learners use it only on a disposable practice file. Do not use destructive commands as shortcuts for routine troubleshooting.

## 5. Supporting learners with different experience levels

- **New to Git:** use diagrams, explain each state and command, and let the learner repeat the same small workflow several times.
- **Some Git experience:** ask the learner to diagnose a rejected push, explain a merge conflict and write a clear pull request.
- **Experienced learners:** ask them to review permission boundaries, compare merge strategies, evaluate workflow token permissions and explain trade-offs.
- Use mixed groups so learners explain reasoning. Do not let one experienced learner perform every command for the team.
- If a learner has no GitHub account or internet access, let them complete local Git practice and use a facilitator-controlled repository demonstration for remote concepts.

## 6. Common troubleshooting guidance

- **Git command not found:** verify installation and PATH; reopen the terminal after installation.
- **Wrong author identity:** inspect local and global Git configuration; explain which setting takes precedence. Do not confuse commit identity with GitHub authentication.
- **Authentication failure:** verify the remote URL and use a supported HTTPS credential manager or SSH setup. Never paste a token into a command that will be saved in shell history.
- **Permission denied:** verify the signed-in account, repository role, organization membership and team access.
- **Push rejected:** fetch and inspect remote history, then integrate changes according to the team's workflow. Do not force-push.
- **Unrelated histories:** stop and inspect both histories before choosing an integration approach.
- **Merge conflict:** inspect `git status`, read all conflict markers, edit the intended final content, stage the resolved files and verify the merge.
- **No changes to commit:** inspect status and confirm that the intended file was saved and is not ignored.
- **Invitation not visible:** verify the invited username/account, pending invitation state, expiration and organization restrictions. Never ask for the user's password.
- **Settings unavailable:** check the user's role, resource owner, plan, organization policy and current documentation. Lack of access is not a reason to bypass controls.
- **Workflow fails:** inspect the run and failing step; distinguish syntax/configuration problems, permission problems, unavailable dependencies and application test failures.

## 7. Assessment and feedback

Use the [Module 02 assignment](../assignments/module-02-git-github-collaboration-brief.md) and [assessment rubric](../assessments/module-02-git-github-collaboration-rubric.md).

Assess both conceptual understanding and observable performance:
- correct explanation of Git/GitHub concepts;
- safe local repository workflow;
- accurate remote synchronization;
- branch and conflict handling;
- useful pull request and peer review;
- understanding of personal, repository, organization and enterprise settings;
- security, privacy, licensing and least-privilege practices;
- appropriate selection of GitHub platform features;
- authentic evidence and clear communication.

Feedback should identify what is correct, the exact gap, the next practice task and how the learner can demonstrate improvement. Allow learners to correct and explain mistakes. Do not award competence based only on a repository URL or screenshots.

## 8. Module completion decision

A learner is ready to use GitHub in later team projects when they can independently make a focused local commit, synchronize a remote repository, work on a branch, open and review a pull request, resolve a simple conflict and explain the security boundaries of the account and repository they use.

For learners who have not yet demonstrated a skill, assign targeted practice and reassess it. Do not move a learner forward solely because the group has completed the material.

## 9. After delivery

Record:
- concepts learners found difficult;
- commands or settings that caused confusion;
- examples and demonstrations that worked;
- access, device, network or accessibility barriers;
- actual time required without turning it into a fixed timetable;
- corrections needed in the learner sessions or examples.

Update the learner material when a recurring explanation is missing. Keep facilitator-only notes in this guide rather than inserting teaching instructions into learner-facing sessions.
