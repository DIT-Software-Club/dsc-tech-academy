# Session 02I — GitHub Account, Profile and Personal Settings

## 1. Lesson overview

GitHub is both a developer platform and an account-based service. Your personal account controls how you identify yourself, sign in, receive notifications, authorize applications and access repositories. Incorrect settings can cause account compromise, missed collaboration requests, accidental data exposure or loss of access.

This session explains the major areas of personal GitHub settings. GitHub changes its interface periodically, and some controls depend on account type, organization policy, region or plan. Treat the labels below as concepts and navigation guidance; if a menu has moved, search the current GitHub Docs for the setting name.

## 2. Learning objectives

You should be able to:
- explain the difference between a GitHub username, display name, public profile and commit identity;
- configure profile information without exposing unnecessary personal data;
- secure sign-in with two-factor authentication and recovery methods;
- understand emails, SSH/GPG keys, passkeys, sessions and authorized applications;
- configure notifications and privacy-related preferences;
- identify personal settings that affect collaboration;
- review account access and respond to suspicious activity.

## 3. Understand the account settings model

GitHub has different settings scopes:

1. **Personal account settings:** apply to your own GitHub account.
2. **Repository settings:** apply to one repository and are generally managed by repository administrators.
3. **Organization settings:** apply to an organization and are managed by organization owners or delegated roles.
4. **Enterprise settings:** apply across an enterprise account and are managed by enterprise administrators.

A personal account setting does not automatically configure a repository or organization. Likewise, a repository administrator cannot necessarily change your personal account settings.

To open personal settings, sign in to GitHub, select your profile picture in the top-right area, then choose **Settings**. The exact layout can change.

## 4. Profile settings

Your profile is a public-facing representation of your developer identity.

### 4.1 Username

A username is your unique GitHub handle, commonly used in profile URLs and mentions, for example `https://github.com/your-username`.

Consider:
- choose a professional, readable handle;
- avoid impersonating another person or organization;
- understand that changing a username can affect profile links, repository URLs and integrations;
- update references and verify redirects after a change.

A username is not the same as your legal name or email address.

### 4.2 Display name

Your display name is the name shown on your profile. It can be different from your username. Use a name or professional identity that you are comfortable showing publicly.

### 4.3 Profile picture / avatar

An avatar helps collaborators recognize your account. Use an image you have permission to use. Do not use another person's identity or an organization's logo in a misleading way.

### 4.4 Bio

A bio is a short description of your interests, role or areas of work. Keep it accurate and avoid publishing private information.

### 4.5 Profile README

GitHub can display a special profile README when you create a public repository whose name exactly matches your username and add a `README.md` at its root. This is useful for a concise introduction, skills, selected projects and contact links.

A profile README is public content. Do not include private phone numbers, access tokens, internal project details or sensitive personal data.

### 4.6 Website, social links and location

Add only links and location information you intentionally want to make public. Check that linked sites are safe and that you control the destination. A location field can reveal more than intended; it is optional.

### 4.7 Achievements, contributions and activity

GitHub may display contribution activity, achievements and public repository participation. These features are not a complete measure of engineering skill. Private contribution visibility can be controlled separately where the platform provides that option; enabling a contribution graph display does not make private repository code public.

## 5. Account access and sign-in

### 5.1 Password

Use a unique, strong password stored in a reputable password manager. Do not reuse your university, email or other service password. GitHub may support passwordless methods and passkeys depending on account and device support.

Git operations over HTTPS generally use supported credential or token-based authentication rather than your normal account password.

### 5.2 Two-factor authentication (2FA)

2FA adds a second proof of identity after the password. Supported methods may include an authenticator app, security key/passkey or other methods offered by GitHub.

Recommended practice:
1. Enable 2FA.
2. Prefer a phishing-resistant passkey or security key where practical; an authenticator app is also a strong option.
3. Save recovery codes in a secure password manager or another protected offline location.
4. Register a backup method if available.
5. Test that you can sign in using your recovery plan.

Never share a one-time code or recovery code with another person. GitHub support will not need you to disclose your password or 2FA code.

### 5.3 Passkeys and security keys

A passkey uses cryptographic credentials managed by a supported device or password manager. A hardware security key is a physical authenticator. These methods can provide strong phishing resistance. Protect the device and maintain recovery options.

### 5.4 Sessions and devices

Review active sessions or devices periodically. Sign out sessions you do not recognize or no longer use. If you suspect compromise:
- change the password from a trusted device;
- revoke suspicious sessions;
- review 2FA methods and recovery codes;
- revoke unknown personal access tokens and OAuth/GitHub App authorizations;
- inspect SSH keys and deploy keys;
- review recent account and repository activity;
- notify organization/repository owners if shared resources may be affected.

### 5.5 Email addresses

Email addresses can be used for notifications, account recovery and commit attribution. Verify addresses you use. Understand the difference between:
- primary email address;
- verified secondary addresses;
- notification email preferences;
- the email recorded in Git commit metadata.

You may use a GitHub-provided noreply address to avoid exposing a personal email in public commits. Configure Git's commit email to match the privacy choice you intend. Changing the email on your GitHub account does not automatically rewrite old commits.

## 6. SSH and GPG keys

### 6.1 SSH keys

SSH keys authenticate Git operations and other supported connections. A key pair contains:
- **private key:** stays on your computer and must never be uploaded or shared;
- **public key:** can be added to GitHub.

Use a passphrase for the private key where appropriate. Remove old or compromised public keys from account settings. A key added to your personal account is different from a repository deploy key.

### 6.2 GPG or other commit-signing keys

Commit signing allows GitHub and other tools to verify that a commit was signed by a key associated with an identity. Signing supports provenance and trust, but does not prove that the code is safe or correct. Protect private signing keys and verify the signing setup before relying on it.

## 7. Personal access tokens and developer access

A personal access token (PAT) is a credential that can grant API or Git access within its configured scope and permissions.

Important principles:
- prefer fine-grained tokens where suitable;
- grant only required repository and permission scopes;
- set an expiration;
- store tokens in a secret manager;
- never commit or paste a token into public issues or chat;
- revoke tokens that are unused, exposed or no longer needed;
- understand organization approval policies.

A token is not the same as your password, SSH key or GitHub App installation.

## 8. Authorized applications and integrations

Review the applications authorized to access your account. These may include OAuth apps and GitHub Apps.

Before authorizing an app:
1. Confirm the publisher and purpose.
2. Read requested permissions.
3. Ask whether the app truly needs access to all repositories or only selected repositories.
4. Avoid granting organization administration permissions without a clear reason.
5. Review and revoke access when the integration is no longer used.

A connected application may continue to access data until its authorization or installation is revoked.

## 9. Notifications

GitHub can notify you about issues, pull requests, discussions, releases, security alerts and repository activity.

Understand these concepts:
- **Watching:** controls which repository events you receive notifications about.
- **Participating / @mentioned:** activity involving you may generate notifications.
- **Email notifications:** messages sent to a configured email address.
- **Web notifications / inbox:** notifications shown inside GitHub.
- **Subscriptions:** ways to follow a particular issue or discussion.

Configure notifications so that important reviews, mentions and security alerts are not lost among low-value updates. Do not disable all notifications without another monitoring plan.

## 10. Appearance, accessibility and preferences

Depending on current GitHub UI, personal preferences may include:
- light, dark or system appearance;
- interface accessibility options;
- language or regional preferences;
- default branch and repository display preferences;
- contribution graph privacy;
- notification preferences;
- editor and diff preferences.

Choose settings that improve readability and accessibility. Appearance settings are personal and do not change how a repository behaves for teammates.

## 11. Billing, plans and usage

Personal account settings may include billing, plans, usage, payment methods or subscription information. Available features and limits vary by plan and may change over time. Before enabling paid features, review current pricing, usage limits and whether the feature is needed. Never enter payment details on a page reached through an untrusted link.

## 12. Account security review exercise

Open your own GitHub account settings and make a private checklist. Do not submit secrets or screenshots that reveal them.

- [ ] Username and public profile are intentional.
- [ ] Public email exposure has been reviewed.
- [ ] Primary email is verified and recoverable.
- [ ] Strong unique password or passkey is configured.
- [ ] 2FA is enabled where available.
- [ ] Recovery method is safely stored.
- [ ] Unknown sessions have been removed.
- [ ] SSH keys are recognized and current.
- [ ] GPG/signing keys are recognized, if used.
- [ ] PATs have minimal scope and expiry.
- [ ] Authorized applications are recognized.
- [ ] Notification preferences include important activity.
- [ ] Public profile contains no private information.

## 13. Common mistakes

- Confusing Git's `user.name` and `user.email` with GitHub sign-in credentials.
- Publishing a personal email unintentionally through commits.
- Saving recovery codes in a public repository.
- Sharing a private SSH key instead of the public key.
- Granting an integration access to every repository without checking its need.
- Assuming a private repository prevents account compromise.
- Ignoring unfamiliar sessions or authorization grants.

## 14. Knowledge check

1. What is the difference between a username and a commit email?
2. Why should 2FA recovery codes be stored securely?
3. What is the difference between an SSH private key and public key?
4. Why should an application receive only the permissions it needs?
5. Does changing your GitHub email rewrite the author email in old commits?
6. What steps would you take after noticing an unfamiliar active session?

## 15. Summary

Your GitHub account represents your individual identity and controls sign-in, profile information, notifications and access credentials. Keep public profile details intentional, protect private keys and tokens, enable strong authentication with secure recovery, and review sessions and application authorizations. Git commit identity is metadata and is separate from account authentication.

## 16. Official documentation

- Account settings: https://docs.github.com/en/account-and-profile
- Securing your account: https://docs.github.com/en/authentication/keeping-your-account-and-data-secure
- SSH authentication: https://docs.github.com/en/authentication/connecting-to-github-with-ssh
- Personal access tokens: https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens
- Notifications: https://docs.github.com/en/account-and-profile/managing-subscriptions-and-notifications-on-github

---

## Continue to the next session

You have completed **02I — GitHub Account, Profile and Personal Settings**. Continue your learning in [02J — GitHub Repository Settings, Governance and Protection](session-02j-github-repository-settings-and-governance.md). Review the key concepts and complete the practical exercise in this session before moving on.
