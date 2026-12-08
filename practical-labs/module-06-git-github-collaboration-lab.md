# Module 06 Practical Lab — Git and GitHub Collaboration

## 1. Purpose

This lab gives you guided practice with local Git, GitHub remotes, branches, commits, pull requests, review and conflict resolution. Use a dedicated training repository. Do not practise destructive operations in a real project.

## 2. Learning outcomes

By the end, you should be able to demonstrate the complete basic collaboration workflow and explain what each step changes.

## 3. Prerequisites

- Git installed and verified.
- Git name and email configured.
- GitHub account.
- Terminal and text editor.
- A partner or second test account for the review and conflict activities. If a partner is unavailable, complete the individual alternative and clearly label it.

## 4. Lab safety

- Never commit real passwords, tokens, private keys or personal records.
- Do not force-push or use destructive reset/clean commands for this lab.
- Check the repository URL and branch before pushing.
- Use a training repository, not the club's production or important shared repository.
- Do not grant broad permissions merely to make the exercise easier.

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

## 11. Part G — Security review

Check:
- no real credentials are present;
- local environment files are ignored where appropriate;
- sample configuration uses placeholders;
- repository visibility is intentional;
- contributor permissions are appropriate;
- README and screenshots contain no private data;
- the repository license, if present, is understood.

If a real credential is accidentally exposed, stop and rotate/revoke it immediately. Do not rely on deleting the file.

## 12. Verification checklist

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
- [ ] Security review completed.

## 13. Troubleshooting

- **Authentication error:** verify HTTPS credential manager or SSH setup using official GitHub documentation.
- **Permission denied:** confirm that your GitHub account has the required repository role.
- **Push rejected:** fetch and inspect remote history; do not force-push.
- **Unrelated histories:** stop and inspect both repository histories before deciding how to integrate them.
- **Cannot switch branch:** inspect uncommitted changes and preserve them before switching.
- **Conflict remains:** run `git status`, inspect every conflicted file and remove all markers before staging.
- **Nothing to commit:** inspect status and verify that the intended file was actually changed.

## 14. Lab report

Submit the repository URL, commit history, feature branch name, PR link, review summary, conflict-resolution explanation, security checklist and a short reflection. Include command output or screenshots where useful, with personal information and secrets redacted.
