# Session 02H — Integrated Collaborative Practical

## 1. Lesson overview

This capstone combines the skills from Sessions 02A–02G and the account, repository, organization and platform knowledge from Sessions 02I–02L. You will work in a small team on a training repository, demonstrate a realistic contribution workflow and carry out a safe configuration review.

The goal is to practise collaboration and make informed decisions before contributing to an important shared project. This is a controlled learning exercise: do not make unauthorized or irreversible changes to real accounts, organizations or repositories.

## 2. Learning objectives

By completing the practical, you should be able to:
- create or clone a repository and coordinate team tasks;
- use branches, commits, remote synchronization, pull requests and reviews;
- resolve a controlled merge conflict;
- document the project and verify its contribution workflow;
- inspect personal account and repository settings safely;
- explain organization roles and policies, including settings you cannot access;
- select a suitable GitHub platform feature or integration and justify the choice;
- identify security, permission, plan and privacy considerations.

## 3. Team and project scenario

Work in a team of two to four contributors. Create a small documentation project called `campus-event-guide`. It should contain:
- a README explaining the project's purpose;
- an events information page or Markdown file;
- a contribution guide;
- a simple issue list that divides the work;
- a reviewed pull request from each contributor where team size permits.

This is a collaboration exercise. The project does not need a deployed application. Do not use real student personal data or private event information.

## 4. Assign responsibilities

Agree on who will:
- create and maintain the repository;
- write or update the README;
- create the events guide;
- review contributions;
- coordinate integration and verify final content.

In a small team, people may hold multiple responsibilities. Every member must make a meaningful contribution and participate in review.

## 5. Repository setup

1. Create a GitHub repository named `campus-event-guide`.
2. Choose visibility deliberately.
3. Add a project description.
4. Use a license only if the team has agreed on one and understands its purpose.
5. Add a README with the project goal.
6. Add a `.gitignore` appropriate to the files in the project.
7. Confirm the repository does not contain credentials or private information.

## 6. Create issues

Create at least three issues:
- improve project overview;
- add an events guide;
- write contribution instructions.

Each issue needs a clear title, purpose and completion criteria. Assign work only after the team agrees who is responsible.

## 7. Contributor workflow

Each contributor should:
1. Clone the repository.
2. Inspect the README and issues.
3. Fetch and update the local base branch.
4. Create a separate branch for an assigned task.
5. Make a focused change.
6. Inspect `git status` and `git diff`.
7. Stage selected files.
8. Commit with a meaningful message.
9. Push the branch.
10. Open a PR linked to the issue.
11. Explain what changed and what was verified.

Do not commit directly to the shared default branch as the routine workflow.

## 8. Review workflow

Each contributor should review at least one teammate's PR. Inspect:
- whether the change satisfies the issue;
- spelling and clarity;
- whether links work;
- whether Markdown is structured correctly;
- whether sensitive data is absent;
- whether the PR description accurately reports verification.

Leave at least one constructive comment where an improvement is genuinely needed. Do not invent a defect simply to satisfy the exercise.

The author should respond, update the branch if needed and request another review.

## 9. Conflict-resolution exercise

With instructor or team agreement, two contributors should edit the same sentence in a disposable file on separate branches. Attempt to merge the branches and resolve the conflict by preserving both intended meanings.

Follow the procedure in Session 02D. Do not use a valuable project file for this exercise.

## 10. Account, repository and organization settings review

This is a guided inspection and decision-making activity. Use your own account and the training repository. Do not change security-sensitive settings merely to complete the exercise.

### 10.1 Personal account

Review the relevant controls covered in Session 02I:
- profile information and public visibility;
- verified email and email privacy;
- two-factor authentication, passkeys or security keys;
- recovery methods and active sessions;
- SSH keys and signing keys;
- personal access tokens and authorized applications;
- notification and accessibility preferences.

Record the purpose and your understanding of the controls. Never include passwords, token values, recovery codes, private keys or sensitive account details in the report.

### 10.2 Training repository

Review the relevant controls covered in Session 02J:
- repository visibility and access roles;
- default branch and branch protection/rulesets;
- pull request review and merge settings;
- GitHub Actions permissions;
- secrets, variables and environments;
- webhooks and installed integrations;
- available security analysis controls;
- Pages, releases, archive, transfer and deletion options.

For at least five settings, record the setting area, its purpose, who should be allowed to change it, one risk of poor configuration and how you would verify the effect. Do not test archive, transfer or deletion. Do not add real secrets or enable paid features.

### 10.3 Organization

If you have authorized read access to an organization, inspect the relevant areas from Session 02K:
- owners, members and outside collaborators;
- teams, team maintainers and repository access;
- pending invitations and organization roles;
- authentication and security policies;
- member privileges, repository creation and Actions policies.

If you do not have authorized access, mark the relevant items **not accessible** and explain what role would be needed. Do not request elevated access solely to complete this exercise and do not attempt to bypass restrictions.

## 11. GitHub platform feature decision

Use Session 02L to select one feature or integration that could reasonably support the training project. Examples include GitHub Projects, Discussions, Actions, Pages, Releases, Codespaces, Packages, GitHub CLI or an API integration.

Write a short decision note:
1. What problem would the selected feature solve?
2. Who would use or maintain it?
3. What permissions, data or external services would it require?
4. Is it available under the current repository/account plan and policy?
5. What costs, operational work or security risks might apply?
6. Why is it more suitable than at least one alternative?

You do not need to enable or deploy the feature. A reasoned selection is sufficient.

## 12. Final verification

Before the team merges and marks the work complete:
- inspect all changed files;
- confirm there are no unresolved conflict markers;
- open all internal links;
- read the README from the perspective of a new contributor;
- verify the contribution guide matches the actual workflow;
- check that no secret or personal data was committed;
- confirm PRs were reviewed;
- review the settings audit for unsupported assumptions;
- record any inaccessible controls and other limitations honestly.

## 13. Required evidence

Submit:
1. Repository URL.
2. A short description of the team's task allocation.
3. Links to the issues created.
4. Each contributor's branch and PR link.
5. A screenshot or text output of commit history.
6. A short summary of one code/content review.
7. A description of the conflict exercise and resolution.
8. A settings review table covering at least five settings.
9. Organization review or a clear list of items not accessible.
10. The GitHub platform feature decision note.
11. A security checklist showing what was inspected.
12. A reflection on what went well, what was difficult and what the team would improve.

Do not publish private information in screenshots. If the repository is private, provide evidence through the approved submission channel.

## 14. Individual reflection

Answer independently:
1. What is one difference between Git and GitHub?
2. Which Git command do you now understand better, and why?
3. Why did you use a branch instead of changing the default branch directly?
4. What did a reviewer identify or help improve?
5. How did you resolve a conflict?
6. What would happen if a real API key were committed?
7. Which account or repository setting has the greatest security impact in your scenario, and why?
8. What would you need to check before installing an integration?
9. Which part of the workflow still requires more practice?

## 15. Completion criteria

You have completed the practical when:
- each contributor has made a traceable contribution;
- branches and commits are understandable;
- pull requests contain meaningful descriptions;
- review feedback has been handled;
- the conflict exercise has been resolved and checked;
- the final repository documentation is usable;
- the account and repository settings review is evidence-based and safe;
- organization access limitations are recorded honestly;
- the platform feature decision considers permissions, availability, cost and security;
- evidence and reflection are submitted.

A GitHub account or repository URL alone is not sufficient evidence of competence. Completing this exercise does not grant administrative authority over any repository or organization.

## 16. Team debrief and knowledge check

Each learner should answer individually after the team practical:

1. Which change did you personally contribute, and which commit records it?
2. How did your branch differ from the default branch before integration?
3. What did the pull request allow the team to inspect that a commit alone did not?
4. What feedback did you receive or provide, and how was it addressed?
5. If a merge conflict occurred, what caused it and how did you preserve the intended changes?
6. Which account, repository or organization setting affected your work, and who had authority to change it?
7. What security or privacy risk did your team identify, and what control reduced it?
8. Which GitHub platform feature did you select or reject, and why?
9. What evidence is still missing or not verified?

A learner should be able to explain their own work without relying on another team member to answer.

## 17. Summary

This practical demonstrates how version control supports teamwork and how GitHub's wider platform supports project delivery. It connects task definition, local development, commits, branches, remote synchronization, pull requests, review, conflict resolution, documentation, account security, repository governance, organization permissions and informed platform choices.

## 18. Official documentation

- GitHub Skills: https://skills.github.com/
- About pull requests: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests
- About protected branches: https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches
- About repository rulesets: https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets
- Organization roles: https://docs.github.com/en/organizations/managing-peoples-access-to-your-organization-with-roles
- GitHub code security: https://docs.github.com/en/code-security

---

## Module 02 completion

You have reached the final session of Module 02. Return to the [Module 02 overview](README.md) to review the learning outcomes, then complete the [Git and GitHub Collaboration Lab](../../practical-labs/module-02-git-github-collaboration-lab.md), the [Module 02 assignment](../../assignments/module-02-git-github-collaboration-brief.md) and the [assessment rubric](../../assessments/module-02-git-github-collaboration-rubric.md). You should be able to explain and demonstrate the workflow independently, not merely reproduce commands.
