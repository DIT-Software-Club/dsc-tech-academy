# Session 02L — The GitHub Platform: Development Tools, Services and Integrations

## 1. Lesson overview

GitHub is more than a website for storing source code. It provides collaboration, planning, automation, publishing, development environments, package hosting, security capabilities and integration interfaces. This session introduces the wider platform so learners can recognize each service, understand when it is useful and avoid enabling tools without understanding their permissions, cost or operational impact.

Not every service is available to every account, repository or plan. Some features depend on organization policy, region, billing, repository visibility or current product availability. Treat the official documentation as the authority for current eligibility and limits.

## 2. Learning objectives

You should be able to:
- identify the major parts of the GitHub platform;
- choose an appropriate GitHub feature for a project need;
- explain the purpose and limitations of Gists, Discussions, Projects, Wiki, Pages, Releases and Packages;
- explain GitHub Actions and Codespaces at a high level;
- distinguish GitHub Apps, OAuth Apps, webhooks, APIs and the GitHub CLI;
- identify security, privacy, cost and permission considerations before enabling an integration.

## 3. GitHub repository as the collaboration centre

A repository is often the centre of a software project. It can connect:
- source code and documentation;
- branches, commits, tags and releases;
- issues and pull requests;
- discussions and project planning;
- automated workflows and checks;
- security alerts and dependency information;
- deployments, packages and external integrations.

The repository is not necessarily the whole product. Production databases, cloud infrastructure, user accounts, runtime secrets and deployed services may exist outside GitHub.

## 4. GitHub Gists

A **Gist** is a way to share snippets or small collections of files.

Common uses:
- share a short code example;
- publish a configuration sample;
- demonstrate a command or small script;
- collaborate on a focused snippet.

Gists can be public or secret/unlisted depending on the available option. A secret Gist is not equivalent to a private repository: anyone who obtains its URL may be able to view it. Never use Gists to store passwords, API keys, private keys, recovery codes or confidential data.

Use a repository when the work needs structured history, collaboration rules, project documentation or long-term maintenance.

## 5. GitHub Discussions

Discussions provide a community conversation space associated with a repository or organization where enabled.

Useful categories can include:
- announcements;
- questions and answers;
- ideas and feature proposals;
- general community conversation;
- show and tell.

An issue tracks actionable work or a defect. A discussion is generally suited to open-ended conversation, questions or community feedback. A discussion can sometimes be converted into an issue when a concrete task emerges.

Write clear titles, keep conversation respectful and never publish confidential information.

## 6. GitHub Projects

Projects help teams organize and track work across issues and pull requests. Depending on current functionality and plan, views may include:
- table;
- board;
- roadmap;
- custom fields;
- filters and grouping;
- built-in or configured automation.

Example workflow:
1. Capture work as issues.
2. Add issues and pull requests to a project.
3. Define a small set of statuses.
4. Assign owners and priorities where appropriate.
5. Review progress and blocked work.
6. Close or archive completed work according to the team's process.

A Project is not automatically a complete project-management methodology. The team still needs clear goals, acceptance criteria, ownership and communication.

## 7. Repository Wiki and documentation

A Wiki can host supporting documentation separate from the main source tree. It may be useful for knowledge pages, guides or frequently updated reference material.

A repository's `README.md`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md` and architecture documents are often better when they should be versioned and reviewed alongside code.

Choose one authoritative location for each important instruction. Avoid maintaining conflicting copies in README, Wiki and external documents.

## 8. GitHub Pages

GitHub Pages publishes static websites from supported repository content or workflows.

Common uses:
- project documentation;
- personal or organization websites;
- course material;
- static portfolios and demos.

Concepts to understand:
- source branch/folder or Actions workflow;
- build output;
- custom domain;
- DNS configuration;
- HTTPS;
- public exposure of published content.

Pages is for static publishing and does not by itself provide a general-purpose backend, database or private application server. Do not publish secrets or private course records in a Pages source.

## 9. Releases, tags and versioning

A Git tag identifies a specific point in repository history. A release is a published version record that can include notes and downloadable assets.

A release process may include:
1. decide what changes belong in the version;
2. verify the target commit;
3. create a version tag;
4. write release notes;
5. attach appropriate build artifacts if needed;
6. publish the release;
7. communicate known issues and upgrade notes.

Semantic Versioning is a convention often written as MAJOR.MINOR.PATCH, but teams should adopt it only when it matches their compatibility and release policy. A tag alone does not prove that a build was tested.

## 10. GitHub Packages

GitHub Packages can host supported package types and container images. It can be used to publish and consume artifacts alongside source repositories.

Important concepts:
- package registry and supported ecosystem;
- package version;
- package visibility;
- access permissions;
- authentication for publishing and consuming;
- workflow integration;
- retention and billing limits.

Do not publish private libraries or container images publicly by mistake. Use narrowly scoped credentials and follow the package ecosystem's naming and versioning conventions.

## 11. GitHub Actions and CI/CD

GitHub Actions automates tasks using workflow files, commonly stored in `.github/workflows/`.

Typical use cases:
- run tests when a pull request is opened;
- lint and format code;
- build an application;
- publish documentation;
- create release artifacts;
- deploy to an approved environment.

Core concepts:
- **workflow:** the automation definition;
- **event/trigger:** what starts the workflow;
- **job:** a group of steps executed on a runner;
- **step:** an action or shell command;
- **runner:** the machine/environment executing a job;
- **action:** a reusable automation component;
- **artifact:** output retained or shared by a workflow;
- **secret/variable:** configuration provided to the workflow;
- **environment:** deployment target with optional protection rules.

A successful workflow means its configured steps completed; it does not prove the whole application is correct or secure. Review workflow code and permissions carefully, especially for contributions from forks.

## 12. GitHub Codespaces

Codespaces provides cloud-hosted development environments configured for supported repositories.

Potential benefits:
- consistent development setup;
- reduced local installation requirements;
- onboarding with a configured environment;
- access from supported browsers or editors.

Understand:
- machine type and resource allocation;
- startup configuration and dev container files;
- network and secret access;
- environment lifecycle and stopping/deleting unused instances;
- usage limits and billing.

Do not store credentials in a repository's dev container configuration. Treat a Codespace as a development environment with access to whatever credentials and resources are configured for it.

## 13. GitHub Marketplace

The Marketplace provides integrations and reusable tools such as GitHub Apps and Actions.

Before installing:
1. verify publisher identity and reputation;
2. inspect requested permissions;
3. check whether access can be limited to selected repositories;
4. read pricing and usage terms;
5. understand data sent to the provider;
6. review maintenance status and support;
7. remove the integration when no longer needed.

A popular Marketplace listing is not automatically safe or appropriate for every project.

## 14. GitHub Apps, OAuth Apps and webhooks

These are different integration mechanisms.

### 14.1 GitHub Apps

A GitHub App can be installed on an account or organization and granted specific permissions to selected repositories. It can act on behalf of the app installation and, in supported flows, users.

Use GitHub Apps when an integration needs explicit, granular permissions and installation-based access.

### 14.2 OAuth Apps

OAuth Apps use delegated authorization so an application can access permitted data on behalf of a user. The user reviews and authorizes requested scopes. Avoid granting broad scopes without a real requirement.

### 14.3 Webhooks

Webhooks send event payloads to an external HTTP endpoint. The receiver should validate webhook signatures, handle retries safely, protect the endpoint and avoid logging sensitive payload data unnecessarily.

### 14.4 Developer settings and app registration

Developers who build integrations may have a personal or organization developer settings area for registering OAuth Apps, GitHub Apps, managing app credentials, permissions, callback URLs, webhooks and private keys.

App registration is different from installing an app. Registration defines the integration; installation or authorization grants it access. Protect client secrets and private keys, rotate exposed credentials and request only the minimum permissions.

Never create an integration or authorize it against a real organization without approval from its owner.

## 15. GitHub REST API and GraphQL API

APIs allow software to interact with GitHub programmatically.

- **REST API:** resource-oriented HTTP endpoints, commonly using methods such as GET, POST, PATCH and DELETE.
- **GraphQL API:** allows clients to request selected fields through a query and perform supported mutations.

API concepts:
- authentication and authorization;
- token scopes and fine-grained permissions;
- rate limits and abuse limits;
- pagination;
- HTTP status codes and error handling;
- API versioning;
- webhook events;
- secure secret storage.

Use the official API documentation. Do not hardcode tokens in source code or client-side applications. Avoid assuming that a request succeeded merely because the HTTP connection worked; inspect status codes and response bodies.

## 16. GitHub CLI

The GitHub CLI command is `gh`. It allows users to work with GitHub from a terminal.

Common workflows include:
- authenticate to GitHub;
- inspect repositories;
- create or view issues;
- create, inspect and review pull requests;
- view workflow runs;
- manage releases and other supported resources.

Git and GitHub CLI are complementary:
- `git` manages local version-control operations and communicates with Git remotes;
- `gh` interacts with GitHub platform features such as pull requests and issues.

Learn the web interface and underlying concepts before relying on CLI shortcuts. Check the official CLI manual for current commands and authentication behaviour.

## 17. GitHub Sponsors and community support

GitHub Sponsors supports eligible open-source maintainers and contributors through sponsorship features. Availability, eligibility and payment details depend on the current program and location. It is not a required feature for learning Git or contributing to a repository.

Do not publish payment or personal information in repository issues or public discussions.

## 18. Choosing the right feature

| Need | Suitable GitHub feature |
|---|---|
| Track source-code history | Git repository |
| Propose and review a change | Pull request |
| Track a defect or task | Issue |
| Open-ended community conversation | Discussion |
| Plan and visualize work | Projects |
| Share a small snippet | Gist |
| Host project documentation website | Pages |
| Publish a version | Tag and Release |
| Host packages or container images | Packages |
| Run tests/builds/deployments | Actions |
| Provide a cloud development environment | Codespaces |
| Extend GitHub with an integration | GitHub App, OAuth App or webhook |
| Automate GitHub platform operations | REST API, GraphQL API or GitHub CLI |

## 19. Platform selection and security exercise

Choose a fictional student software project. Identify which GitHub features it needs now, which it may need later and which it does not need.

For every selected feature, explain:
- the problem it solves;
- who will use or administer it;
- what permissions or data it needs;
- any cost, usage or plan limitation to check;
- the security or privacy risk;
- how the team will verify that it works.

Avoid enabling every feature just because it exists. Good engineering uses the smallest set of tools that satisfies the real requirement.

## 20. Knowledge check

1. When is an Issue more appropriate than a Discussion?
2. Why is a secret Gist not equivalent to a private repository?
3. What is the difference between a Git tag and a GitHub Release?
4. What are a workflow, job, step and runner in GitHub Actions?
5. Why should a workflow's token permissions be limited?
6. How do GitHub Apps differ from OAuth Apps and webhooks?
7. What should you review before installing a Marketplace integration?
8. Why is GitHub Pages not a general-purpose backend hosting service?
9. When might the GitHub CLI be useful alongside Git?

## 21. Summary

GitHub provides planning, documentation, publishing, automation, development environments, package hosting and integration capabilities around Git repositories. Select services based on a real project need, then assess access permissions, data exposure, cost, maintenance and operational risk. A successful workflow or installed integration does not by itself prove that the application is correct or secure.

## 22. Official documentation

- GitHub Docs: https://docs.github.com/
- GitHub Skills: https://skills.github.com/
- GitHub CLI: https://cli.github.com/manual/
- GitHub REST API: https://docs.github.com/en/rest
- GitHub GraphQL API: https://docs.github.com/en/graphql
- GitHub Marketplace: https://github.com/marketplace
- GitHub Actions: https://docs.github.com/en/actions
- GitHub Codespaces: https://docs.github.com/en/codespaces
- GitHub Pages: https://docs.github.com/en/pages
- GitHub Packages: https://docs.github.com/en/packages

---

## Continue to the next session

You have completed **02L — The GitHub Platform: Development Tools, Services and Integrations**. Continue your learning in [02H — Integrated Collaborative Practical](session-02h-integrated-collaborative-practical.md). Review the key concepts and complete the practical exercise in this session before moving on.
