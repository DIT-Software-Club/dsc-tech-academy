# Session 02A — Version Control, Git and GitHub Fundamentals

## 1. Lesson overview

This session explains why developers need version control, what Git does, what GitHub adds and how the main terms fit together. Before typing commands, understand the problem the tools are designed to solve.

## 2. Learning objectives

You should be able to:
- explain version control in your own words;
- identify problems caused by unmanaged file versions;
- compare local, centralized and distributed version control;
- distinguish Git from GitHub;
- describe repositories, commits, branches, remotes and collaboration at a high level.

## 3. The problem: managing change

Imagine editing a project report or source-code file. You save a new version, then change it again. A teammate sends another copy. Soon you may have files named `final`, `final-new`, `final-updated` and `final-really-final`. It becomes difficult to answer:
- Which version is authoritative?
- What exactly changed?
- Who changed it and why?
- Can you return to a working earlier state?
- How can two people work without overwriting each other?

Version control is a system for recording and managing changes to files over time. It gives a project a traceable history and tools for comparing, restoring and combining work.

A folder backup is useful, but it is not automatically version control. A useful version-control record identifies a change, preserves history and supports comparison and collaboration.

## 4. What is version control?

**Version control** is the practice and tooling used to track changes to a set of files. A version control system (VCS) stores a history of changes so that developers can inspect earlier states and coordinate modifications.

### 4.1 Main benefits

1. **History:** inspect what changed over time.
2. **Attribution:** identify the author recorded for a change.
3. **Explanation:** attach a message describing why a change was made.
4. **Comparison:** see differences between versions.
5. **Recovery:** restore or retrieve earlier content when appropriate.
6. **Parallel work:** allow separate lines of work to progress.
7. **Review:** inspect proposed changes before integrating them.
8. **Traceability:** connect code changes to issues, requirements or releases.

Version control does not guarantee that code is correct, secure or backed up. A commit can contain a bug. A remote host can be unavailable. Teams still need tests, reviews, backups and security controls.

## 5. Types of version control systems

### 5.1 Local version control

A local VCS records versions on one computer. It can track history without a network, but sharing and coordinating work across a team require additional mechanisms.

### 5.2 Centralized version control

A centralized VCS uses a central server as the main repository. Users typically connect to that server to obtain and submit changes. Central administration can be straightforward, but the server and network become important dependencies.

### 5.3 Distributed version control

A distributed VCS gives each clone a complete repository history. Git is distributed: a local clone can inspect history and create commits without a continuous connection to GitHub. Network access is needed when synchronizing with a remote repository.

**Important distinction:** distributed does not mean every copy is automatically synchronized. Contributors must deliberately fetch, pull and push changes.

## 6. What is Git?

**Git** is a distributed version control system. It records project history and helps developers manage changes to files.

Git can:
- initialize a repository;
- detect modifications;
- stage selected changes;
- create commits;
- create branches;
- compare and merge histories;
- communicate with remote repositories.

Git is software you install and run locally. It works through commands, graphical tools or integrations in an editor.

## 7. What is GitHub?

**GitHub** is an online platform for hosting Git repositories and coordinating software development. It provides features around repositories, including:
- remote repository hosting;
- pull requests and code review;
- issues and project planning;
- discussions and documentation;
- access permissions and collaboration settings;
- automation through GitHub Actions.

GitHub is not Git itself. Git can work without GitHub, and Git repositories can be hosted on other services or on infrastructure managed by a team.

### 7.1 Git versus GitHub

| Git | GitHub |
|---|---|
| Version control software | Hosting and collaboration platform |
| Runs locally and can work offline | Primarily accessed online |
| Records commits and branches | Hosts remote repositories and collaboration tools |
| Provides commands such as `commit`, `branch`, `merge` | Provides pull requests, issues, reviews and permissions |
| Can connect to many remote hosts | Commonly hosts Git repositories |

**Example:** Git records your local code changes. GitHub hosts a shared copy and lets teammates review a proposed change before it is merged.

## 8. Essential Git terminology

### 8.1 Repository (repo)

A repository is the data structure Git uses to track a project's files and history. A repository contains Git metadata and the committed project history. The working files you see are associated with that repository.

### 8.2 Working tree

The working tree is the checked-out set of project files you currently view and edit. It is where you make changes before recording them in a commit.

### 8.3 Staging area (index)

The staging area is the place where you select changes to include in your next commit. It allows you to commit only some of the modifications in your working tree.

### 8.4 Commit

A commit is a recorded snapshot in the repository history. It has an identifier, author information, a timestamp and a message, and it points to the project state recorded by Git. Commits normally connect to parent commits, forming history.

A commit is not simply a save button. It is a deliberate record of a coherent change.

### 8.5 Branch

A branch is a movable reference to a line of development. Branches let you work on a feature or fix separately from another line of work. A branch is not normally a complete duplicate folder.

### 8.6 HEAD

`HEAD` identifies the commit or branch currently checked out. In ordinary work, HEAD points to the current branch, and that branch points to the latest commit on that line.

### 8.7 Remote

A remote is a named reference to another repository, often hosted online. The common remote name `origin` is a convention, not a special requirement.

### 8.8 Clone

Cloning creates a local repository copy from an existing repository and normally configures a remote reference to its source.

### 8.9 Fetch, pull and push

- **Fetch:** download remote updates and references without automatically integrating them into the current branch.
- **Pull:** fetch and then integrate the relevant remote changes into the current branch (the integration strategy may be merge or rebase, depending on configuration and command).
- **Push:** send local commits to a remote repository, subject to permissions and remote history rules.

### 8.10 Merge

A merge integrates changes from one line of development into another. If Git cannot automatically reconcile overlapping changes, it reports a conflict that needs human resolution.

### 8.11 Tag

A tag is a named reference commonly used to mark an important point in history, such as a release version.

## 9. A simplified mental model

`Working tree → Staging area → Commit → Local history → Remote repository`

1. Edit files in the working tree.
2. Select the changes that belong in the next commit.
3. Record those selected changes as a commit.
4. Repeat to build local history.
5. Push commits to a remote repository when ready to share.

This is a learning model, not every internal detail of Git. Git tracks content and relationships between objects; it does not simply store a full independent copy of every file for every commit.

## 10. A real-world example

A team is building a student event registration application:
- A developer creates the initial repository.
- One contributor works on registration validation in a branch.
- Another contributor works on the event list in a different branch.
- Each contributor commits focused changes.
- They push their branches to GitHub.
- They open pull requests.
- Teammates inspect the proposed changes and tests.
- Approved changes are merged into the shared branch.

The repository history helps the team understand how the application evolved. Pull requests provide a review point; they do not replace testing or communication.

## 11. Common misconceptions

- **“GitHub and Git are the same.”** They are different; Git is the VCS, GitHub is a platform.
- **“A commit uploads my code.”** A commit records local history. Push sends commits to a remote.
- **“A branch is a separate repository.”** A branch is a reference to a line of history inside a repository.
- **“Git always merges everything automatically.”** Some changes conflict and require careful resolution.
- **“If code is on GitHub, it is safe.”** Public exposure, leaked secrets, accidental deletion and weak permissions remain risks.
- **“A commit proves the code works.”** It proves only that a snapshot was recorded; tests and review provide other evidence.

## 12. Knowledge check

1. What problem does version control solve that ordinary file naming does not solve well?
2. Explain one difference between centralized and distributed version control.
3. What is the difference between Git and GitHub?
4. Why is a commit not the same as a push?
5. What role does the staging area play?
6. When might a team use a branch?
7. Does a successful merge prove that the application is correct? Explain.

## 13. Practical exercise

Draw a simple workflow for two contributors working on the same application. Label the local repository, working tree, commits, branches and remote GitHub repository. Add arrows showing where fetch, pull and push occur. Explain in your own words why both contributors should not make unrelated changes directly on the shared default branch.

## 14. Summary

Version control manages change and preserves history. Git is a distributed version control system; GitHub hosts Git repositories and adds collaboration features. Understand the repository, working tree, staging area, commit, branch and remote before relying on commands.

## 15. Official documentation

- Pro Git — About Version Control: https://git-scm.com/book/en/v2/Getting-Started-About-Version-Control
- Pro Git — What is Git?: https://git-scm.com/book/en/v2/Getting-Started-What-is-Git%3F
- Git reference: https://git-scm.com/docs
- GitHub repositories overview: https://docs.github.com/en/repositories

---

## Continue to the next session

You have completed **02A — Version Control, Git and GitHub Fundamentals**. Continue your learning in [02B — Install, Configure and Use Git Locally](session-02b-install-configure-git-locally.md). Review the key concepts and complete the practical exercise in this session before moving on.
