# Session 03B — Problem Identification and Analysis

## 1. Lesson overview
A solution is useful only when it addresses the correct problem. Real requests are often incomplete: people describe symptoms, suggest a feature or disagree about what success means. This session separates symptoms from causes, defines problem boundaries and records requirements before algorithm design.

## 2. Learning objectives
You should be able to write a clear problem statement, identify stakeholders, distinguish symptoms from proposed solutions, identify inputs/processes/outputs, record constraints and assumptions, and create testable requirements.

## 3. Understand before proposing a solution
Example request: “We need an app because students wait too long to receive library books.” This contains a proposed solution and a claimed symptom. It does not explain when delay occurs, which step causes it, how long students wait, whether books are unavailable or records inaccurate, or whether an app addresses the cause. Investigate through observations, interviews and process evidence. Do not present an unverified statement as fact.

## 4. Write a problem statement
A useful statement identifies who experiences the problem, what happens, where/when it happens, why it matters, what evidence supports the claim and what outcome should improve.

Example: “Library users cannot reliably tell whether a requested book is available before visiting the counter. This can lead to unnecessary visits and repeated enquiries. The library needs a reliable way to communicate current availability and request status.”

This describes a need without prescribing an app, website or database.

## 5. Stakeholders
A stakeholder is a person or group affected by, interested in or able to influence a system. For a library process, students want accurate availability; librarians need reliable records; administrators may need reports and policy enforcement; IT support needs maintainability and security. Record conflicting priorities rather than silently choosing one perspective.

## 6. Inputs, processes, outputs and feedback
- Input: information or resources entering the process.
- Process: rules and actions applied.
- Output: result produced.
- Feedback: information used to correct or improve the process.

| Element | Library example |
|---|---|
| Inputs | Student ID, account status, requested book, copy availability |
| Process | Find record, verify account, check copy |
| Output | Approved, rejected with reason, or staff review |
| Feedback | Correct record or resolve availability issue |

IPO is a starting model, not a complete architecture. Actors, stored data, external services, errors and security may also matter.

## 7. Requirements
A functional requirement describes what the system must do. Examples: allow an authorized librarian to record a loan; show whether a copy is available; prevent a second active loan of the same copy.

A non-functional requirement describes a quality or constraint: availability information is updated within an agreed time; only authorized staff can change loan records; interface works on supported screens.

Avoid vague words such as fast, easy or secure without measurable acceptance criteria.

## 8. Constraints, assumptions and dependencies
- Constraint: a limit that must be respected, such as policy, budget or supported device.
- Assumption: something treated as true for planning but not confirmed.
- Dependency: something the solution relies on, such as an identity service or network.

Record them separately. “Every student has a unique institutional identifier” is an assumption until verified.

## 9. Scope and acceptance criteria
Scope states what the current solution will and will not address. Example first release: search catalogue, display copy availability and opening hours. Exclude fines payment and inter-library lending.

An acceptance criterion makes a requirement testable: Given an event has no remaining places, when a valid registration is submitted, then no confirmed registration is created and the outcome is explained.

## 10. Worked analysis: event registration
Ask who organizes events, what information is required, whether duplicate registration is allowed, whether there is a capacity limit, what happens when full, whether confirmation is required and who may view participant data.

Possible requirements:
- FR-01: A participant can submit registration with required fields.
- FR-02: The system validates required fields.
- FR-03: The system rejects confirmed registration after capacity is reached.
- FR-04: An authorized organizer can view registration status.
- NFR-01: Only authorized organizers can access the full participant list.

## 11. Guided exercise
Analyze an online shopping checkout. Produce a technology-neutral problem statement, three stakeholder groups, IPO analysis, five functional requirements, three non-functional requirements, three constraints, two assumptions, two dependencies and in-scope/out-of-scope lists. Mark items requiring confirmation. Do not invent tax rates, payment policies or delivery promises.

## 12. Knowledge check
1. Difference between symptom and root cause?
2. Why avoid prescribing technology in a problem statement?
3. Give one functional and one non-functional requirement.
4. How does an assumption differ from a constraint?
5. What makes an acceptance criterion testable?

## 13. Summary
Problem analysis establishes what needs to change and why. A clear problem statement, stakeholder analysis, IPO model, requirements, constraints, assumptions, dependencies and scope provide a foundation for algorithm design.

**Next:** [Session 03C — Problem Decomposition](session-03c-problem-decomposition.md).
