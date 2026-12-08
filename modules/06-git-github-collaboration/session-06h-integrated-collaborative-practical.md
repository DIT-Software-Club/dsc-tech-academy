# Session 06H — Integrated Collaborative Practical

## 1. Lesson overview

This session combines the skills from Sessions 06A–06G. You will work in a small team on a training repository and demonstrate a realistic contribution workflow. The goal is to practise collaboration safely before contributing to a substantial shared project.

## 2. Learning objectives

By completing the practical, you should be able to create or clone a repository, coordinate tasks, use branches and commits, push work, open and review pull requests, resolve a controlled conflict, document the project and apply basic repository security practices.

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

Follow the procedure in Session 06D. Do not use a valuable project file for this exercise.

## 10. Final verification

Before the team merges and marks the work complete:
- inspect all changed files;
- confirm there are no unresolved conflict markers;
- open all internal links;
- read the README from the perspective of a new contributor;
- verify the contribution guide matches the actual workflow;
- check that no secret or personal data was committed;
- confirm PRs were reviewed;
- record any limitations honestly.

## 11. Required evidence

Submit:
1. Repository URL.
2. A short description of the team's task allocation.
3. Links to the issues created.
4. Each contributor's branch and PR link.
5. A screenshot or text output of commit history.
6. A short summary of one code/content review.
7. A description of the conflict exercise and resolution.
8. A security checklist showing what was inspected.
9. A reflection on what went well, what was difficult and what the team would improve.

Do not publish private information in screenshots. If the repository is private, provide evidence through the approved submission channel.

## 12. Individual reflection

Answer independently:
1. What is one difference between Git and GitHub?
2. Which Git command do you now understand better, and why?
3. Why did you use a branch instead of changing the default branch directly?
4. What did a reviewer identify or help improve?
5. How did you resolve a conflict?
6. What would happen if a real API key were committed?
7. Which part of the workflow still requires more practice?

## 13. Completion criteria

You have completed the practical when:
- each contributor has made a traceable contribution;
- branches and commits are understandable;
- pull requests contain meaningful descriptions;
- review feedback has been handled;
- the conflict exercise has been resolved and checked;
- the final repository documentation is usable;
- security checks have been completed;
- evidence and reflection are submitted.

A GitHub account or repository URL alone is not sufficient evidence of competence.

## 14. Summary

This practical demonstrates how version control supports teamwork. The complete workflow connects task definition, local development, commits, branches, remote synchronization, pull requests, review, conflict resolution, documentation and security.
