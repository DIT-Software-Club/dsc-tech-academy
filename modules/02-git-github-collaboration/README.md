# Module 02 — Version Control & Collaborative Development with Git and GitHub

**Level:** Beginner to intermediate  
**Prerequisites:** Basic computer use and familiarity with files and folders. No previous programming or Git experience is required.  
**Position in the roadmap:** Stage 1 — Computing and Collaboration Foundations

## 1. Why this module matters

Software is rarely built in one sitting or by one person. Developers change files, experiment, correct defects, review each other's work and combine contributions. Without a reliable way to record and coordinate those changes, teams can overwrite work, lose history, introduce avoidable errors or expose sensitive information.

This module teaches version control with Git and collaborative development using GitHub. Git is the version control system that records changes. GitHub is a hosting and collaboration platform built around Git repositories. They work together, but they are not the same thing.

You will learn local Git, GitHub repositories, collaboration, account settings, repository settings, organization governance and security. The aim is not to memorize interface buttons: understand what each setting controls, who is allowed to change it, its security impact and how to verify the result.

## 2. Learning outcomes

By the end, you should be able to:
1. Explain version control and distinguish local, centralized and distributed approaches.
2. Explain Git's repository, commit, snapshot, history, working tree, staging area, branch, tag, remote and HEAD concepts.
3. Install and configure Git safely and verify your setup.
4. Create, inspect, stage, commit and navigate a local repository using the command line.
5. Explain GitHub, create a repository, clone it and connect local and remote repositories.
6. Use branches to isolate work and merge completed changes.
7. Synchronize work with fetch, pull and push, and explain the difference.
8. Open, describe, review and update pull requests.
9. Diagnose and resolve ordinary merge conflicts without discarding another contributor's work.
10. Use issues, discussions, project boards, Markdown and repository documentation appropriately.
11. Explain personal account settings, profile, sign-in security, notifications, SSH keys, tokens and authorized applications.
12. Explain repository settings, access roles, branch protection, rulesets, Actions, secrets, environments, integrations and security analysis.
13. Explain organization membership, teams, roles, invitations, administrative policies and governance.
14. Identify GitHub platform services including Gists, Discussions, Projects, Wiki, Pages, Releases, Packages, Actions, Codespaces and Marketplace.
15. Distinguish GitHub Apps, OAuth Apps, webhooks, REST/GraphQL APIs and GitHub CLI.
16. Apply least privilege, secret protection, licensing and contribution practices.
17. Complete an integrated team workflow, review relevant settings and provide verifiable evidence of your contribution.

## 3. Learning sequence

Study sessions in the order below. A session may take more than one meeting.

| Session | Topic | Main outcome |
|---|---|---|
| 02A | [Version Control, Git and GitHub Fundamentals](session-02a-version-control-git-github-fundamentals.md) | Understand the problem, terminology and architecture |
| 02B | [Install, Configure and Use Git Locally](session-02b-install-configure-git-locally.md) | Create commits and inspect local history |
| 02C | [GitHub Repositories and Remote Synchronization](session-02c-github-repositories-and-remotes.md) | Create/clone repositories and synchronize work |
| 02D | [Branching, Merging and Conflict Resolution](session-02d-branching-merging-conflicts.md) | Isolate and integrate work |
| 02E | [Team Collaboration and Pull Requests](session-02e-team-collaboration-pull-requests.md) | Contribute through a reviewed workflow |
| 02F | [Issues, Projects, Markdown and Documentation](session-02f-issues-projects-markdown-documentation.md) | Organize and communicate work |
| 02G | [Repository Security and Professional Practices](session-02g-repository-security-and-professional-practices.md) | Protect code, access and project integrity |
| 02I | [GitHub Account, Profile and Personal Settings](session-02i-github-account-profile-and-personal-settings.md) | Secure and manage an individual GitHub account |
| 02J | [GitHub Repository Settings, Governance and Protection](session-02j-github-repository-settings-and-governance.md) | Configure a repository safely and understand administrative controls |
| 02K | [GitHub Organizations, Teams and Administrative Settings](session-02k-github-organizations-teams-and-enterprise-settings.md) | Manage shared ownership, membership, roles and organization governance |
| 02L | [The GitHub Platform: Development Tools, Services and Integrations](session-02l-github-platform-features-and-integrations.md) | Understand the wider platform, developer tools and integration choices |
| 02H | [Integrated Collaborative Practical](session-02h-integrated-collaborative-practical.md) | Demonstrate the complete contributor workflow and apply the settings/platform knowledge |

Follow the session links in order: 02A → 02B → 02C → 02D → 02E → 02F → 02G → 02I → 02J → 02K → 02L → 02H. Each session ends with a direct link to the next one. Session 02H is the final integrated practical and brings together the knowledge and skills from the preceding sessions. Settings sessions include observation and controlled practice; learners must not change settings on a real club repository without authorization.

## 4. Tools and environment

Required:
- A computer with a supported operating system.
- Git installed from the official Git website.
- A terminal: PowerShell on Windows, Terminal on macOS, or a shell on Linux.
- A GitHub account and internet access for remote collaboration.
- A text editor or IDE.

Optional:
- GitHub Desktop as a graphical interface. It can help visualize changes, but it does not replace understanding Git concepts and commands.
- An IDE's built-in Git interface. Learn the underlying operations before relying on buttons.

Official references:
- Git: https://git-scm.com/doc
- Git book: https://git-scm.com/book/en/v2
- GitHub Docs: https://docs.github.com/
- GitHub Skills: https://skills.github.com/

## 5. How to study

For each session, read the explanation before running commands. Use a disposable practice folder or training repository. Type commands yourself, inspect their output and deliberately make small mistakes in a safe environment to learn diagnosis. Never experiment with destructive commands in a valuable project.

When a command or setting is shown, understand:
- what it does and why it exists;
- where it applies: account, repository, organization or enterprise;
- who is authorized to change it;
- what data, people or workflows it affects;
- what output or state change to expect;
- how to verify the result;
- what risks and recovery options exist.

GitHub's interface, plan entitlements and feature names can change. If a control is unavailable or has moved, consult the linked current GitHub Docs. Do not assume every feature is available on every plan.

## 6. Practical examples and demonstrations

Before attempting the practical lab or assignment, work through the [Campus Event Guide example](examples/campus-event-guide/README.md).

This example provides a small set of real project files for practising the Git and GitHub workflow. It guides you through initializing a repository, making commits, connecting a remote, creating a branch, opening and reviewing a pull request, resolving a controlled merge conflict and inspecting repository settings safely.

Open its HTML page in a browser, then follow the Git workflow using a disposable repository. The example deliberately keeps the application simple because the learning focus is version control and collaboration. The example includes a reusable pull request template and a GitHub Actions workflow that checks Markdown files on pushes and pull requests. Use these to practise consistent PR descriptions and inspect automated feedback. The workflow is a small teaching check, not a full Markdown linter or security scanner; the application itself is not a production event platform.

## 7. Module practical work

Complete the [Git and GitHub Collaboration Lab](../../practical-labs/module-02-git-github-collaboration-lab.md). You will create a training repository, make commits, use branches, connect to GitHub, open a pull request, review a teammate's contribution and resolve a controlled conflict. The extended lab also includes a settings and permissions review using a disposable repository.

## 8. Assignment and assessment

- [Module 02 Assignment](../../assignments/module-02-git-github-collaboration-brief.md)
- [Module 02 Assessment Rubric](../../assessments/module-02-git-github-collaboration-rubric.md)

The assessment is based on demonstrated understanding and evidence, not merely having a GitHub account or copying commands.

## 9. Completion checklist

You are ready to contribute to a shared project when you can independently:
- explain Git versus GitHub and the purpose of version control;
- inspect repository status and history;
- make a focused, meaningful commit;
- create and switch branches;
- fetch, pull and push with an explanation of each;
- open a pull request with a useful description;
- review another person's change constructively;
- resolve a simple conflict while preserving both intended changes;
- explain personal account security and safe credential management;
- identify repository settings that affect access, branch protection and automation;
- distinguish personal, repository and organization settings;
- explain least privilege and who may administer a shared organization;
- choose appropriate GitHub platform services and evaluate integration permissions, cost and security;
- identify and remove sensitive data before it is committed;
- explain how your work can be verified.


## 10. What comes next

Use these skills in later database, web, backend, mobile, security and project modules. Version control is not a one-time topic: use it consistently, practise reviewing changes and revisit the documentation as Git and GitHub evolve.
