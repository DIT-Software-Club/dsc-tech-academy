# Session 02C — GitHub Repositories and Remote Synchronization

## 1. Lesson overview

A local Git repository stores history on your computer. To share work with teammates, you commonly connect it to a remote repository hosted on GitHub. This session explains repository creation, cloning, remotes, authentication and synchronization.

## 2. Learning objectives

You should be able to create or access a GitHub repository, explain public and private visibility, clone a repository, inspect remote configuration, connect a local repository to a remote, and distinguish fetch, pull and push.

## 3. GitHub account and repository

A GitHub account identifies you on the platform. A **repository** is a project space that can contain source files, documentation, history and collaboration records.

A repository may be:
- **Public:** visible to anyone, subject to GitHub's platform rules and the repository's license.
- **Private:** access is limited to people or teams granted permission.

Visibility is not the same as licensing. Publicly visible code is not automatically open source. A license states what others are permitted to do with the code. If no license is provided, do not assume that others have permission to reuse it.

## 4. Create a repository on GitHub

1. Sign in at https://github.com/.
2. Select the option to create a new repository.
3. Enter a concise repository name, such as `student-profile-practice`.
4. Add a short description explaining the purpose.
5. Choose public or private visibility deliberately.
6. If you already have a local repository with files and commits, avoid initializing the remote with another README, license or .gitignore unless you understand how you will reconcile the two histories.
7. Create the repository and copy its HTTPS or SSH URL.

For a first exercise, creating an empty remote avoids unrelated initial commits. In a different workflow, you may create the repository with a README and then clone it.

## 5. Clone an existing repository

Cloning downloads a repository and its history to your computer and normally configures a remote named `origin`.

```bash
git clone https://github.com/OWNER/REPOSITORY.git
cd REPOSITORY
git status
git remote -v
```

Replace `OWNER` and `REPOSITORY` with the actual owner and repository name. The URL above is a pattern, not a real project URL.

Expected results:
- a new local folder is created;
- repository files are present;
- `git status` shows the current branch and working-tree state;
- `git remote -v` displays the fetch and push URL for `origin`.

Cloning is generally the simplest way to begin contributing to an existing team repository.

## 6. Connect an existing local repository to GitHub

If you already initialized and committed a local repository, add the GitHub repository as a remote:

```bash
git remote add origin https://github.com/OWNER/REPOSITORY.git
git remote -v
```

If the local branch is named `main`, push it and set its upstream:

```bash
git push -u origin main
```

The `-u` option sets the upstream tracking relationship so later pushes and pulls can often use shorter commands.

If your branch is not called `main`, inspect it with `git branch --show-current` and use the correct branch name. Do not rename or overwrite an existing branch without understanding the repository's setup.

## 7. Authentication: HTTPS and SSH

GitHub requires authentication for operations that need account permissions, such as pushing to a private repository or writing to a repository.

### 7.1 HTTPS

HTTPS uses a repository URL beginning with `https://`. Git credential managers can securely help store and reuse credentials. When GitHub requires a token, use an approved authentication flow and a suitably scoped token. Do not paste tokens into commands, source code, screenshots or chat.

A GitHub account password is not generally used as a Git HTTPS password. Follow current GitHub authentication guidance.

### 7.2 SSH

SSH uses a URL such as:

```text
git@github.com:OWNER/REPOSITORY.git
```

SSH authentication uses a key pair:
- the private key remains on your device and must be protected;
- the public key can be added to your GitHub account;
- the SSH agent may help manage access to the private key.

Never share your private key. If it is exposed, remove its authorization and generate a replacement.

Official guidance:
- HTTPS: https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/about-authentication-to-github
- SSH: https://docs.github.com/en/authentication/connecting-to-github-with-ssh

## 8. Understand remotes

A remote is a named connection to another Git repository. `origin` is the conventional name for the repository you cloned from or initially connected to.

Inspect remotes:

```bash
git remote -v
git remote show origin
```

Add another remote only when a workflow requires it:

```bash
git remote add upstream https://github.com/ORIGINAL-OWNER/REPOSITORY.git
```

In a fork-based workflow, `origin` often points to your fork and `upstream` points to the original repository. These names are conventions; inspect their URLs rather than assuming.

## 9. Fetch, pull and push in detail

### 9.1 Fetch

```bash
git fetch origin
```

Fetch downloads remote objects and updates remote-tracking references. It does not automatically change your current working files or merge changes into your current branch.

Use fetch when you want to inspect remote progress before integrating it.

### 9.2 Pull

```bash
git pull
```

Pull fetches remote changes and integrates them into the current branch. Depending on configuration and options, integration may use merge or rebase. For beginners, inspect the team's policy before using rebase.

A more explicit form is:

```bash
git pull origin main
```

This requests integration of the remote `main` branch into the current branch. Do not run it blindly if you have uncommitted work or if your team uses a different branch workflow.

### 9.3 Push

```bash
git push
```

Push sends local commits to the configured upstream remote branch. For a first push:

```bash
git push -u origin main
```

Push can be rejected if the remote contains commits you do not have, if you lack permission or if repository rules prevent the update. Read the error and inspect the histories; do not immediately force-push.

### 9.4 Comparison

| Command | Downloads remote updates | Integrates into current branch | Uploads local commits |
|---|---:|---:|---:|
| `git fetch` | Yes | No | No |
| `git pull` | Yes | Yes | No |
| `git push` | No | No | Yes |

## 10. A safe daily synchronization routine

Before starting work:
1. Check `git status` and save or commit your own work.
2. Fetch remote updates.
3. Inspect relevant remote changes and your branch state.
4. Integrate updates according to the team's merge/rebase policy.
5. Begin your task on the correct branch.

After work:
1. Inspect the diff.
2. Run relevant checks.
3. Stage only intended files.
4. Commit with a useful message.
5. Push your branch.
6. Open or update a pull request.

## 11. Common problems

- **Repository not found:** check the owner, repository name, URL, visibility and whether your account has access.
- **Authentication failed:** use GitHub's current HTTPS credential or SSH setup guidance; never share a token or private key.
- **Permission denied:** ask a repository administrator to grant the minimum necessary role. Authentication does not automatically grant write access.
- **Push rejected / non-fast-forward:** the remote branch has history your local branch does not contain. Fetch and inspect before integrating; do not force-push as a first response.
- **Unrelated histories:** local and remote repositories may have been initialized independently. Stop and inspect both histories before choosing a merge strategy.
- **Wrong remote URL:** inspect with `git remote -v`; update only after confirming the correct destination.

## 12. Practical exercise

1. Create an empty public or private training repository on GitHub. Use no real secrets or personal data.
2. Connect your local practice repository using `git remote add origin`.
3. Push your `main` branch.
4. Open the repository page and confirm the README and commit history.
5. Clone the repository into a different folder.
6. Make a small documentation change in the clone, commit and push it.
7. Return to the original folder, run `git fetch` and inspect the remote-tracking update.
8. Explain why fetch did not automatically alter the original working tree.

## 13. Knowledge check

1. What is a remote repository?
2. What is the purpose of `origin`?
3. What does cloning configure for you?
4. Explain fetch versus pull.
5. Why might a push be rejected?
6. What is the difference between repository visibility and a license?
7. How should a private SSH key or access token be handled?

## 14. Summary

GitHub hosts remote Git repositories and provides collaboration features. Cloning creates a local copy. Remotes connect repositories. Fetch downloads updates for inspection, pull integrates updates and push publishes local commits. Authentication and repository permissions are separate concerns.

## 15. Official documentation

- About repositories: https://docs.github.com/en/repositories/creating-and-managing-repositories/about-repositories
- Creating a repository: https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-new-repository
- Cloning a repository: https://docs.github.com/en/repositories/creating-and-managing-repositories/cloning-a-repository
- Connecting to GitHub with SSH: https://docs.github.com/en/authentication/connecting-to-github-with-ssh
- Connecting to GitHub with HTTPS: https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/about-authentication-to-github

---

## Continue to the next session

You have completed **02C — GitHub Repositories and Remote Synchronization**. Continue your learning in [02D — Branching, Merging and Conflict Resolution](session-02d-branching-merging-conflicts.md). Review the key concepts and complete the practical exercise in this session before moving on.
