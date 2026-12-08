# Session 02G — Repository Security and Professional Practices

## 1. Lesson overview

A repository can expose source code, configuration, credentials, personal data and information about a system. Collaboration must therefore include security, access management, licensing and responsible handling of changes. This session explains practical safeguards for everyday contributors.

## 2. Learning objectives

You should be able to identify common repository risks, protect credentials, apply least privilege, understand public/private visibility and licensing, recognize dependency and workflow risks, and respond appropriately to accidental secret exposure.

## 3. Repository security is part of development

A repository is not automatically safe because it is private or hosted on a well-known platform. Security depends on what is committed, who has access, how credentials are handled, which dependencies and automation are trusted, and how changes are reviewed.

Think about three questions:
1. **Confidentiality:** could the repository expose information that should remain private?
2. **Integrity:** could an unauthorized or unreviewed change alter project behaviour?
3. **Availability:** could important code or history become unavailable or be deleted?

## 4. Never commit secrets

Secrets include:
- passwords;
- API keys and access tokens;
- private SSH keys;
- database credentials;
- signing keys and certificates;
- session secrets and recovery codes;
- private service URLs or configuration that grants access.

Do not place secrets in source code, README files, screenshots, issue comments, logs or commit messages.

### 4.1 Environment variables and local configuration

Applications often read sensitive configuration from environment variables or local environment files. A common practice is to keep a local `.env` file out of version control and provide a safe template such as `.env.example`:

```dotenv
DATABASE_URL=replace-with-local-database-url
API_KEY=replace-with-your-own-key
```

The template must contain placeholders, not real credentials. Document which variables are required and how to obtain them securely.

### 4.2 Use .gitignore carefully

Add appropriate local secret files to `.gitignore`. Confirm the file is ignored:

```bash
git check-ignore -v .env
```

If a file was already tracked, adding it to `.gitignore` does not untrack it. If safe and appropriate, remove it from the Git index while retaining the local file:

```bash
git rm --cached .env
```

Review the staged change before committing. This command does not erase the file from earlier commits.

## 5. What to do if a secret is exposed

Treat an exposed credential as compromised, even if the repository was public only briefly or the commit was deleted.

1. Revoke or rotate the exposed credential immediately through the service that issued it.
2. Check logs and account activity for misuse.
3. Notify the repository owner or security contact.
4. Remove the secret from the current files and prevent it from being committed again.
5. Follow the provider's guidance for removing sensitive data from Git history if required.
6. Review forks, caches, logs and other copies; deleting one commit does not guarantee all copies disappear.
7. Document the incident and corrective action without reproducing the secret.

History rewriting can disrupt collaborators and does not replace credential rotation. Coordinate with maintainers before rewriting shared history.

## 6. Access control and least privilege

Give contributors only the access needed for their responsibilities. Review who has access when people join, change roles or leave a project.

Good practices:
- use individual accounts rather than shared credentials;
- enable multi-factor authentication;
- grant the minimum suitable repository role;
- use teams for group access where appropriate;
- review collaborator access periodically;
- protect important branches with appropriate rules;
- remove access promptly when it is no longer required.

Do not ask a teammate to send their password or token. An administrator should grant access through GitHub's permission controls.

## 7. Public and private repositories

Before publishing:
- inspect files and commit history for secrets and personal data;
- check whether the code and assets may legally be shared;
- confirm that screenshots and sample datasets are safe;
- review third-party licenses;
- ensure configuration examples use placeholders.

A private repository is not a substitute for access control or secret management. Anyone with access may be able to copy its contents.

## 8. Licensing and attribution

A license defines permissions and conditions for using, modifying and distributing software. Do not assume public code has an open-source license. Check the repository's `LICENSE` file and third-party dependencies' licenses.

When using external code, assets or documentation:
- follow the license terms;
- retain required notices;
- attribute sources where required;
- do not copy material when permission is absent or unclear.

This module provides general learning guidance, not legal advice.

## 9. Dependency and supply-chain awareness

Projects rely on external packages, libraries and actions. These can introduce vulnerabilities or unexpected changes.

Contributors should:
- use trusted package sources;
- avoid installing unknown scripts without inspection;
- review dependency changes in pull requests;
- update dependencies deliberately;
- read security advisories where relevant;
- avoid committing generated credentials or private package configuration;
- understand what an automation workflow is allowed to access.

Do not blindly approve a dependency update simply because a tool generated it.

## 10. GitHub Actions and automation

GitHub Actions can run tests, builds and deployment workflows. Workflow files live under `.github/workflows/`.

Automation can access repository contents and, when granted, secrets or external services. Review:
- which events trigger a workflow;
- which actions or third-party code are executed;
- what permissions the workflow receives;
- whether secrets are exposed to untrusted pull-request code;
- whether deployment is restricted to trusted branches or environments.

Do not add a workflow that prints secrets or grants broad permissions without a clear need. Follow current GitHub security documentation.

## 11. Branch and review safeguards

For important repositories, consider:
- pull requests before changes reach the default branch;
- required approvals;
- required automated checks;
- restrictions on force-pushing or deleting protected branches;
- clear ownership for sensitive areas;
- documented release and rollback procedures.

The appropriate controls depend on project size and risk. A small learning repository may need simpler rules than a production system, but it should still protect credentials and review changes.

## 12. Responsible collaboration

- Be respectful in issues and code reviews.
- Explain technical disagreements with evidence.
- Report vulnerabilities privately using the project's documented process.
- Do not test systems without authorization.
- Do not upload personal or confidential data for convenience.
- Keep commit and PR descriptions accurate.
- Credit contributions and respect licenses.

## 13. Practical security review

Inspect a disposable training repository and answer:
1. Is there a `.gitignore` file?
2. Are environment templates free of real credentials?
3. Is a license present, and what does it permit?
4. Who has repository access?
5. Are pull requests reviewed?
6. Are workflow permissions reasonable for their purpose?
7. Could README screenshots or logs expose private data?

Do not test secret detection by committing a real credential. Use clearly fake placeholder strings in a disposable repository.

## 14. Knowledge check

1. Why is deleting an exposed secret from the latest file not enough?
2. What is the purpose of least privilege?
3. Does a private repository guarantee confidentiality?
4. What does a license communicate?
5. Why should workflow permissions be limited?
6. What should you do first when a real token is exposed?
7. Why is a code review relevant to security?

## 15. Summary

Secure collaboration requires secret protection, least-privilege access, careful licensing, trusted dependencies, reviewed automation and responsible communication. Rotate exposed credentials immediately; do not rely on deleting a file or rewriting history alone.

## 16. Official documentation

- Keeping your repository secure: https://docs.github.com/en/code-security
- Removing sensitive data from a repository: https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository
- About secret scanning: https://docs.github.com/en/code-security/secret-scanning/introduction/about-secret-scanning
- About dependency review: https://docs.github.com/en/code-security/supply-chain-security/understanding-your-software-supply-chain/about-dependency-review
- Secure use reference for GitHub Actions: https://docs.github.com/en/actions/security-for-github-actions/security-guides/security-hardening-for-github-actions

---

## Continue to the next session

You have completed **02G — Repository Security and Professional Practices**. Continue your learning in [02I — GitHub Account, Profile and Personal Settings](session-02i-github-account-profile-and-personal-settings.md). Review the key concepts and complete the practical exercise in this session before moving on.
