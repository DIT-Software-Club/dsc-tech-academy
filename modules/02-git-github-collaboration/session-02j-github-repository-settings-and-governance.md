# Session 02J — GitHub Repository Settings, Governance and Protection

## 1. Lesson overview

A GitHub repository has more than files and commits. Its settings control visibility, access, collaboration features, branch protection, automation, security and how the repository can be archived, transferred or deleted.

This session explains the major repository settings areas and how to choose them responsibly. Some settings and controls depend on the repository owner, organization policies, plan, visibility and current GitHub product availability.

## 2. Learning objectives

You should be able to:
- distinguish repository settings from personal and organization settings;
- understand general repository options and visibility;
- manage collaborators and repository roles safely;
- configure collaboration features;
- explain default branches, branch protection and rulesets;
- understand Actions, secrets, webhooks and environments at a high level;
- review security and analysis settings;
- recognize high-impact operations such as transfer, archive and deletion.

## 3. Who can change repository settings?

The ability to change settings depends on the setting and the user's role. Repository administrators generally control most repository configuration. Organization owners may also control or override policies for organization-owned repositories.

Before changing a setting:
1. Confirm you are in the correct repository.
2. Confirm you have authority to make the change.
3. Read the setting's effect and scope.
4. Check whether an organization policy controls it.
5. Consider the effect on current contributors and automation.
6. Record important decisions in repository documentation.

To open repository settings, open the repository and select **Settings**. If the tab is hidden in the current layout, inspect the repository navigation menu.

## 4. General settings

### 4.1 Repository name

The repository name forms part of its URL and identity. Choose a concise, meaningful name. Renaming can affect clones, badges, links, integrations, deployment configuration and external documentation. GitHub may redirect some web URLs, but do not rely on redirects for every integration. Update references and verify them after renaming.

### 4.2 Description

A short description tells visitors what the project does. It should be accurate and avoid secrets or sensitive internal information.

### 4.3 Website and social preview

A repository may have a website URL and social preview image. Ensure the destination is trustworthy and the image does not reveal private information or copyrighted material used without permission.

### 4.4 Repository topics

Topics are tags that help people discover repositories by technology or purpose. Use relevant, specific topics rather than unrelated trending keywords.

### 4.5 Default branch

The default branch is the branch GitHub uses as the main comparison and landing branch for many operations. Common names include `main`.

Changing the default branch can affect pull requests, automation, deployment, branch rules, badges and external integrations. Coordinate the change and update references before switching it.

### 4.6 Features

Depending on the repository and current UI, you may enable or disable features such as:
- Issues;
- Projects;
- Discussions;
- Wiki;
- Sponsorships;
- Pull requests.

Enable features that support the team's actual workflow. If you disable a feature, understand what happens to its existing data and links.

### 4.7 Template repository

A template repository allows others to create a new repository from its files without treating it as a normal fork. Use it for starter projects, course templates and standardized project scaffolding. Keep template content generic and free of secrets.

### 4.8 Social preview

A social preview image appears when the repository is shared on supported platforms. Use an appropriate project image and avoid confidential screenshots or misleading branding.

## 5. Visibility and repository access

### 5.1 Public, private and internal visibility

- **Public:** people can view the repository on the internet. Visibility does not itself grant an open-source license.
- **Private:** only people and teams with permission can access it.
- **Internal:** available for eligible enterprise configurations and visible within the enterprise boundary.

Changing visibility is high impact. Before making a repository public, inspect its current files, commit history, issues, discussions, releases, workflow logs and assets for secrets, personal data and material that cannot be published.

### 5.2 Collaborators and teams

For a personal repository, collaborators may be invited directly. For an organization repository, access can be granted through teams or directly, depending on policy.

Prefer team-based access for a group with shared responsibilities. Review access when contributors join, change roles or leave.

### 5.3 Repository roles

Common repository roles include:
- **Read:** view and clone repository content, subject to visibility and policy.
- **Triage:** manage issues and pull requests without write access to repository content.
- **Write:** contribute branches and content.
- **Maintain:** manage many repository tasks without all administrative powers.
- **Admin:** manage repository settings and access.

Exact capabilities can vary with GitHub's permission model and organization policies. Apply least privilege; do not give Admin access just because someone is a contributor.

## 6. Branches and rulesets

### 6.1 Branch management

A repository can contain many branches. Use clear naming conventions and remove obsolete branches only after confirming that their work is integrated or no longer needed.

### 6.2 Branch protection rules

Branch protection can help prevent accidental or unreviewed changes to important branches. Depending on available controls, rules may require:
- pull requests before merging;
- a minimum number of approving reviews;
- code-owner review;
- status checks to pass;
- conversation resolution;
- signed commits;
- linear history;
- restrictions on force pushes and deletion.

### 6.3 Repository rulesets

Rulesets provide a way to define rules for branches or tags, including enforcement and bypass options. They can be more scalable than managing many individual branch rules.

### 6.4 Recommended beginner-team baseline

For a shared learning project:
1. Protect the default branch from force pushes and deletion.
2. Require contributors to use pull requests for normal changes.
3. Require at least one meaningful review where team size allows.
4. Require relevant automated checks when they exist and are reliable.
5. Limit bypass permissions to a small number of maintainers.
6. Document emergency exceptions.

Do not enable checks that are not configured; an impossible required check can block every pull request.

## 7. Pull request settings

Repository pull request settings may include:
- merge methods: merge commit, squash merge or rebase merge;
- automatic deletion of head branches after merge;
- merge queue, where available;
- suggested update behaviour;
- conversation resolution or review requirements through branch rules.

Understand the trade-offs:
- **Merge commit:** preserves the branch topology and creates a merge commit.
- **Squash merge:** combines a PR's changes into one commit on the base branch.
- **Rebase merge:** applies commits onto the base branch to create a linear history.

Choose one or more methods deliberately and document the team's preferred method. Deleting a merged branch is usually safe only after confirming that the work is integrated and no longer needed.

## 8. Actions and automation settings

GitHub Actions runs workflows defined in repository files, usually under `.github/workflows/`.

Repository Actions settings can control:
- which actions and reusable workflows are allowed;
- whether workflows from forks need approval;
- workflow permissions for the automatic `GITHUB_TOKEN`;
- access to private actions and reusable workflows;
- artifact and log retention;
- runner and workflow policies, depending on plan and environment.

Security principles:
- grant `GITHUB_TOKEN` only the permissions a workflow needs;
- pin third-party actions to reviewed versions or full commit SHAs according to the team's security policy;
- do not print secrets in logs;
- protect deployment environments;
- review workflow changes as code;
- be cautious with workflows triggered by untrusted pull requests.

A workflow file is executable automation. A malicious change can access whatever permissions and secrets the workflow receives.

## 9. Secrets, variables and environments

### 9.1 Repository secrets

Secrets store sensitive values for supported automation workflows. Examples include deployment credentials and API tokens. They are not a general-purpose password vault.

### 9.2 Repository variables

Variables store configuration values that are not considered secret, such as a non-sensitive environment name. Do not put credentials in variables.

### 9.3 Environments

Environments represent deployment targets such as staging or production. Depending on available features, they can define required reviewers, branch restrictions, wait timers and environment-specific secrets/variables.

Use separate credentials for development, staging and production. Give each environment the minimum required access.

## 10. Webhooks and integrations

A webhook sends an HTTP request to an external endpoint when selected repository events occur. Integrations can also use GitHub Apps or OAuth apps.

Before configuring an integration:
- verify the destination URL and owner;
- understand which events are sent;
- protect the receiving endpoint;
- validate webhook signatures;
- avoid sending unnecessary repository data;
- rotate webhook secrets if exposed;
- review app permissions and installation scope.

Do not add an unknown webhook URL simply because an online tutorial says to do so.

## 11. Security and analysis settings

Depending on repository visibility, plan and available licenses, GitHub may offer:
- **Dependency graph:** identifies dependencies used by the project.
- **Dependabot alerts:** notifies maintainers about known vulnerable dependencies.
- **Dependabot security updates:** can propose updates to vulnerable dependencies.
- **Secret scanning:** detects supported secret patterns.
- **Push protection:** can block supported secrets before they are pushed.
- **Code scanning:** analyzes code for security vulnerabilities and coding errors.
- **Security policy:** provides a `SECURITY.md` file describing how to report vulnerabilities.

These features are not all available in every configuration. Check the current repository's Security settings and official documentation. A green security dashboard does not prove that the application is secure.

## 12. Pages, releases and deployment

### 12.1 GitHub Pages

GitHub Pages can publish supported static websites from a repository. Configuration may include source branch/folder or a GitHub Actions workflow, custom domain and HTTPS. Do not publish private content or secrets through a Pages source.

### 12.2 Releases and tags

Tags identify points in history, often used for versions. Releases provide a human-readable announcement and may include packaged assets and release notes. Use semantic versioning only when it fits the project's versioning policy.

### 12.3 Deployments

Deployment settings and environments coordinate publishing software to target environments. Separate development and production access. Require approval for sensitive production deployments when supported.

## 13. Archives, transfers and deletion

These are high-impact lifecycle operations.

- **Archive:** makes a repository read-only for preservation; it is not the same as deleting it.
- **Transfer:** changes repository ownership and may affect permissions, URLs, integrations and policies.
- **Delete:** removes the repository and may be difficult or impossible to reverse after applicable recovery periods.

Before archiving, transferring or deleting:
1. confirm the owner and authority;
2. notify contributors;
3. back up or export required data;
4. inspect integrations, deployments, issues and releases;
5. document the reason and destination;
6. verify the result.

Never use deletion as a routine cleanup method.

## 14. Repository configuration review exercise

Using a disposable training repository, inspect and document:

- [ ] Name, description, topics and website.
- [ ] Visibility and licensing.
- [ ] Default branch.
- [ ] Issues, Projects, Discussions and Wiki choices.
- [ ] Collaborators, teams and roles.
- [ ] Branch protection or rulesets.
- [ ] Pull request merge methods.
- [ ] Actions permissions and token permissions.
- [ ] Secrets, variables and environments (use dummy values only).
- [ ] Webhooks and installed integrations.
- [ ] Security and analysis features.
- [ ] Pages, releases and deployment options.
- [ ] Archive, transfer and deletion risks.

For each setting, write its purpose, who can change it, the risk of a poor configuration and the choice made for the training repository. Do not change settings in an important organization repository without authorization.

## 15. Knowledge check

1. What is the difference between public, private and internal repository visibility?
2. Why should you inspect commit history before making a repository public?
3. How do repository roles differ from organization roles?
4. What is the purpose of branch protection or a ruleset?
5. Why should workflow token permissions be limited?
6. What is the difference between a repository secret and a repository variable?
7. Why are archive, transfer and deletion high-impact operations?

## 16. Summary

Repository settings define how a project is discovered, accessed, governed, protected and integrated with other services. Apply least privilege, protect the default branch, review automation permissions and understand the effects of visibility or ownership changes. Use a disposable repository for practice and verify plan eligibility and organization policy before making changes.

## 17. Official documentation

- Repository settings: https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features
- Repository roles: https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/managing-repository-settings/managing-repository-settings
- Branch protection: https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository
- Rulesets: https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets
- GitHub Actions settings: https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/enabling-features-for-your-repository/managing-github-actions-settings-for-a-repository
- Security and analysis: https://docs.github.com/en/code-security

---

## Continue to the next session

You have completed **02J — GitHub Repository Settings, Governance and Protection**. Continue your learning in [02K — GitHub Organizations, Teams and Administrative Settings](session-02k-github-organizations-teams-and-enterprise-settings.md). Review the key concepts and complete the practical exercise in this session before moving on.
