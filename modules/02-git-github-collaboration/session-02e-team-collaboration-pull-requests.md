# Session 02E — Team Collaboration and Pull Requests

## 1. Lesson overview

A pull request (PR) is a proposal to merge changes from one branch into another on GitHub. It creates a place to explain the work, inspect the diff, run checks, discuss improvements and record approval. This session explains a practical team workflow from issue to merge.

## 2. Learning objectives

You should be able to explain a pull request, create one from a feature branch, write a useful description, review a diff, respond to feedback, update a PR and understand merge requirements.

## 3. Why use pull requests?

A commit records a change. A pull request proposes integrating a set of commits into another branch and provides a structured review process.

Pull requests help teams:
- understand the purpose and scope of a change;
- inspect exactly which lines changed;
- ask questions and suggest improvements;
- link work to an issue or requirement;
- run automated checks;
- record approvals and decisions;
- prevent unreviewed changes from entering important branches when branch rules are configured.

A pull request is not automatically correct because it is open or approved. Review quality, tests and repository rules still matter.

## 4. Typical collaboration roles

Roles vary by project, but a small team may include:
- **Contributor/author:** implements a task, commits changes and explains the PR.
- **Reviewer:** inspects the proposed change, asks questions and checks quality.
- **Maintainer:** coordinates the repository, manages permissions and integration.
- **Project coordinator:** tracks scope, priorities and dependencies.

One person may hold multiple roles in a small team. Responsibility for quality, security and communication is shared.

## 5. The feature-branch workflow

1. Read or create an issue describing the task.
2. Confirm the requirement and acceptance criteria.
3. Update your local base branch.
4. Create a focused feature or fix branch.
5. Make a small, coherent change.
6. Inspect and test the change.
7. Commit with a meaningful message.
8. Push the branch to GitHub.
9. Open a pull request into the agreed target branch.
10. Explain the change and link the issue.
11. Respond to review feedback and push corrections.
12. Wait for required checks and approvals.
13. Merge using the repository's agreed method.
14. Synchronize your local repository and clean up obsolete branches when appropriate.

## 6. Open a pull request

After pushing your branch, open the repository on GitHub. GitHub may offer a prompt to compare and open a pull request. Otherwise, use the Pull requests tab and choose New pull request.

Check:
- **base:** the branch receiving the changes, often `main`;
- **compare/head:** the branch containing your proposed changes;
- **title:** a concise summary;
- **description:** context, implementation, tests and known limitations.

Always verify the base and compare branches before submitting. Reversing them can propose the wrong direction of change.

## 7. Write a useful pull request description

A useful description answers:

### Purpose
What problem or requirement does this change address?

### Changes
What did you implement or modify?

### Verification
Which tests, commands or manual checks did you actually perform? State results honestly. If you did not run a test, say so.

### Evidence
Add screenshots or logs only when useful and safe. Remove secrets, tokens, personal information and unrelated details.

### Risks and limitations
What remains incomplete? Are there migrations, configuration changes or compatibility concerns?

Example template:

```markdown
## Purpose
Describe the issue this change addresses.

## Changes
- Summarize the main implementation.
- Mention important files or behaviour.

## Verification
- [ ] Automated tests run: state command and result.
- [ ] Manual checks: state steps and result.
- [ ] Not run: explain why, if applicable.

## Risks / limitations
Describe known limitations or follow-up work.

Closes #ISSUE_NUMBER
```

Replace the placeholder with a real issue number only when one exists.

A repository can provide a reusable pull request template. Inspect the [Campus Event Guide pull request template](examples/campus-event-guide/.github/PULL_REQUEST_TEMPLATE.md) and compare its prompts with the description structure above. A template helps contributors remember important information, but it does not verify that the information is true or that tests passed. You remain responsible for reporting actual verification results.


## 8. Review a pull request

A review is a technical quality activity, not a personal judgement. Inspect:
1. Does the change satisfy the stated requirement?
2. Is the implementation understandable and maintainable?
3. Are edge cases and failure paths considered?
4. Are tests appropriate and meaningful?
5. Does the change introduce security, privacy or performance risks?
6. Are documentation and configuration updated where necessary?
7. Is the change focused, or does it contain unrelated modifications?

Read the diff in context. A line may look correct alone but break behaviour elsewhere.

### 8.1 Give constructive feedback

Good review feedback:
- identifies the exact concern;
- explains why it matters;
- asks a clear question or proposes a practical improvement;
- distinguishes a blocker from a suggestion;
- avoids insulting or dismissive language.

For example: “This endpoint accepts an event ID from the request. Where is authorization checked to ensure the current user can modify that event?”

### 8.2 Review outcomes

GitHub supports review outcomes such as:
- **Comment:** provide feedback without approving or requesting changes.
- **Approve:** indicate that the reviewer considers the change acceptable.
- **Request changes:** identify issues that should be addressed before merging.

Use these outcomes honestly and according to the team's review policy.

## 9. Respond to feedback

When feedback arrives:
1. Read all comments and identify the underlying requirement.
2. Ask for clarification if the request is ambiguous.
3. Make corrections on the same branch unless the team agrees otherwise.
4. Inspect and test the new changes.
5. Commit and push updates.
6. Reply to each relevant review thread with an explanation or evidence.
7. Request another review when appropriate.

Do not dismiss feedback simply because the code runs on your machine. Explain technical reasoning respectfully when you disagree.

## 10. Merge strategies

GitHub repositories may allow different merge methods:
- **Merge commit:** preserves the branch's commits and adds a merge commit.
- **Squash and merge:** combines the PR's changes into one commit on the base branch.
- **Rebase and merge:** replays commits onto the base branch to create a linear history.

Each strategy has trade-offs. Follow the repository policy. Do not rewrite shared history casually. After merging, synchronize your local base branch before starting the next task.

## 11. Branch protection and required reviews

Repository rules can require pull requests, approvals, passing checks or other conditions before changes reach a protected branch. These rules are configured by repository administrators and may depend on the organization's plan and settings.

Do not assume a repository has protection merely because it uses pull requests. Check the repository's actual settings and team policy.

## 12. Common mistakes

- Opening a PR from the wrong base branch.
- Submitting a large PR with unrelated changes.
- Writing “fixed stuff” instead of explaining the purpose.
- Claiming tests passed when they were not run.
- Ignoring review comments.
- Approving without inspecting the diff.
- Merging while required checks are failing.
- Forgetting to synchronize after merge.

## 13. Practical exercise

In a training repository:
1. Create an issue for a small documentation improvement.
2. Create a branch named `docs/improve-contribution-guide`.
3. Make the change and commit it.
4. Push the branch and open a PR linked to the issue.
5. Ask a teammate to review it.
6. The reviewer should leave one substantive question or improvement.
7. Update the branch and respond to the comment.
8. Confirm the diff and checks, then merge according to the practice repository's policy.
9. Synchronize your local `main`.

## 14. Knowledge check

1. How does a pull request differ from a commit?
2. What are base and compare branches?
3. What should a PR description contain?
4. What should a reviewer inspect besides whether code looks correct?
5. How should you respond to requested changes?
6. Does approval prove that no defects exist?
7. Why are branch protection rules useful?

## 15. Summary

A pull request makes proposed changes visible and reviewable. A disciplined workflow connects requirements, focused branches, commits, tests, review, feedback and controlled integration.

## 16. Official documentation

- About pull requests: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests
- Reviewing proposed changes: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests
- Merging a pull request: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/incorporating-changes-from-a-pull-request
- About protected branches: https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches

---

## Continue to the next session

You have completed **02E — Team Collaboration and Pull Requests**. Continue your learning in [02F — Issues, Projects, Markdown and Documentation](session-02f-issues-projects-markdown-documentation.md). Review the key concepts and complete the practical exercise in this session before moving on.
