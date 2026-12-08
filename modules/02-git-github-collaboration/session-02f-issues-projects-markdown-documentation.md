# Session 02F — Issues, Projects, Markdown and Documentation

## 1. Lesson overview

Repositories are not only places to store code. Teams also need to describe work, report defects, plan tasks and explain how a project is used. This session introduces GitHub Issues, Projects, Markdown and repository documentation.

## 2. Learning objectives

You should be able to write a clear issue, distinguish an issue from a pull request, use labels and milestones appropriately, understand GitHub Projects at a high level, write basic Markdown and maintain useful project documentation.

## 3. GitHub Issues

An issue is a record of a task, bug, question or proposed improvement. It gives a team a shared place to discuss work and track its status.

Common issue types include:
- **Bug report:** describes behaviour that is incorrect or unexpected.
- **Feature request:** proposes new behaviour or capability.
- **Task:** describes work needed to reach a goal.
- **Question or investigation:** records something that needs clarification or research.

### 3.1 Write a useful bug report

A strong bug report includes:
- a clear title;
- environment or version information where relevant;
- steps to reproduce;
- expected behaviour;
- actual behaviour;
- screenshots, logs or error messages where useful;
- frequency and impact;
- privacy-safe evidence.

Example:

```markdown
## Summary
The registration form accepts an empty email address.

## Steps to reproduce
1. Open the event registration page.
2. Leave the email field empty.
3. Submit the form.

## Expected behaviour
The form displays a validation message and does not submit.

## Actual behaviour
Describe the observed result accurately.

## Environment
Browser and application version.
```

Do not invent reproduction steps or claim a defect is confirmed if it has not been reproduced.

## 4. Issue versus pull request

| Issue | Pull request |
|---|---|
| Describes work, a problem or a discussion | Proposes code or content changes |
| Helps plan and track | Helps review and integrate |
| May exist without a code change | Usually compares a head branch with a base branch |
| Can be linked to a PR | Can close an issue when merged, if configured |

A task often starts as an issue and is implemented through a pull request. Not every issue needs code, and not every PR needs a separate issue in a small project.

## 5. Labels and milestones

**Labels** categorize issues and pull requests. Examples include `bug`, `documentation`, `good first issue`, `priority: high` and `needs clarification`. A team should define a small, consistent label set rather than create many overlapping labels.

A **milestone** groups issues and pull requests around a release or goal. It can help track progress toward a defined outcome. A milestone is not a substitute for a detailed project plan.

## 6. GitHub Projects

GitHub Projects provides planning views for tracking work. Depending on configuration, a project can use tables, boards, roadmaps, custom fields, filters and automation.

A simple board might use:
- Backlog
- Ready
- In progress
- In review
- Done

Define what each status means. For example, “Done” should mean the acceptance criteria are met and required review is complete—not merely that someone started the task.

Avoid creating a complex board before the team understands its workflow. A small project can begin with issues and a simple status field.

## 7. Markdown fundamentals

Markdown is a lightweight text format used in README files, issues, pull requests and documentation.

### 7.1 Headings

```markdown
# Project title
## Installation
### Requirements
```

Use heading levels in logical order. Do not choose a heading only because it looks large.

### 7.2 Paragraphs and emphasis

```markdown
This is a paragraph.

**Important text** uses bold.
*Emphasized text* uses italics.
```

### 7.3 Lists

```markdown
- First item
- Second item

1. First step
2. Second step

- [ ] Task not complete
- [x] Task complete
```

### 7.4 Links and images

```markdown
[Git documentation](https://git-scm.com/doc)

![Git collaboration workflow](images/git-collaboration-flow.svg)
```

The example image is included in this module's `images` directory. Use meaningful alternative text and do not add images that expose private information or credentials.

### 7.5 Code

Inline code uses single backticks: `git status`.

Fenced code blocks use three backticks and may identify a language:

````markdown
```bash
git status
```
````

Use the appropriate language label so code is readable. Do not place real secrets in examples.

### 7.6 Tables and blockquotes

````markdown
| Command | Purpose |
|---|---|
| git status | Inspect working tree |
| git log | Inspect history |

> A short quotation or important note.
````

Keep tables small enough to read on mobile devices.

## 8. What belongs in a README?

A project's README should help a new person understand and start using the project. Depending on the project, include:
1. Project name and purpose.
2. Problem and intended users.
3. Main features and current status.
4. Technology stack.
5. Prerequisites.
6. Installation and setup instructions.
7. Configuration using safe example values.
8. How to run the project.
9. How to run tests.
10. Usage examples or screenshots.
11. Contribution workflow.
12. License and attribution.
13. Known limitations or support information.

A README should match the actual state of the project. Do not claim a feature exists if it is planned or unverified. Never include actual API keys or passwords.

## 9. Other documentation files

- `CONTRIBUTING.md`: how to propose, develop and review contributions.
- `CODE_OF_CONDUCT.md`: expected community behaviour.
- `LICENSE`: permissions and conditions for reuse.
- `CHANGELOG.md`: notable changes between releases, when the project maintains one.
- `SECURITY.md`: how to report vulnerabilities responsibly.
- `.github/ISSUE_TEMPLATE/`: templates for consistent issue reports.
- `.github/PULL_REQUEST_TEMPLATE.md`: a consistent PR description structure.

Do not copy these files blindly. Each must reflect the project's real policies and responsibilities.

## 10. Linking issues and pull requests

A PR description can reference an issue, for example:

`Closes #12`

When the PR is merged into the repository's default branch, GitHub can automatically close the referenced issue. Use the actual issue number and supported keywords. A reference without an existing issue will not link to the intended task.

## 11. Common mistakes

- Issue title is vague and lacks a clear problem.
- Bug report omits steps to reproduce.
- Labels have inconsistent meanings.
- Board status does not reflect actual progress.
- README setup instructions are outdated.
- Markdown code blocks are not closed correctly.
- Links are broken or point to private resources.
- Documentation contains secrets or personal data.

## 12. Practical exercise

In a training repository:
1. Create one feature issue and one bug issue.
2. Give each a precise title and structured description.
3. Add suitable labels.
4. Create a simple project board with four or five meaningful statuses.
5. Add a README section with setup instructions and a command example.
6. Use Markdown headings, lists, a link and a code block.
7. Ask a teammate to follow the instructions from a fresh clone and report unclear steps.

## 13. Knowledge check

1. What is the difference between an issue and a PR?
2. What information helps reproduce a bug?
3. Why should a team keep labels consistent?
4. What does a README help a new contributor do?
5. When might a project board be useful?
6. What is the purpose of a license?
7. Why must documentation examples never contain real credentials?

## 14. Summary

Issues describe and track work. Projects help organize it. Pull requests propose changes. Markdown makes repository communication readable, while README and policy files help people understand, use and contribute to a project.

## 15. Official documentation

- About issues: https://docs.github.com/en/issues/tracking-your-work-with-issues/about-issues
- About GitHub Projects: https://docs.github.com/en/issues/planning-and-tracking-with-projects/learning-about-projects/about-projects
- Basic writing and formatting syntax: https://docs.github.com/en/get-started/writing-on-github
- About READMEs: https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes

---

## Continue to the next session

You have completed **02F — Issues, Projects, Markdown and Documentation**. Continue your learning in [02G — Repository Security and Professional Practices](session-02g-repository-security-and-professional-practices.md). Review the key concepts and complete the practical exercise in this session before moving on.
