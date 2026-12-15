# Session 03J — Integrated Problem-Solving Project

## 1. Session overview

This session brings together the methods from Module 03. You will select a real-world problem, investigate it, define requirements, decompose the work, identify patterns, build an abstraction, design an algorithm, represent it with pseudocode and a flowchart, trace its behaviour and validate it with test cases.

The purpose is to demonstrate a defensible problem-solving process, not to write the largest amount of code. Your work should show how evidence and requirements lead to a model and how the model leads to a testable solution.

This project is language-independent. You may use diagrams, tables and pseudocode. Programming implementation belongs to the later programming module unless a separate task explicitly requests it.

### Prerequisites
- Sessions 03A–03I.
- Ability to explain the four computational-thinking practices.
- Ability to create algorithms, flowcharts, trace tables and test cases.

### Learning objectives
By the end, you should be able to:
1. Select and scope a manageable problem.
2. Document stakeholders, evidence, requirements and assumptions.
3. Decompose the problem and map dependencies.
4. Build a purpose-specific abstraction.
5. Design and represent a complete algorithm.
6. Trace the algorithm and validate normal, boundary and exceptional cases.
7. Present and defend design decisions and limitations.

---

## 2. Project rules

- Select a real problem that can be investigated ethically and safely.
- Do not collect personal or sensitive information unless you have a legitimate reason and appropriate authorization.
- Do not invent stakeholder interviews, measurements or test results. Label hypothetical data clearly.
- State assumptions and confirm important policies with their owners.
- Keep the scope achievable. A small, complete and well-validated solution is stronger than a large, vague proposal.
- Every important requirement must have a way to verify it.
- Explain limitations honestly.

## 3. Choose a project

Choose one of the following or propose an equivalent problem.

### Option A — Student grading summary
Design a process that validates marks and calculates a summary according to a clearly stated illustrative grading rule.

### Option B — Library borrowing eligibility
Design a process that checks borrower eligibility, book status and borrowing rules before recording a loan.

### Option C — Event registration
Design a process that validates a participant, checks event status and capacity, prevents duplicate registration and communicates the result.

### Option D — Equipment loan request
Design a process for requesting equipment, checking eligibility and availability, obtaining required approval and recording handover.

Choose a problem with:
- Clearly identifiable users or stakeholders.
- Inputs and outputs that can be described.
- At least three meaningful rules or constraints.
- At least one exceptional or failure scenario.
- A result that can be tested.

---

## 4. Project workflow and required deliverables

### Deliverable 1 — Problem proposal

Record:
- Project title.
- Problem context.
- Affected stakeholders.
- Observable problem and its impact.
- Evidence gathered or evidence still needed.
- Desired outcome.
- Initial scope and exclusions.

Problem statement template:

| Prompt | Your response |
|---|---|
| Who experiences the problem? | |
| What happens? | |
| Where or when does it happen? | |
| What is the impact? | |
| What evidence supports the statement? | |
| What remains uncertain? | |
| What outcome is desired? | |

A proposal is acceptable when another person can understand the problem without needing you to explain what the title means.

### Deliverable 2 — Requirements and constraints

Document:
- Functional requirements.
- Non-functional requirements where relevant.
- Business or operational rules.
- Constraints.
- Assumptions.
- Dependencies.
- Risks.
- Acceptance criteria.

Example requirement format:

| ID | Requirement | Priority | Acceptance evidence |
|---|---|---|---|
| FR-01 | A participant can submit a registration request | Must | Valid submission test |
| FR-02 | Duplicate confirmed registration is prevented | Must | Duplicate request test |
| NFR-01 | Only authorized users can view private registration records | Must | Access-control test |

Do not copy this example blindly. Adapt requirements to your selected problem.

### Deliverable 3 — Stakeholder and process analysis

Include:
- Stakeholder list and responsibilities.
- Information-gathering method.
- Current process or current-state description.
- Identified pain points and possible causes.
- Root-cause hypotheses and supporting evidence.
- Desired future outcome.

If you cannot access real stakeholders, state that the analysis is hypothetical and list the questions that must be confirmed before real implementation.

### Deliverable 4 — Decomposition and dependencies

Create:
1. A hierarchical or functional breakdown.
2. A list of components or process responsibilities.
3. Inputs and outputs for each major component.
4. Preconditions and postconditions where useful.
5. Failure cases.
6. A dependency diagram.
7. A short explanation of how responsibilities avoid unnecessary overlap.

Example structure:

    Event Registration
    |
    +-- Identify participant
    +-- Validate eligibility
    +-- Check event status and capacity
    +-- Check duplicate registration
    +-- Record registration
    +-- Send confirmation or rejection

Your own breakdown must reflect your project's real rules.

### Deliverable 5 — Pattern recognition and abstraction

Explain:
- At least two repeated patterns.
- Which rules can be shared.
- Which cases are exceptions.
- The entities, attributes and relationships in your model.
- Which details are included and why.
- Which details are excluded and why.
- Assumptions and limitations of the abstraction.

A model diagram or entity table is acceptable. Do not confuse a conceptual model with a finished database design.

### Deliverable 6 — Algorithm design

Provide:
- Inputs and outputs.
- Preconditions and postconditions.
- Main algorithm.
- Decisions and loops.
- Invalid and exceptional paths.
- Termination conditions.
- Any important transaction or consistency concerns.

The algorithm must be sufficiently precise that another person can follow it without guessing what “process request” means.

### Deliverable 7 — Pseudocode and flowchart

Submit:
- Readable pseudocode for the complete main workflow.
- A flowchart using standard symbols.
- Clearly labelled decision branches.
- Defined subprocesses if the flowchart is too large.
- Evidence that both representations describe the same logic.

Do not use a decorative diagram that omits important branches.

### Deliverable 8 — Trace tables and dry runs

Prepare at least three traces:
1. A normal successful case.
2. A boundary case.
3. An invalid or exceptional case.

For each trace, show:
- Input.
- Relevant variable values.
- Decision outcomes.
- Loop iterations where applicable.
- Final output.
- Whether the output matches the expected result.

### Deliverable 9 — Test-case matrix

Create a test matrix with at least 12 meaningful test cases, matching the formal assignment requirement. Include:
- Normal valid input.
- Lower or upper boundary.
- Just outside a boundary.
- Missing or malformed input.
- A rule violation.
- A duplicate or repeated request where relevant.
- A dependency failure where relevant.
- An authorization or privacy case where relevant.

Example structure:

| Test ID | Requirement ID | Input / precondition | Expected result | Reason |
|---|---|---|---|---|
| TC-01 | FR-01 | Valid participant and open event | Registration accepted | Normal case |
| TC-02 | FR-02 | Participant already registered | Duplicate rejected | Duplicate case |
| TC-03 | FR-03 | Event at capacity | Reject or apply approved waiting-list rule | Boundary case |

State expected outcomes before execution. If no implementation exists, these are designed test cases, not executed test results.

### Deliverable 10 — Evaluation and reflection

Discuss:
- Which requirements are covered?
- Which test cases pass in your manual trace?
- What assumptions remain unverified?
- What limitations remain?
- What could fail in real operation?
- What should be improved before implementation?
- What did you learn about the problem-solving process?

---

## 5. Worked project example — event registration

This is an illustrative demonstration of the expected reasoning and deliverable quality. It is not a claim about a real institution's event policy.

### 5.1 Problem statement

A student organization receives event registrations through informal messages. Organizers have difficulty determining the confirmed participant count, identifying duplicate requests and communicating whether a place is available.

The desired outcome is a consistent process for validating requests, preventing duplicate confirmed registrations, recording outcomes and communicating status.

### 5.2 Stakeholders

| Stakeholder | Interest |
|---|---|
| Participant | Wants to register and know the outcome |
| Event organizer | Needs accurate participant records |
| Event administrator | Manages capacity and event status |
| Venue coordinator | Needs a reliable attendance estimate |

### 5.3 Requirements

- FR-01: A participant can submit a request for an open event.
- FR-02: The process checks whether the participant is eligible under the event rules.
- FR-03: A participant cannot hold duplicate confirmed registrations for the same event.
- FR-04: The process checks capacity before confirming registration.
- FR-05: The participant receives a clear result and reference.
- NFR-01: Private participant details are visible only to authorized roles.
- NFR-02: Registration outcomes are recorded consistently.

### 5.4 Decomposition

    Registration workflow
    |
    +-- Identify participant
    +-- Retrieve event
    +-- Check event status and deadline
    +-- Check participant eligibility
    +-- Check duplicate registration
    +-- Check capacity
    +-- Record confirmed registration
    +-- Communicate outcome

### 5.5 Abstraction

Relevant entities:
- Participant: participant ID and eligibility status.
- Event: event ID, status, deadline and capacity.
- Registration: registration ID, participant ID, event ID and status.

Excluded from this eligibility model: profile theme, unrelated personal preferences and venue decoration. Those details do not affect the registration decision. A real service may need additional fields for accessibility, safeguarding or operational purposes.

### 5.6 Main algorithm

    RECEIVE participant_id, event_id

    FIND participant
    IF participant does not exist
        DISPLAY "Participant not found"
        STOP
    END IF

    FIND event
    IF event does not exist OR event is not open
        DISPLAY "Event is not accepting registrations"
        STOP
    END IF

    IF participant is not eligible
        DISPLAY "Participant is not eligible"
        STOP
    END IF

    IF confirmed registration already exists
        DISPLAY "Already registered"
        STOP
    END IF

    IF confirmed registration count >= event capacity
        DISPLAY "Event is full"
        STOP
    END IF

    CREATE confirmed registration
    DISPLAY registration reference

A production system must also handle two requests arriving at nearly the same time. Checking capacity and then recording a registration must be protected against concurrent updates; otherwise, the event could exceed capacity. This is an important limitation to document before implementation.

### 5.7 Trace examples

| Scenario | Key checks | Expected result |
|---|---|---|
| Existing eligible participant, open event, no duplicate, space available | All checks pass | Confirm registration |
| Participant does not exist | Participant lookup fails | Reject |
| Event closed | Event status check fails | Reject |
| Duplicate confirmed registration | Duplicate check succeeds | Reject duplicate |
| Event at capacity | Capacity condition is true | Reject or apply an approved waiting-list policy |

### 5.8 Test matrix sample

| ID | Scenario | Expected result |
|---|---|---|
| TC-01 | Valid participant and open event with space | Confirm |
| TC-02 | Unknown participant | Reject |
| TC-03 | Unknown event | Reject |
| TC-04 | Closed event | Reject |
| TC-05 | Ineligible participant | Reject |
| TC-06 | Duplicate confirmed registration | Reject duplicate |
| TC-07 | Event exactly at capacity | Apply full-event rule |
| TC-08 | Two simultaneous final-place requests | No over-capacity confirmation |

This example demonstrates the structure of a project. Your project must use its own verified requirements and rules.

---

## 6. Presentation and technical defence

Prepare a concise presentation that explains the reasoning, not only the final diagram.

Recommended order:
1. Problem and its importance.
2. Stakeholders and evidence.
3. Requirements and scope.
4. Decomposition and model.
5. Algorithm and representations.
6. Trace and test evidence.
7. Limitations, risks and next steps.

Be prepared to answer:
- Why did you choose this problem?
- Which evidence supports the problem statement?
- Which assumptions remain unverified?
- Why did you divide the process this way?
- Which information did you exclude from the model and why?
- What happens when an important condition fails?
- How did you select your test cases?
- What are the most important limitations?
- What would need to change before a real implementation?

If you cannot justify a decision, identify it as an open question rather than inventing a justification.

## 7. Peer review checklist

Review another project using these questions:

- [ ] Is the problem statement specific and neutral?
- [ ] Are stakeholders identified?
- [ ] Are facts separated from assumptions?
- [ ] Are requirements observable and testable?
- [ ] Is the scope clear?
- [ ] Does each component have a clear responsibility?
- [ ] Are dependencies visible?
- [ ] Does the abstraction preserve important rules?
- [ ] Are exceptions included?
- [ ] Is the algorithm finite and unambiguous?
- [ ] Do pseudocode and flowchart agree?
- [ ] Are trace tables accurate?
- [ ] Do tests cover normal, boundary and negative cases?
- [ ] Are limitations and risks stated honestly?

Give actionable feedback: identify the exact section, explain the issue and suggest what evidence or change would improve it.

## 8. Project completion checklist

- [ ] Proposal and problem statement completed.
- [ ] Stakeholders and evidence documented.
- [ ] Functional and non-functional requirements defined.
- [ ] Constraints, assumptions, dependencies and risks recorded.
- [ ] Scope and exclusions defined.
- [ ] Decomposition and dependency diagram completed.
- [ ] Patterns, abstraction and generalization explained.
- [ ] Main algorithm written and reviewed.
- [ ] Pseudocode completed.
- [ ] Standard flowchart completed.
- [ ] Three dry runs completed.
- [ ] At least eight test cases designed.
- [ ] Requirement-to-test traceability documented.
- [ ] Limitations and future improvements explained.
- [ ] Presentation and peer review completed.

## 9. Assessment guidance

The project is assessed using the same 100-mark structure as the published assignment and rubric:

| Area | Marks |
|---|---:|
| Problem analysis: problem statement, stakeholders, IPO, requirements, scope and constraints | 20 |
| Computational thinking: decomposition, patterns, abstraction and dependencies | 20 |
| Algorithm design: preconditions, postconditions, pseudocode, flowchart and termination | 20 |
| Dry runs and testing: at least three traces, at least 12 test cases and requirement traceability | 25 |
| Communication and reflection: report, design justification, limitations and risks | 15 |
| **Total** | **100** |

Quality matters more than document length. A concise, evidence-based and complete solution should score better than a long document containing vague or unsupported claims.

## 10. Reflection

Write a short reflection answering:
1. Which part of the problem was initially misunderstood?
2. Which assumption changed after analysis?
3. Which exception most influenced the algorithm?
4. Which test revealed a weakness or confirmed a rule?
5. What would you investigate before implementation?
6. How did decomposition and abstraction make the problem easier to reason about?

## 11. Module completion and next learning stage

You have completed the Module 03 learning sequence when you can explain and demonstrate the full path:

**Problem → Evidence → Requirements → Decomposition → Patterns → Abstraction → Algorithm → Pseudocode/Flowchart → Dry Run → Test Cases → Evaluation.**

The next roadmap topic is **Module 04 — Programming Fundamentals**. It will focus on expressing well-defined algorithms in executable code, using variables, data types, operators, control flow, functions, collections, input/output, debugging and automated tests.

Before starting implementation, make sure your project algorithm is clear enough that code is an expression of an understood solution—not a substitute for understanding the problem.

[Return to Module 03 overview](README.md).
