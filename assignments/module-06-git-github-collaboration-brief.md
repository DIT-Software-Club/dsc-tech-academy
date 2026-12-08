# Module 06 Assignment — Version Control and Collaborative Development

## 1. Assignment overview

**Purpose:** demonstrate that you understand version control and can use Git and GitHub to contribute safely to a shared repository.

**Mode:** individual knowledge work plus team practical work.  
**Prerequisites:** completion of Module 06 sessions and the practical lab.  
**Submission:** provide the evidence listed below through the approved course submission channel.

## 2. Task 1 — Explain the foundations

Answer in your own words:
1. Define version control and explain at least five benefits.
2. Compare local, centralized and distributed version control.
3. Explain the difference between Git and GitHub.
4. Explain repository, working tree, staging area, commit, branch, HEAD and remote.
5. Distinguish fetch, pull and push with a practical example for each.

Use a diagram to show how changes move from working tree to staging area, commit and remote repository.

## 3. Task 2 — Demonstrate local Git

Create a small documentation or code repository and demonstrate:
1. Git installation and version verification.
2. Identity configuration (redact personal details in public evidence).
3. Repository initialization or cloning.
4. At least three meaningful commits.
5. Inspection of status, unstaged diff, staged diff and history.
6. A suitable `.gitignore` file with an explanation of its patterns.

Explain what each key command did. Do not submit a list of commands without describing their effects.

## 4. Task 3 — Demonstrate GitHub remote workflow

1. Create or use a training GitHub repository.
2. Connect it to your local repository or clone it.
3. Verify the remote configuration.
4. Demonstrate fetch, pull and push.
5. Explain the result of each operation.
6. Create a feature branch and push it.
7. Include evidence that the remote branch exists.

## 5. Task 4 — Pull request and review

1. Open a pull request for a focused change.
2. Include purpose, changes, verification and limitations.
3. Link a relevant issue if one exists.
4. Review another contributor's pull request, or complete the individual alternative by reviewing a separate branch with a written review checklist.
5. Record the feedback and explain how it was addressed or why a suggested change was not accepted.

Do not claim a review, test or approval occurred unless it actually happened.

## 6. Task 5 — Branch conflict and resolution

Create a controlled conflict in a disposable file by changing the same line on two branches. Demonstrate:
- how Git reported the conflict;
- how you inspected the conflicting content;
- how you decided on the final combined result;
- how you removed conflict markers;
- how you verified and completed the merge.

Explain why choosing one side without understanding the change can cause data loss.

## 7. Task 6 — GitHub personal account settings and security

Using your own account, inspect settings privately and answer:
1. Explain username, display name, public profile, profile README and commit identity.
2. Explain password, 2FA, passkeys/security keys and recovery codes.
3. Distinguish SSH public/private keys, GPG signing keys and personal access tokens.
4. Explain verified email addresses, commit email and noreply addresses.
5. Explain active sessions and authorized applications.
6. Describe how you would respond to an unfamiliar session or exposed token.
7. Identify notification and privacy settings that matter to a contributor.

Do not submit passwords, tokens, recovery codes, private keys or screenshots that expose sensitive account information. State whether a setting was inspected, not its secret value.

## 8. Task 7 — Repository settings and governance

Using a disposable repository or read-only review, explain:
1. Public, private and internal visibility, and why visibility is not a license.
2. Default branch, repository features, topics and template repositories.
3. Repository roles and least privilege.
4. Branch protection and rulesets.
5. Pull request merge methods and review requirements.
6. GitHub Actions permissions, `GITHUB_TOKEN`, secrets, variables and environments.
7. Webhooks and integration permissions.
8. Dependency graph, Dependabot, secret scanning, push protection and code scanning.
9. Pages, releases, archive, transfer and deletion.

For at least five settings, document purpose, who may change it, security impact and a suitable choice for the training repository.

## 9. Task 8 — Organizations, teams and governance

Explain:
1. Personal accounts versus organizations versus enterprise accounts.
2. Owners, members, outside collaborators and repository roles.
3. Teams, team maintainers and team visibility.
4. Invitation and acceptance workflow.
5. What to check when an invitation is not visible.
6. Organization-level authentication, repository creation and Actions policies.
7. How least privilege, offboarding and backup ownership protect an organization.

If you do not have organization owner access, use the lesson material and clearly identify settings you could not inspect. Do not attempt to bypass access restrictions.

## 10. Task 9 — Repository security and responsible practice

Write a short review covering:
- secrets and environment configuration;
- `.gitignore` limitations;
- repository visibility and access permissions;
- least privilege and multi-factor authentication;
- license and attribution;
- dependency and automation risks;
- what to do if a credential is exposed.

Do not create or expose real secrets for this assignment.

## 11. Task 10 — Team collaboration reflection

For the team practical, describe:
1. Each contributor's responsibility.
2. How tasks were agreed and tracked.
3. How branches and pull requests were used.
4. How review feedback was handled.
5. How the team resolved disagreement or a conflict.
6. What the team would improve in its next collaboration.

If you completed the individual alternative, explain the alternative workflow and clearly identify which team activities you could not perform.

## 12. Deliverables

Submit:
- written answers for Tasks 1, 6, 7, 8 and 9;
- workflow diagram;
- repository URL and commit history evidence;
- branch and PR links;
- fetch/pull/push explanation and evidence;
- conflict-resolution evidence;
- settings review table;
- review notes and team reflection;
- a declaration identifying any part not completed, inaccessible or not verified.

## 13. Quality and integrity requirements

- Work must be your own; acknowledge sources and collaborators.
- Use a training repository and safe sample content.
- Do not include passwords, API keys, private keys, recovery codes or personal records.
- Explain commands and decisions rather than copying output without context.
- Distinguish actual results from expected results.
- If a setting was inaccessible, state that; do not pretend to have inspected it.
- If a command or test was not run, state that clearly.
- Ensure repository links and submitted evidence are accessible to the intended reviewer.

## 14. Self-assessment before submission

Can you explain why Git and GitHub are different? Can you make a commit without uploading it? Can you create a branch and push it? Can you explain what a pull request reviews? Can you explain the difference between account, repository and organization settings? Can you identify the effect of a branch protection rule? Can you resolve a simple conflict while preserving intended changes? Can you identify what to do after a credential leak? If any answer is uncertain, revisit the relevant session and repeat the practical exercise.
