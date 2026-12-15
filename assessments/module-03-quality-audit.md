# Module 03 — Content and Quality Audit

**Repository:** `DIT-Software-Club/dsc-tech-academy`  
**Branch:** `main`  
**Scope:** Module 03 overview, Sessions 03A–03J, practical lab, assignment, assessment rubric and Student Grading example.  
**Audit type:** Content, consistency, repository-link and focused example verification.

## 1. Overall result

Module 03 has a coherent learning progression from problem understanding to algorithm design and validation. Its ten-session sequence is appropriate for the intended beginner-to-intermediate pathway and builds on the introductory algorithm concepts from Module 01 without making programming-language implementation the central focus.

The supporting lab, assignment, rubric and runnable example are present. Several alignment and input-validation improvements were identified and applied during this audit.

**Status:** Content and assessment alignment improved; focused Python tests passed. This is not a claim that every external reference, rendered diagram or repository document has undergone a complete automated quality scan.

## 2. Scope reviewed

- Module 03 overview and learning outcomes.
- Sessions 03A–03J.
- Module 03 Practical Lab.
- Module 03 Assignment.
- Module 03 Assessment Rubric.
- Student Grading example README, implementation and unit tests.
- Relative Markdown links in the Module 03 overview, lab and assignment.
- Session-to-session navigation.

## 3. Session-level review

| Session | Audit focus | Quality observations |
|---|---|---|
| 03A — Introduction to Computational Thinking | Four practices, coding distinction, end-to-end reasoning | Strong foundation and worked learning progression. |
| 03B — Problem Identification and Analysis | Stakeholders, evidence, requirements, constraints and root causes | Supports structured problem definition and measurable requirements. |
| 03C — Problem Decomposition | Component boundaries, responsibilities, contracts and dependencies | Develops decomposition beyond a simple feature list. |
| 03D — Pattern Recognition | Repetition, reusable rules, exceptions and misleading similarities | Connects patterns to algorithmic reasoning and business processes. |
| 03E — Abstraction and Generalization | Purpose-specific models, included/excluded details and over-generalization | Emphasizes that abstractions must preserve information relevant to the problem. |
| 03F — Algorithm Design Techniques | Sequence, selection, iteration, correctness and algorithm choice | Provides the bridge from analyzed requirements to precise algorithms. |
| 03G — Flowcharts and Pseudocode in Practice | Standard symbols, branches, loops, nested decisions and consistency | Reinforces communication and cross-checking of two algorithm representations. |
| 03H — Trace Tables and Dry Runs | State changes, nested loops, collections and first incorrect step | Provides a practical method for manually inspecting algorithm behaviour. |
| 03I — Test-Case Design and Logical Validation | Requirements-based tests, boundaries, decision tables and risk | Connects expected outcomes to requirements and failure conditions. |
| 03J — Integrated Problem-Solving Project | End-to-end project artefacts, worked example, review and defence | Integrates the complete Module 03 workflow in one assessed project. |

Across the ten sessions, the standard learning pattern includes objectives, concept explanations, worked examples, practical tasks or project work, common mistakes or review guidance, knowledge checks or reflection, and navigation to the next learning stage. Session 03J is intentionally project-centred rather than a conventional exercise session.

## 4. Issues found and corrections applied

### 4.1 Inconsistent minimum evidence for project completion

**Finding:** Session 03J asked for three dry-run scenarios and at least eight test cases, while the formal assignment required two trace tables and at least twelve tests. The lab checklist also used a different minimum trace count.

**Correction:**
- Session 03J retains three traces: normal, boundary and invalid/exceptional.
- Session 03J now requires at least twelve test cases.
- Assignment now requires at least three trace tables.
- Lab checklist now asks for at least three trace tables.

The formal minimum evidence is therefore consistent across the project, lab and assignment.

### 4.2 Assessment weighting mismatch

**Finding:** Session 03J's suggested assessment breakdown did not match the published assignment and rubric.

**Correction:** Session 03J now uses the same 100-mark structure:
- Problem analysis — 20.
- Computational thinking: decomposition, patterns, abstraction and dependencies — 20.
- Algorithm design and representations — 20.
- Dry runs and testing — 25.
- Communication and reflection — 15.

The assignment and rubric retain corresponding 20/20/20/25/15 category weights.

### 4.3 Non-finite numeric input in Student Grading example

**Finding:** Python's `float()` accepts special numeric strings such as `nan` and `inf`. A NaN value does not compare as less than zero or greater than 100, so the earlier range check could incorrectly classify it as a valid score.

**Correction:**
- Added `math.isfinite(score)` validation.
- Added automated tests for `nan` and `inf`.
- Updated the example README and sample test data to explain the rule.

This keeps the example's stated rule—only finite numeric scores in the inclusive 0–100 range are valid—consistent with its implementation.

## 5. Verification performed

| Check | Result |
|---|---|
| Module 03 overview lists Sessions 03A–03J | Verified |
| Session files 03A–03J exist on `main` | Verified |
| Session next-session navigation 03A–03I | Verified in the session review |
| Module 03 overview relative Markdown links | 14 checked; all targets found |
| Practical Lab assignment link | Target found |
| Assignment rubric link | Target found |
| Practical Lab, Assignment, Rubric and example files | Present |
| Assessment weights across project, assignment and rubric | Aligned after correction |
| Python Student Grading unit tests | 11 passed |
| NaN and infinity validation | Covered by tests and passed |

The Python test run used the implementation and test content corresponding to the updated repository files. All 11 unit tests passed.

## 6. Remaining limitations and recommended follow-up

1. External reference URLs were not comprehensively checked for availability or content changes.
2. No full Markdown linter or site-rendering build was run in this audit.
3. ASCII/text flowchart illustrations should be reviewed in the actual GitHub Markdown rendering and, where a formal diagram is required, learners should draw the standard shapes using a diagramming tool.
4. The repository currently has no `.github/workflows` directory; automated CI enforcement for Markdown links and Python tests was not established by this audit.
5. Module 04 materials are not yet present in the modules directory. Session 03J therefore points to the next roadmap topic rather than a non-existent session file.

## 7. Recommended quality gates before publishing future modules

- Run the Python example tests from the repository directory.
- Check relative Markdown links on every change.
- Keep assessment criteria and mark allocations synchronized across session instructions, assignment and rubric.
- Require each test case to have a requirement reference and expected outcome.
- Review diagrams in GitHub's rendered Markdown, not only in raw source.
- Distinguish designed test cases from tests that have actually been executed.
- Keep fictional examples clearly labelled and avoid presenting them as institutional policies.

## 8. Conclusion

Module 03's learning structure and supporting assessment artefacts are coherent after the corrections above. The focused Python example verification passed all 11 tests. Remaining work is primarily repository-wide automation and external-reference/rendering verification, rather than a known blocker in the Module 03 learning sequence.
