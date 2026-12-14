# Module 02 Practical Lab — Git and GitHub Collaboration

## 1. Purpose

This lab gives you guided practice with local Git, GitHub remotes, branches, commits, pull requests, review, conflict resolution and a controlled review of GitHub settings. Use a dedicated training repository. Do not practise destructive operations in a real project.

## 2. Learning outcomes

By the end, you should be able to demonstrate the complete basic collaboration workflow, inspect major GitHub settings and explain what each operation or setting changes.

## 3. Prerequisites

- Git installed and verified.
- Git name and email configured.
- GitHub account.
- Terminal and text editor.
- A partner or second test account for the review and conflict activities. If a partner is unavailable, complete the individual alternative and clearly label it.

## 4. Lab safety

- Never commit real passwords, tokens, private keys, recovery codes or personal records.
- Do not force-push or use destructive reset/clean commands for this lab.
- Check the repository URL and branch before pushing.
- Use a training repository, not the club's production or important shared repository.
- Do not grant broad permissions merely to make the exercise easier.
- Do not change real account, organization or repository security settings without authorization.
- Use dummy values for secrets and variables; never create a real credential for the exercise.

## 5. Part A — Create a local repository

1. Create a folder named `git-collaboration-lab`.
2. Open a terminal in that folder.
3. Run `git init`.
4. Run `git status`.
5. Create `README.md` with a title, purpose and a short description of the lab.
6. Run `git status` and inspect the untracked file.
7. Stage only README using `git add README.md`.
8. Inspect `git diff --staged`.
9. Commit using a descriptive message.
10. Run `git log --oneline`.

**Expected result:** a local repository with at least one commit containing README. Verify that the commit appears in history.

## 6. Part B — Create and connect a GitHub repository

1. Create an empty repository on GitHub named `git-collaboration-lab`.
2. Choose public/private visibility intentionally.
3. Do not initialize a second README if your local repository already has its own first commit.
4. Copy the repository URL.
5. Add it as `origin` using `git remote add origin <repository-url>`.
6. Verify with `git remote -v`.
7. Push the current branch. If it is `main`, use `git push -u origin main`; otherwise inspect and use the actual branch name.
8. Open the GitHub repository and confirm that README and commit history are present.

**Expected result:** the local branch and remote branch contain the expected commit history.

## 7. Part C — Clone and synchronize

1. Move outside the repository directory.
2. Clone the GitHub repository into a new folder.
3. Enter the cloned folder.
4. Run `git status` and `git remote -v`.
5. Make a small change to README.
6. Inspect the diff, stage the change and commit it.
7. Push the commit.
8. Return to the original local repository.
9. Run `git fetch origin`.
10. Inspect the current branch and remote-tracking history.

**Expected result:** the original clone can see the remote update after fetch, but its working tree is not automatically updated by fetch alone.

## 8. Part D — Feature branch

1. In the clone, update the base branch according to the team's policy.
2. Create a branch named `docs/add-learning-resources`.
3. Add a section to README listing three relevant learning resources.
4. Inspect `git status` and `git diff`.
5. Stage only the intended file.
6. Inspect the staged diff.
7. Commit with a meaningful message.
8. Push the feature branch using `git push -u origin docs/add-learning-resources`.

**Expected result:** GitHub shows the feature branch separately from the default branch.

## 9. Part E — Pull request and review

1. Open a PR from the feature branch into the correct base branch.
2. Write a description containing purpose, changes, verification and limitations.
3. Link a real issue if one exists.
4. Ask a partner to review the diff.
5. The reviewer checks clarity, correctness, links, scope and secret exposure.
6. The reviewer leaves constructive feedback or approves if the change is genuinely ready.
7. The author responds and pushes any correction.
8. Confirm required checks and approvals before merging.
9. Merge using the training repository's selected method.
10. Synchronize the local default branch.

**Expected result:** the change is integrated through a traceable PR and review process.

## 10. Part F — Controlled merge conflict

Use a disposable file in the training repository.

1. Ensure the base branch is clean and synchronized.
2. Create branch `practice/change-a`; edit one sentence in `conflict-practice.md`; commit.
3. Return to the base branch.
4. Create branch `practice/change-b` from the same base; edit the same sentence differently; commit.
5. Merge one branch into the base.
6. Attempt to merge the other branch.
7. Inspect `git status` and open the conflicted file.
8. Resolve the text so both intended meanings are preserved.
9. Remove all conflict markers.
10. Inspect the complete diff, stage the resolved file and complete the merge.
11. Verify the final file and history.

**Expected result:** the final file contains the intended combined content and no conflict markers.

## 11. Part G — GitHub settings inspection

This part is a guided audit, not permission to alter important settings.

### G1. Personal account settings

Open your own profile menu and inspect account settings. Record whether you can locate:
- public profile and profile README controls;
- verified email and public email visibility;
- password, passkey or 2FA settings;
- recovery methods;
- SSH keys and signing keys;
- personal access tokens;
- active sessions and authorized applications;
- notification preferences and appearance/accessibility preferences.

Do not copy secret values, recovery codes, token names that reveal confidential systems, or private account details into the report. You may simply record whether a control exists and explain its purpose.

### G2. Repository settings

In your training repository, inspect:
- General: name, description, visibility, default branch and feature toggles;
- Access: collaborators, teams and roles;
- Branches/rulesets: protections, reviews, checks and bypass permissions;
- Pull requests: merge methods and branch cleanup;
- Actions: allowed workflows and `GITHUB_TOKEN` permissions;
- Secrets and variables: understand the difference; use no real values;
- Environments: understand deployment approvals and environment-specific controls;
- Webhooks: identify the purpose and security implications;
- Security and analysis: dependency graph, Dependabot, secret scanning and code scanning availability;
- Pages, releases, archive, transfer and deletion.

For each area, write one sentence explaining its purpose and one risk of poor configuration. Do not enable a paid or security-sensitive feature without understanding its effect.

### G3. Organization settings

If you have authorized read access to an organization, inspect:
- owners, members and outside collaborators;
- teams, team maintainers and repository access;
- pending invitations;
- organization roles;
- 2FA and other authentication policies;
- repository creation and member privileges;
- Actions and security policies.

If you do not have access, use the session explanation and mark the item **not accessible for this exercise**. Never attempt to bypass permissions.

## 12. Part I — Observe an automated repository check

Use the [Campus Event Guide example](../modules/02-git-github-collaboration/examples/campus-event-guide/README.md) or copy its workflow into your own disposable training repository.

1. Inspect `.github/workflows/markdown-quality.yml`.
2. Identify the workflow trigger, job, runner, steps and read-only permission.
3. Push a feature branch containing a documentation change and open a pull request.
4. Open the repository's **Actions** tab and inspect the run logs.
5. In your disposable copy, remove one closing triple-backtick fence from a temporary Markdown file and push the change.
6. Observe the automated check report the file and line.
7. Remove the trailing whitespace, commit the correction and verify the next run passes.

**Expected result:** you can explain when the workflow runs, what it checks and what a failed check means. The example checks trailing tab characters and balanced fenced code blocks only; it is not a full Markdown linter, test suite or security scanner. If Actions are disabled or unavailable, document the limitation and inspect the workflow file without claiming a run occurred.

## 13. Part H — Security review

Check:
- no real credentials are present;
- local environment files are ignored where appropriate;
- sample configuration uses placeholders;
- repository visibility is intentional;
- contributor permissions are appropriate;
- README and screenshots contain no private data;
- the repository license, if present, is understood;
- personal account recovery and 2FA are configured appropriately;
- no unknown application or SSH key is authorized.

If a real credential is accidentally exposed, stop and rotate/revoke it immediately. Do not rely on deleting the file.

## 14. Verification checklist

- [ ] Git version and identity configuration verified.
- [ ] Local repository initialized and inspected.
- [ ] At least two meaningful commits created.
- [ ] Staged and unstaged differences inspected.
- [ ] Remote configured and verified.
- [ ] Repository pushed and cloned.
- [ ] Fetch, pull and push explained correctly.
- [ ] Feature branch created and pushed.
- [ ] Pull request opened with a clear description.
- [ ] Teammate review completed or individual alternative documented.
- [ ] Controlled conflict resolved and checked.
- [ ] Personal account settings reviewed without exposing secrets.
- [ ] Repository settings reviewed.
- [ ] Organization settings reviewed or marked inaccessible.
- [ ] Security review completed.
- [ ] Automated workflow inspected and its actual run result recorded, or its unavailability documented.

## 15. Troubleshooting

- **Authentication error:** verify HTTPS credential manager or SSH setup using official GitHub documentation.
- **Permission denied:** confirm that your GitHub account has the required repository role.
- **Push rejected:** fetch and inspect remote history; do not force-push.
- **Unrelated histories:** stop and inspect both repository histories before deciding how to integrate them.
- **Cannot switch branch:** inspect uncommitted changes and preserve them before switching.
- **Conflict remains:** run `git status`, inspect every conflicted file and remove all markers before staging.
- **Nothing to commit:** inspect status and verify that the intended file was actually changed.
- **Settings option unavailable:** check your role, repository owner, organization policy, plan and current GitHub documentation. Do not assume the feature is broken.

## 16. Lab report

Submit the repository URL, commit history, feature branch name, PR link, review summary, conflict-resolution explanation, settings audit table, security checklist and a short reflection. Include command output or screenshots where useful, with personal information and secrets redacted.
