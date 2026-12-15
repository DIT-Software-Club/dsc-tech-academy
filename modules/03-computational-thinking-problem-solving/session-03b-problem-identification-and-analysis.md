# Session 03B — Problem Identification and Analysis

## 1. Session overview

A problem is not fully understood simply because someone has described a difficulty. Statements such as “registration is slow”, “the system is confusing” or “students cannot get help” describe perceptions or symptoms. Before designing a solution, you must establish what is happening, who is affected, why it matters, what outcome is required and which conditions the solution must respect.

Problem identification determines **what needs to be solved**. Problem analysis builds an evidence-based understanding of its causes, requirements, boundaries and success criteria.

This session develops the analysis stage introduced in Session 03A. It does not teach you to select a programming language or design screens prematurely.

### Prerequisites

- Session 03A — Introduction to Computational Thinking.
- Basic understanding of inputs, processes, outputs and algorithms.

### Learning objectives

By the end, you should be able to:
1. Distinguish a symptom, a root cause and a proposed solution.
2. Identify stakeholders and gather information from them.
3. Write a specific, neutral problem statement.
4. Identify functional and non-functional requirements.
5. Separate facts, assumptions, constraints, dependencies and risks.
6. Define scope, measurable acceptance criteria and requirement priorities.
7. Trace requirements to the evidence or tests that will verify them.

---

## 2. Symptom, root cause and solution are different

Consider: “Students complain that course registration takes too long.”

- **Symptom:** students experience long registration times.
- **Possible causes:** repeated data entry, unclear eligibility rules, slow approval, missing records or an overloaded service point.
- **Possible solution:** redesign the process, clarify policy, improve data quality, automate a repeated check or improve system performance.

Do not assume that the first suggested cause is true. A new application will not solve a policy bottleneck if the delay occurs because approvals are waiting for a department.

### A neutral problem statement

A useful problem statement identifies:
- The affected users or process.
- The observable difficulty.
- The context in which it occurs.
- The impact.
- The evidence currently available.
- What remains unknown.

**Weak:** “The registration system is bad and needs AI.”

**Stronger:** “During the registration period, students report that they cannot determine whether their course requests have been approved. The current process does not provide a consistent status update, causing repeated visits to the academic office. The frequency of this problem and the reasons for delayed decisions must be confirmed through observation and stakeholder interviews.”

The stronger statement does not prescribe a technology and makes uncertainty visible.

---

## 3. Identify stakeholders

A stakeholder is a person, group or organization that affects a process, uses its output, makes decisions about it or is affected by its results.

For course registration, stakeholders may include:

| Stakeholder | Interest or responsibility | Questions to investigate |
|---|---|---|
| Student | Submits requests and needs status information | What information is unclear? |
| Academic officer | Reviews eligibility and records decisions | Which checks take the most time? |
| Department | Defines course requirements and capacity | Who owns each rule? |
| IT support | Maintains systems and resolves technical faults | Which failures occur repeatedly? |
| Institution management | Oversees policy and service quality | Which outcomes must be measured? |

A stakeholder list is not a substitute for speaking to people. It helps you identify whose evidence and approval are needed.

### Information-gathering techniques

1. **Interview:** ask open questions and follow up on specific examples. Useful for understanding reasoning, exceptions and pain points.
2. **Observation:** watch the real process, with permission. Useful for finding steps people may forget to mention.
3. **Questionnaire:** collect comparable responses from many people. Useful for measuring frequency or satisfaction, but poorly worded questions can bias results.
4. **Document review:** examine current forms, policies, reports and process instructions. Useful for identifying official rules and existing commitments.
5. **Existing data analysis:** inspect timestamps, error categories or service volumes where authorized. Useful for establishing patterns, provided the data is reliable and privacy is protected.

Use more than one source when possible. If an interview says a process takes five minutes but timestamp records show a much longer duration, investigate the difference rather than selecting whichever evidence supports your preferred design.

### Interview question examples

Prefer:
- “Please describe the last time you registered for a course.”
- “At which step did you have to wait?”
- “What information did you need but could not find?”
- “What happens when a prerequisite is not satisfied?”

Avoid leading questions such as “Wouldn't an AI chatbot make this much easier?” They steer the stakeholder toward a proposed solution.

---

## 4. Find possible root causes

A root cause is an underlying condition that contributes to a problem. Root-cause analysis helps avoid treating symptoms only.

### 4.1 The Five Whys technique

Ask “why?” repeatedly, using evidence at each step. Five is a guide, not a mandatory number.

Example (hypothetical):

1. **Why** do students revisit the office? They do not know the request status.
2. **Why** is the status unknown? Students receive no consistent notification.
3. **Why** is no notification sent? Decisions are recorded in different places.
4. **Why** are decisions recorded differently? Departments use separate procedures.
5. **Why** are procedures inconsistent? There is no agreed process owner and shared status definition.

A possible underlying issue is process governance, not merely the absence of a notification feature. Validate this explanation with the people and records involved.

### 4.2 Cause-and-effect categories

You can group possible causes under people, process, information, technology, policy and environment. This prevents the analysis from focusing only on software.

### Important caution

A cause-and-effect diagram or Five Whys session generates hypotheses. It does not prove causation. Record the evidence, confidence and unanswered questions for each important conclusion.

---

## 5. Define requirements

A requirement describes a capability, quality or condition that a solution must satisfy.

### 5.1 Functional requirements

Functional requirements describe **what the solution must do**.

Examples:
- The system shall allow an authenticated student to submit a course-registration request.
- The system shall display the current status of each submitted request.
- The system shall prevent submission when a required prerequisite is not satisfied.
- The system shall record the decision and the identity of the authorized reviewer.

A functional requirement should describe observable behaviour, not a vague intention.

### 5.2 Non-functional requirements

Non-functional requirements describe **how well or under what quality constraints** the solution must operate.

Common quality areas include:
- Performance and response time.
- Availability and reliability.
- Security and privacy.
- Accessibility and usability.
- Compatibility.
- Maintainability and recoverability.

Make them measurable where possible.

| Vague requirement | More testable requirement (illustrative target) |
|---|---|
| The page must be fast | Under the agreed test load, 95% of status requests complete within 2 seconds |
| The system must be secure | Only authenticated users can view their own registration records; unauthorized access attempts are denied and logged |
| It must be available | Monthly service availability target is 99.5%, excluding agreed maintenance windows |
| It must be easy to use | In a usability test, at least 8 of 10 representative participants complete the defined task without assistance |

These targets are examples, not universal standards. Real targets must be agreed with stakeholders and supported by operational constraints.

### 5.3 Constraints, assumptions, dependencies and risks

| Concept | Meaning | Example |
|---|---|---|
| Constraint | A condition the solution must obey | Must use the institution's approved student identifiers |
| Assumption | A belief treated as true until verified | Every student has a unique identifier |
| Dependency | Something required from another system, team or process | Course capacity data is supplied by the academic system |
| Risk | An uncertain event that could cause harm or delay | Incorrect legacy records may reject eligible students |

Do not write an assumption as if it were a confirmed fact. Track who will verify it and by when.

---

## 6. Establish scope and boundaries

Scope defines what the current work will and will not address.

For a first course-registration improvement:

**In scope**
- Submit a course request.
- Validate required prerequisites using an approved source.
- Display request status.
- Record reviewer decisions.

**Out of scope**
- Redesign the entire academic curriculum.
- Replace the institution's student-information system.
- Change official prerequisite policy.
- Build a mobile application unless it is separately justified.

Scope prevents uncontrolled expansion. It does not mean ignored issues are unimportant; record them for later phases.

### Define system boundaries

Identify:
- What is inside the solution.
- What remains an external process or system.
- What information crosses the boundary.
- Who is authorized to send or receive it.

A boundary diagram can be as simple as:

```text
Student
  | registration request
  v
[Registration process/system]
  | eligibility query
  v
[Academic records source]
  |
  v
Decision + status to student

Academic officer ---> review decision ---> Registration process/system
```

The diagram is conceptual; it does not imply a particular software architecture.

---

## 7. Write acceptance criteria

Acceptance criteria define observable conditions that must be true for a requirement or feature to be accepted.

A useful pattern is:

**Given** a defined starting condition, **when** an action occurs, **then** an observable result must follow.

Example:

- Given an authenticated student with an eligible course request,
- when the student submits the request,
- then the system records it and displays a unique reference and a “Pending review” status.

Another example:

- Given a student who does not satisfy a required prerequisite,
- when the student submits the request,
- then the request is not accepted and the student receives a clear explanation.

Acceptance criteria should be specific enough that two people can independently decide whether the behaviour passes.

### Measurable outcomes

A project goal such as “make registration better” is not measurable. Possible indicators include:
- Median time from submission to decision.
- Percentage of requests returned because of missing information.
- Percentage of students who can locate their request status without assistance.
- Number of duplicate visits per request.

Define how each metric is measured, its baseline and its target. Do not claim improvement without comparable evidence.

---

## 8. Prioritize requirements

Not every requirement has equal urgency. A simple MoSCoW method groups requirements as:

- **Must have:** essential for the solution to meet its core purpose or comply with a critical rule.
- **Should have:** important, but a workable initial release can exist without it.
- **Could have:** useful improvement if time and resources allow.
- **Won't have now:** explicitly deferred from the current scope.

Example:

| Requirement | Priority | Reason |
|---|---|---|
| Prevent unauthorized access to student records | Must | Privacy and security |
| Display request status | Must | Core problem being addressed |
| Send email notification on status change | Should | Improves communication |
| Offer optional dashboard themes | Could | Not essential to the core process |
| Replace the entire student-information system | Won't have now | Outside current scope |

Priorities must be agreed with stakeholders. A team should not downgrade a legal, security or safety obligation simply to meet a deadline.

---

## 9. Trace requirements to evidence

Traceability links a requirement to its source, implementation decision and verification method.

| ID | Requirement | Source | Acceptance evidence |
|---|---|---|---|
| FR-01 | Student can submit a request | Student interviews and approved process | Successful submission test |
| FR-02 | Student can view request status | Repeated status enquiries | Status visibility test |
| FR-03 | Ineligible request is rejected | Academic policy | Prerequisite rejection test |
| NFR-01 | Status request meets agreed response target | Service-quality requirement | Performance test report |

Traceability helps answer:
- Why does this requirement exist?
- Who requested or approved it?
- How will we know it has been satisfied?
- Which tests must change if the requirement changes?

---

## 10. Worked example — analyze a student-service request process

### Situation

Students submit requests for official letters. Some requests are delayed because forms are incomplete, supporting documents are missing or approval is required from another office.

### Step 1: State the problem neutrally

“Students experience delays in receiving official letters. Incomplete submissions and unclear request status are reported as possible contributors. The frequency and relative impact of each cause must be confirmed by reviewing requests and speaking with students and service staff.”

### Step 2: Identify stakeholders

Students, service-desk staff, approving officers, records staff and institutional management.

### Step 3: Gather evidence

- Observe how a request is received and checked.
- Interview students about unclear instructions.
- Review the official document checklist.
- Examine authorized request records to measure common rejection reasons and processing time.

### Step 4: Separate facts from assumptions

| Statement | Classification | How to handle it |
|---|---|---|
| The official form requires a student ID | Fact if confirmed by policy | Cite the policy |
| Most delays are caused by missing documents | Hypothesis until measured | Analyze request records |
| Every request needs approval | Assumption until verified | Ask the process owner |
| The service desk operates only on weekdays | Constraint if officially confirmed | Include in process rules |

### Step 5: Define sample requirements

- FR-01: The requester can view the required information and document checklist before submission.
- FR-02: The service desk can mark a request as received, incomplete, under review, approved or rejected.
- FR-03: The requester can view the current status and any required action.
- NFR-01: Only authorized staff can view or change request records.
- NFR-02: The agreed status page response-time target is measurable under a documented test load.

### Step 6: Define acceptance criteria

A request missing a mandatory document must be marked incomplete and identify the missing document. It must not be presented as approved. A complete request must receive a reference number and a defined initial status.

### Step 7: Record unanswered questions

- Which letter types require approval?
- What is the official processing-time target?
- Which records system is authoritative?
- How should duplicate requests be handled?
- What is the retention policy for submitted documents?

These questions are not minor details. They may change the process design.

---

## 11. Common analysis mistakes

1. **Treating a proposed feature as the problem.** Ask what user difficulty or operational outcome justifies it.
2. **Interviewing only one stakeholder group.** Different groups see different parts of a process.
3. **Leading questions.** Ask for recent real examples rather than agreement with your preferred idea.
4. **Vague requirements.** Replace “fast”, “simple” and “secure” with observable criteria.
5. **Confusing assumptions with facts.** Label uncertainty and plan how to resolve it.
6. **Ignoring negative scenarios.** Define what happens when information is missing, access is denied or a dependency fails.
7. **Expanding scope silently.** Record what is included, excluded and deferred.
8. **No acceptance evidence.** Every important requirement needs a way to verify it.

---

## 12. Practical exercises

### Foundation — analyze a familiar problem

Choose a campus service such as course registration, borrowing equipment or requesting a letter.

1. Write a neutral problem statement.
2. Identify at least four stakeholders.
3. List three symptoms and two possible causes.
4. Identify five functional requirements.
5. Identify two non-functional requirements.

**Self-check:** Your problem statement should not prescribe a framework, app or programming language. Your requirements should describe observable behaviour or quality.

### Intermediate — build a requirements baseline

For an event-registration process:

1. Identify stakeholders and choose two information-gathering techniques.
2. Write six functional and four non-functional requirements.
3. Define at least three constraints, two assumptions and two dependencies.
4. Define what is in scope and out of scope.
5. Write acceptance criteria for three requirements.
6. Prioritize requirements using MoSCoW.
7. Create a traceability table linking each requirement to its source and verification evidence.

**Self-check:** A tester should be able to determine whether each acceptance criterion passes without guessing what “good” means.

### Advanced — investigate competing needs

A campus help desk wants to prioritize requests. Students want fast responses, staff want complete information, and management wants fair and auditable decisions.

1. Write the problem statement and identify conflicting stakeholder needs.
2. Design interview questions that do not lead participants.
3. Identify at least three possible root causes and the evidence needed to test them.
4. Define a transparent prioritization requirement without inventing policy.
5. Identify privacy, fairness and misuse risks.
6. Write measurable acceptance criteria and a traceability matrix.
7. Explain which decisions require approval from a policy owner.

**Self-check:** Your design must not silently equate urgency with the loudest requester or expose private information to unauthorized people.

---

## 13. Knowledge check

1. What is the difference between a symptom and a root cause?
2. Why should interviews be combined with other evidence?
3. What makes a non-functional requirement testable?
4. Distinguish a constraint from an assumption.
5. Why must scope include exclusions?
6. What is an acceptance criterion?
7. How does traceability help when a requirement changes?

### Answer guidance

1. A symptom is an observable effect; a root cause is an underlying condition that contributes to it.
2. Each evidence source has limitations. Combining sources helps confirm or challenge findings.
3. It defines a measurable or observable quality under stated conditions.
4. A constraint is a condition the solution must obey; an assumption is something treated as true until verified.
5. Exclusions prevent misunderstanding and uncontrolled scope growth.
6. It is an observable condition used to decide whether a requirement has been satisfied.
7. It identifies affected design decisions and tests, reducing the chance that changes leave requirements or verification incomplete.

---

## 14. Session summary

Good problem analysis replaces vague claims with evidence, explicit requirements and measurable outcomes. Identify stakeholders, investigate causes, define functional and non-functional requirements, record assumptions and constraints, establish scope, prioritize work and connect requirements to acceptance evidence.

Do not confuse confidence with evidence. An assumption that has not been verified remains an assumption.

### Key terms

| Term | Meaning |
|---|---|
| Stakeholder | A person or group affected by or involved in a process |
| Root cause | An underlying condition contributing to a problem |
| Functional requirement | A capability or behaviour the solution must provide |
| Non-functional requirement | A quality or operating constraint |
| Constraint | A condition the solution must obey |
| Assumption | An unverified condition treated as true for current analysis |
| Dependency | An external input, service, decision or resource required |
| Acceptance criterion | An observable condition for accepting a requirement |
| Traceability | Linking requirements to sources, decisions and verification |

## 15. Further learning

- [NASA Systems Engineering Handbook](https://www.nasa.gov/reference/systems-engineering-handbook/): systems thinking, requirements and verification concepts.
- [IIBA — Business Analysis](https://www.iiba.org/): business-analysis practices and terminology.
- [ISTQB](https://www.istqb.org/): testing concepts that help turn requirements into verifiable tests.

## 16. Continue learning

**Next session:** [Session 03C — Problem Decomposition](session-03c-problem-decomposition.md).

[Return to Module 03 overview](README.md).
