# Session 02K — GitHub Organizations, Teams and Administrative Settings

## 1. Lesson overview

GitHub supports individual accounts and organizations. An organization is a shared account space for teams, repositories, policies and collaboration. It is useful for clubs, companies, open-source communities and institutions that need shared ownership instead of relying on one person's account.

This session explains organization structure, membership, teams, roles, invitations, security policies and governance. Enterprise-level controls are introduced conceptually; they may not be available to every organization or plan. Enterprise administrators manage enterprise-wide settings, which are distinct from organization-owner controls. A learner should not expect to see enterprise settings unless they have access to an eligible enterprise account and the required role.

## 2. Learning objectives

You should be able to:
- distinguish personal accounts, organizations and enterprises;
- explain owners, members, outside collaborators and teams;
- understand organization invitations and membership;
- design a small team structure;
- apply least privilege to repository access;
- explain organization-level security and collaboration policies;
- understand the difference between organization and repository settings.

## 3. Personal account, organization and enterprise

- **Personal account:** represents one individual and owns personal repositories.
- **Organization:** shared space for multiple members, teams and repositories.
- **Enterprise account:** higher-level administrative structure for eligible organizations, with centralized policy and governance capabilities.

An organization is not simply a shared password or a folder under one person's account. Members use their own individual GitHub accounts. Never create a shared login for a club or team.

## 4. Organization membership

An organization can include:
- **Owners:** have broad administrative control over the organization.
- **Members:** participate according to assigned permissions and team membership.
- **Outside collaborators:** people granted access to selected repositories without necessarily becoming full organization members, subject to organization policy.
- **Guests or other specialized roles:** may exist in certain enterprise or product configurations.

Maintain at least two trusted owners where practical to reduce the risk of losing administrative control, but keep the owner group small.

## 5. Teams

Teams group organization members by responsibility and can be granted access to repositories.

Examples:
- `technical-leads`: maintainers or technical coordinators;
- `frontend`: contributors to frontend repositories;
- `backend`: contributors to backend repositories;
- `documentation`: contributors maintaining learning materials.

A small club should begin with only the teams it genuinely needs. Creating many teams too early adds administration without necessarily improving collaboration.

### 5.1 Parent and child teams

Nested teams can represent a hierarchy, depending on the organization's configuration and plan. Use them only when there is a clear access or communication need.

### 5.2 Team maintainers

A team maintainer can manage aspects of team membership and settings without becoming an organization owner. This is an example of delegated administration and least privilege.

### 5.3 Team visibility

Teams may be visible or secret depending on configuration. Understand who can discover and mention a team before choosing its visibility.

## 6. Organization roles and permissions

Organization roles govern organization-level actions. Repository roles govern actions within a particular repository. These are related but not identical.

Organization owners should assign only the authority required. GitHub may provide predefined roles and custom organization roles depending on plan and configuration.

Examples of delegated responsibilities can include:
- **Security manager:** manages eligible organization security policies and alerts.
- **Billing manager:** manages billing and subscription information.
- **GitHub App manager:** manages organization-owned GitHub App registrations where supported.
- **Moderator:** helps manage community interactions where supported.
- **Team maintainer:** manages aspects of a specific team.
- **CI/CD admin:** manages Actions-related administration where this predefined role is available.
- **Repository access roles:** organization-wide read, triage, write, maintain or admin permissions may be assignable where supported.

The exact predefined roles and permissions depend on the GitHub product, plan and current configuration. Custom organization roles are an Enterprise Cloud capability. Consult the current permissions matrix before assigning a role; role names alone are not a substitute for reviewing the actual permissions.

Do not assume that a person with Write access to one repository can change organization settings.

## 7. Inviting members and accepting invitations

A typical invitation process:
1. An authorized owner or administrator opens the organization’s people/members area.
2. They invite the person's exact GitHub username or verified email, according to the available workflow.
3. The invited person checks GitHub notifications and email.
4. The person opens the invitation and accepts it.
5. The owner verifies membership.
6. The person is added to the appropriate team or given repository access.

If an invitation is not visible:
- verify the username carefully;
- check whether the invitation was sent to a username or email;
- check email spam and GitHub notifications;
- inspect pending invitations in the organization;
- confirm the invitation has not expired or been cancelled;
- verify the invited person is signed into the intended GitHub account;
- check organization policy and any seat or domain restrictions.

Never ask a user to share their password to troubleshoot an invitation.

## 8. Organization settings areas

The exact sidebar varies by organization and plan. Common administrative areas may include:

### 8.1 Profile and organization identity
Organization name, display name, description, website, avatar and public profile information. Keep this accurate and suitable for public viewing.

### 8.2 People and access
Members, outside collaborators, pending invitations, teams, roles and repository access. Review membership regularly and remove access when no longer justified.

### 8.3 Repository defaults and policies
Organization owners may define repository creation policies, default permissions, repository visibility restrictions, forking policies and other controls. These policies may limit what individual repository administrators can change.

### 8.4 Authentication and security
Depending on plan and configuration, policies may include:
- requiring two-factor authentication for members;
- SAML single sign-on;
- IP allow lists;
- approved OAuth/GitHub Apps;
- personal access token policies;
- SSH certificate authorities;
- security alert access;
- audit logs and security monitoring.

Do not enable enterprise identity controls without planning and testing. Poorly planned enforcement can remove members who have not completed required authentication.

### 8.5 Member privileges
Organization settings can control whether members may create repositories, invite collaborators, create teams, install applications, or perform other actions. Restrict high-impact actions where the organization needs centralized governance.

### 8.6 Actions and automation policies
Organizations may define which GitHub Actions are allowed, default workflow token permissions, reusable workflow access and other automation controls. A repository workflow may inherit organization restrictions.

### 8.7 Security and code governance
Eligible organizations may configure global Dependabot, code scanning and secret scanning policies. Central policies help maintain consistent safeguards across repositories.

### 8.8 Billing and plans
Organization billing controls depend on ownership and plan. Only authorized billing managers or owners should access payment and subscription information.

## 9. Organization security baseline

For a student club or small development organization:
1. Use individual accounts; never share credentials.
2. Require or strongly encourage 2FA according to the organization's policy and available controls.
3. Keep owners limited to trusted administrators.
4. Give repository access through small, relevant teams.
5. Use least-privilege repository roles.
6. Require pull requests for important shared branches.
7. Review pending invitations and member access periodically.
8. Remove access promptly when a person leaves or changes responsibilities.
9. Enable available dependency and secret security features.
10. Document how to report security incidents and who is responsible.

## 10. Governance and continuity

A sustainable organization should not depend on one person's account or memory.

Document:
- organization ownership and backup owners;
- team purpose and maintainers;
- repository ownership and maintainers;
- permission assignment principles;
- invitation and offboarding procedure;
- branch and review policy;
- security contact and incident process;
- transfer and continuity procedure.

Organization governance is separate from the governance of a specific project or program. Founding an organization does not mean every future project must be controlled by the same team; ownership and responsibility should be explicit.

## 11. Practical exercise

Using a training organization only, or reviewing a demonstration with an authorized administrator:

- [ ] Identify the organization owner(s).
- [ ] Identify members and outside collaborators.
- [ ] Inspect pending invitations without exposing private information.
- [ ] Explain the purpose of each team.
- [ ] Review team maintainers and repository access.
- [ ] Compare organization roles with repository roles.
- [ ] Inspect security and authentication policies.
- [ ] Inspect repository creation and member privileges.
- [ ] Explain Actions restrictions.
- [ ] Write a short offboarding procedure.

Do not create or modify a real organization policy without authorization. If you do not have owner access, document which settings are inaccessible and why; do not attempt to bypass the restriction.

## 12. Knowledge check

1. Why should an organization use individual member accounts instead of a shared login?
2. What is the difference between an organization owner and a repository administrator?
3. Why might a team maintainer be preferable to making someone an organization owner?
4. What should an owner check when an invitation is not visible?
5. Why can enforcing 2FA or SAML without preparation disrupt membership?
6. How does least privilege improve organization security?

## 13. Summary

An organization provides shared ownership, membership, teams, repositories and governance controls. Organization roles, repository roles and team-maintainer responsibilities are distinct. Use individual accounts, small owner groups, team-based access and least privilege. Enterprise-wide controls are separate from organization settings and require the appropriate enterprise role and plan.

## 14. Official documentation

- Organizations: https://docs.github.com/en/organizations
- Organization roles: https://docs.github.com/en/organizations/managing-peoples-access-to-your-organization-with-roles
- Predefined organization role permissions: https://docs.github.com/en/organizations/managing-peoples-access-to-your-organization-with-roles/permissions-of-predefined-organization-roles
- Maintaining organization ownership continuity: https://docs.github.com/en/organizations/collaborating-with-groups-in-organizations/best-practices-for-organizations
- Teams: https://docs.github.com/en/organizations/organizing-members-into-teams
- Organization security: https://docs.github.com/en/organizations/keeping-your-organization-secure
- Organization settings and policies: https://docs.github.com/en/organizations/managing-organization-settings

---

## Continue to the next session

You have completed **02K — GitHub Organizations, Teams and Administrative Settings**. Continue your learning in [02L — The GitHub Platform: Development Tools, Services and Integrations](session-02l-github-platform-features-and-integrations.md). Review the key concepts and complete the practical exercise in this session before moving on.
