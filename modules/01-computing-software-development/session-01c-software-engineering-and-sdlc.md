# Session 01C — Software Engineering and the Software Development Life Cycle

**Module:** 01 — Introduction to Computing & Software Development  
**Level:** Beginner  
**Prerequisites:** Sessions 01A and 01B

---

## 1. Session overview

Writing a program is only one part of delivering useful software. Real software must solve a real problem, meet user and organizational needs, protect information, work reliably and remain maintainable.

In this lesson, you will study software engineering, stakeholders, requirements, quality attributes, software design, the Software Development Life Cycle (SDLC), development approaches, testing, deployment, maintenance and teamwork.

## 2. Learning objectives

By the end of this lesson, you should be able to:

1. Explain software engineering and distinguish it from programming.
2. Identify stakeholders and describe why their needs matter.
3. Distinguish functional and non-functional requirements.
4. Write clear and testable requirements.
5. Explain major software quality attributes.
6. Describe the main activities in the SDLC.
7. Compare sequential, iterative, incremental and Agile approaches.
8. Distinguish verification from validation.
9. Explain major levels and types of software testing.
10. Identify security and privacy concerns throughout software development.
11. Describe common software team roles and their collaboration.

---

## 3. Key terminology

| Term | Meaning |
|---|---|
| Software engineering | A systematic, disciplined and measurable approach to developing, operating and maintaining software. |
| Stakeholder | A person or organization that affects, uses, funds, operates or is affected by a system. |
| Requirement | A documented need, capability, constraint or condition that a system must satisfy. |
| Functional requirement | A statement of what the system must do. |
| Non-functional requirement | A quality or constraint requirement describing how well or under what conditions a system operates. |
| SDLC | Software Development Life Cycle; activities involved in planning, building, testing, releasing and maintaining software. |
| Design | A description of how a solution is structured and how its parts work together. |
| Testing | Evaluating software to find defects and provide evidence about its behaviour. |
| Verification | Checking whether work products satisfy specified requirements. |
| Validation | Checking whether the resulting system meets real user needs and intended use. |
| Deployment | Making a software version available in its target environment. |
| Maintenance | Correcting, adapting and improving software after delivery. |
| Technical debt | Future cost or difficulty caused by shortcuts or design decisions that make later changes harder. |

---

## 4. What is software engineering?

### 4.1 Definition

**Software engineering** is a systematic, disciplined and measurable approach to the development, operation and maintenance of software.

It applies engineering principles to software so that solutions are not only made to run, but are also suitable for their intended users and constraints.

### 4.2 Why software engineering is needed

A small personal script may be written and used by one person. A public banking, health, education or transport system may involve:
- Many users and different access levels.
- Sensitive data.
- Multiple developers and teams.
- Complex integrations.
- Legal and operational requirements.
- Reliability and availability expectations.
- Long-term maintenance.

Without an engineering approach, a system can become difficult to understand, insecure, unreliable or expensive to change.

### 4.3 Programming versus software engineering

| Programming | Software engineering |
|---|---|
| Focuses on expressing instructions in code. | Covers the broader process of delivering and maintaining software. |
| Includes implementing algorithms and features. | Includes problem discovery, requirements, design, implementation, testing, release and maintenance. |
| Can be performed on a small isolated task. | Considers users, stakeholders, constraints, risks and system-wide quality. |
| Code correctness is important. | Code correctness is one part of overall product quality. |

Programming is an important software engineering activity, but the two terms are not interchangeable.

### 4.4 Example

Suppose a club wants a platform for event registration.

Programming tasks may include writing the registration form and saving records.

Software engineering also asks:
- Who is allowed to register?
- What happens when a user submits twice?
- How are personal details protected?
- Can organizers export attendance?
- What happens when the network fails?
- How will the system be tested and maintained?
- What evidence shows that it solves the club's problem?

---

## 5. Stakeholders and user needs

### 5.1 What is a stakeholder?

A **stakeholder** is anyone who affects, uses, funds, operates or is affected by a system.

Examples for a student portal:
- Students.
- Lecturers.
- Academic administrators.
- ICT support staff.
- University management.
- Service providers.
- Regulators or auditors, where relevant.

### 5.2 Why identify stakeholders?

Different stakeholders may have different needs. Students may want a clear way to view results, while administrators need controlled ways to manage records. Security staff may require access logs and strong authorization.

Ignoring a stakeholder can produce a system that works technically but fails operationally.

### 5.3 Stakeholder analysis exercise

Choose a student portal and complete:

| Stakeholder | Main goal | Possible concern |
|---|---|---|
| Student | View personal academic information | Privacy and availability |
| Lecturer | Submit and manage course results | Accuracy and authorized access |
| Administrator | Manage academic records | Auditability and data integrity |
| ICT support | Keep the service operational | Monitoring and maintainability |

Add at least two more stakeholders and explain their needs.

---

## 6. Requirements engineering

Requirements describe what a system must do and the conditions it must satisfy.

### 6.1 Functional requirements

A **functional requirement** specifies a capability or behaviour the system must provide.

Examples:
- A learner can sign in using an approved account.
- An administrator can create a course.
- A student can view their own published results.
- The system records the date and time of a successful registration.

A useful functional requirement identifies an actor, action and expected outcome.

### 6.2 Non-functional requirements

A **non-functional requirement** specifies a quality attribute, constraint or operating condition.

Examples:
- The system must protect private student records from unauthorized access.
- The interface must support keyboard navigation.
- The service must meet an agreed response-time target under a defined workload.
- Backups must follow an approved retention and recovery policy.

Non-functional requirements should be measurable where possible.

### 6.3 Constraints

A **constraint** limits the solution or its delivery.

Examples:
- The system must use an institution-approved hosting environment.
- The project must comply with applicable privacy rules.
- The solution must work with supported browsers.
- The project has a defined budget or delivery boundary.

### 6.4 How to write a testable requirement

Vague statement:

> The system should be easy and fast.

Problems:
- “Easy” is not defined.
- “Fast” has no measurement.
- The user, task, device and operating conditions are unknown.

A better requirement is agreed with stakeholders and specifies:
- Who performs the task.
- What action is performed.
- Under what conditions.
- What outcome is expected.
- How success will be measured.

Example structure:

> When an authenticated student opens the results page, the system shall display only the results associated with that student's account.

This is more testable because the actor, condition and expected behaviour are clear.

For performance, do not invent a number. Agree on a target, workload, measurement point and environment with the relevant stakeholders.

### 6.5 From a stakeholder need to a testable requirement

A stakeholder usually describes a goal or problem, not a complete technical specification. Requirements engineering turns that need into behaviour that can be discussed, designed and checked.

**Scenario:** A student wants to register for a club event and receive confirmation.

**Step 1 — Record the stakeholder need**

> As a student, I want to register for an event so that the organizer knows I plan to attend.

This is a user-story format. It communicates a user, a desired capability and a reason. It is not yet a complete specification.

**Step 2 — Define observable acceptance criteria**

- The student must be signed in before registering.
- The event must be open for registration.
- A student cannot create a duplicate active registration for the same event.
- A successful registration must be recorded and confirmed to the student.
- A failed registration must show a useful message and must not be presented as successful.

These criteria describe behaviour that can be tested. Real systems may need additional rules, such as capacity limits, cancellation and waiting lists.

**Step 3 — Write a requirement**

> When an authenticated student submits a valid registration for an event that is open and has available capacity, the system shall create one active registration associated with that student and event, and display a confirmation.

This requirement is more precise because it identifies the actor, conditions, action and expected result.

**Step 4 — Link the requirement to tests**

| Requirement ID | Test ID | Test scenario | Expected result |
|---|---|---|---|
| REG-F-01 | REG-T-01 | Signed-in student registers for an open event with capacity. | One active registration is created and confirmation is displayed. |
| REG-F-01 | REG-T-02 | Student submits the same registration again. | A duplicate active registration is not created. |
| REG-F-01 | REG-T-03 | Student attempts registration while signed out. | Registration is denied and sign-in is requested. |
| REG-F-01 | REG-T-04 | Event is closed or has no remaining capacity. | Registration is rejected with a clear explanation. |

This relationship is called **requirements traceability**: you can follow a stakeholder need into requirements, design decisions, implementation work and verification evidence.

**Important:** These are example rules for learning. Confirm actual policies with stakeholders before using them in a real product.

### 6.6 Requirement quality checklist

A good requirement should be:
- Clear and unambiguous.
- Necessary.
- Consistent with other requirements.
- Feasible.
- Testable or verifiable.
- Traceable to a stakeholder need.
- Specific about relevant constraints.

### 6.7 Exercise

Rewrite these vague statements into testable requirements:
1. “The application must be secure.”
2. “The system must be user-friendly.”
3. “Reports should load quickly.”
4. “Only authorized people can edit records.”

State any assumptions you need to clarify before a requirement can be finalized.

---

## 7. Software quality attributes

Quality attributes describe important characteristics of a software system.

### 7.1 Reliability

**Meaning:** The system performs its required functions consistently under stated conditions.

Example: a registration service should not silently lose valid submissions.

Ways to improve reliability include testing, error handling, monitoring, backups and recovery planning.

### 7.2 Availability

**Meaning:** The system is accessible and operational when users need it.

Availability can be affected by server failures, network outages, maintenance and dependency failures.

### 7.3 Performance

**Meaning:** How efficiently the system responds and uses resources under a defined workload.

Performance may include response time, throughput, CPU use, memory use and scalability.

“Fast” is not a sufficient requirement without a measurable context.

### 7.4 Security

**Meaning:** Protecting systems and information against unauthorized access, misuse, modification, disruption or disclosure.

Security includes authentication, authorization, secure configuration, input validation, cryptographic protections, monitoring and incident response.

### 7.5 Usability

**Meaning:** How effectively and efficiently intended users can use the system and how satisfactory the experience is.

A usable system uses understandable labels, consistent interaction and helpful error messages.

### 7.6 Accessibility

**Meaning:** Designing software so people with different abilities can perceive, understand, navigate and interact with it.

Examples include keyboard access, sufficient contrast, text alternatives for meaningful images and support for assistive technologies.

### 7.7 Maintainability

**Meaning:** How easily software can be understood, corrected, tested and changed.

Readable code, modular design, automated tests and useful documentation support maintainability.

### 7.8 Scalability

**Meaning:** The ability of a system to handle growth in workload, data or users while meeting required service levels.

Scalability may require architectural, database, infrastructure and operational changes.

### 7.9 Quality trade-offs

Improving one attribute can affect another. For example, adding complex security checks may affect performance if poorly designed. A system must balance quality attributes according to actual requirements and risks.

**Exercise:** Choose three quality attributes for a mobile-money application. Explain why each matters and propose one way to evaluate it.

---

## 8. Software Development Life Cycle (SDLC)

### 8.1 Definition

The **Software Development Life Cycle (SDLC)** is a structured way to organize the activities involved in creating, releasing, operating and maintaining software.

Different organizations use different lifecycle models. The stages below are a useful general view, not a mandatory one-size-fits-all sequence.

### 8.2 Stage 1 — Planning and problem discovery

**Purpose:** Understand the problem, intended users, objectives, scope, constraints and feasibility.

Typical activities:
1. Identify the problem or opportunity.
2. Identify stakeholders.
3. Define objectives and success measures.
4. Establish initial scope and constraints.
5. Identify risks and dependencies.
6. Evaluate technical, operational and financial feasibility.

**Deliverables may include:** problem statement, initial scope, stakeholder list, feasibility notes and project plan.

### 8.3 Stage 2 — Requirements analysis

**Purpose:** Understand and document what users and stakeholders need.

Typical activities:
1. Gather information through interviews, observation, workshops or existing documents.
2. Identify functional requirements.
3. Identify quality requirements and constraints.
4. Resolve conflicting needs.
5. Prioritize requirements.
6. Define acceptance criteria.

**Deliverables may include:** requirements specification, user stories, use cases and acceptance criteria.

### 8.4 Stage 3 — Design

**Purpose:** Plan how the system will satisfy its requirements.

Design may cover:
- Architecture and component responsibilities.
- User interface and user experience.
- Database and data models.
- API contracts and integrations.
- Security boundaries and access control.
- Error handling and operational concerns.

**Example:** For an event-registration platform, design may identify the registration interface, backend service, database and notification service.

### 8.5 Stage 4 — Implementation

**Purpose:** Convert design and requirements into working software.

Typical activities:
1. Set up the development environment.
2. Create code and configuration.
3. Follow coding conventions.
4. Use version control.
5. Review changes.
6. Write automated tests.
7. Document important decisions.

Implementation is not complete merely because code has been written; the result must be tested against requirements.

### 8.6 Stage 5 — Testing

**Purpose:** Evaluate the software and discover defects or gaps.

Testing checks whether the system behaves as expected under defined conditions. It cannot prove that every possible defect is absent.

Testing types are explained in Section 10.

### 8.7 Stage 6 — Deployment and release

**Purpose:** Make a tested software version available in its target environment.

Typical activities:
- Prepare production configuration.
- Protect credentials and secrets.
- Set up databases and infrastructure.
- Apply controlled migrations.
- Deploy the release.
- Verify basic operation.
- Prepare rollback or recovery procedures.

A successful deployment does not automatically mean the product meets every user need.

### 8.8 Stage 7 — Operation and maintenance

**Purpose:** Keep software useful, secure and reliable after release.

Maintenance may include:
- Corrective: fixing defects.
- Adaptive: responding to changes in the environment.
- Perfective: improving features or performance.
- Preventive: reducing future failures and maintenance difficulty.

Software requires ongoing monitoring, updates, support and security maintenance.

### 8.9 SDLC summary table

| Stage | Main question | Typical output |
|---|---|---|
| Planning | What problem should be solved and why? | Scope and feasibility |
| Requirements | What must the system do? | Requirements and acceptance criteria |
| Design | How should the solution be structured? | Architecture and design models |
| Implementation | How will the solution be built? | Source code and configuration |
| Testing | Does it behave as expected? | Test evidence and defect reports |
| Deployment | How will users receive it? | Released version |
| Maintenance | How will it remain useful? | Fixes, updates and improvements |

### 8.10 Worked example: room-booking system

Imagine a college wants a room-booking application.

1. **Planning:** identify scheduling conflicts and intended users.
2. **Requirements:** students may request rooms; authorized staff approve bookings; overlapping approved bookings must be prevented.
3. **Design:** define user roles, booking workflow, data model and conflict-checking responsibility.
4. **Implementation:** build the interface, API and storage.
5. **Testing:** test valid requests, overlapping requests, unauthorized changes and service failures.
6. **Deployment:** release to an approved environment and verify access.
7. **Maintenance:** correct defects, update dependencies and improve the workflow using feedback.

The example describes a possible approach. Real requirements must be confirmed with actual stakeholders.

---

## 9. Software development approaches

### 9.1 Sequential approach

A sequential model organizes work into stages that are largely completed in order.

**Useful when:** requirements are stable, scope is well understood and formal approvals are important.

**Risks:** changes discovered late may be expensive; users may not see working software until later stages.

### 9.2 Iterative development

Iterative development improves a solution through repeated cycles. Each cycle uses feedback and learning to refine the product.

**Useful when:** the problem is not fully understood at the beginning or feedback is valuable.

### 9.3 Incremental development

Incremental development delivers the system in useful parts. Each increment adds capabilities to the existing product.

**Example:** first release account registration, next release event creation, then attendance reporting.

Iterative and incremental approaches can be combined.

### 9.4 Agile approaches

Agile is a family of approaches emphasizing collaboration, feedback, adaptation and delivery of useful software.

Agile does not mean:
- No planning.
- No documentation.
- No testing.
- No architecture.
- Changing requirements without considering cost or impact.

Agile practices still need clear objectives, engineering discipline and quality controls.

### 9.5 DevOps

DevOps is a set of cultural and technical practices that improve collaboration between software development and IT operations. It often includes automation, continuous integration, continuous delivery/deployment, monitoring and feedback.

DevOps is not merely a software tool or job title.

### 9.6 How iterative and incremental development differ\n\nThese terms are related but describe different dimensions of development:\n\n- **Iterative** describes how a solution is refined through repeated cycles. Each cycle may revisit and improve existing capabilities.\n- **Incremental** describes how the product is delivered in separate additions. Each increment contributes new usable capability.\n\nA team can work iteratively without releasing every cycle to users, and it can deliver increments while also refining earlier work. Many modern teams combine both.\n\n**Example:** A first increment delivers event creation. A later increment adds registration. During both increments, the team may iteratively improve the event form after feedback.\n\n### 9.7 Comparison

| Approach | Main characteristic | Main consideration |
|---|---|---|
| Sequential | Work proceeds through planned stages. | Changes may be costly late in the process. |
| Iterative | Repeated cycles improve the solution. | Feedback and review are essential. |
| Incremental | Capabilities are delivered in parts. | Increments must integrate coherently. |
| Agile | Adaptive planning and frequent collaboration. | Requires discipline and active stakeholder feedback. |
| DevOps practices | Connect development, release and operations. | Requires automation, monitoring and shared responsibility. |

---

## 10. Software testing

### 10.1 What is testing?

**Software testing** is the process of evaluating software to find defects and collect evidence about whether it behaves as required.

Testing can be manual or automated. A test compares actual behaviour with an expected result under defined conditions.

### 10.2 Unit testing

Tests a small unit, such as a function or method, in isolation where practical.

Example: test a function that calculates a total for a known price and quantity.

### 10.3 Integration testing

Checks whether components work correctly together.

Example: check whether an API correctly saves a registration to the database.

### 10.4 System testing

Tests the integrated application as a whole against system requirements.

Example: test a complete event-registration workflow from sign-in to confirmation.

### 10.5 Acceptance testing

Checks whether the system meets agreed user or business acceptance criteria.

Example: event organizers confirm that they can create an event and retrieve the correct attendee list.

### 10.6 Regression testing

Checks that changes have not broken behaviour that previously worked.

Example: after changing the registration form, rerun tests for sign-in and existing registration workflows.

### 10.7 Test case structure

A useful test case includes:
- Test ID.
- Preconditions.
- Input or action.
- Steps.
- Expected result.
- Actual result.
- Pass/fail status.
- Evidence where appropriate.

Example:

| Field | Example |
|---|---|
| Test ID | REG-001 |
| Preconditions | User has an active account. |
| Action | Submit a valid registration form. |
| Expected result | Registration is saved and a confirmation is shown. |
| Actual result | Record only after performing the test. |
| Status | Not tested until evidence is collected. |

### 10.8 Test design categories

Test design means selecting inputs, actions and conditions that are likely to reveal defects or demonstrate required behaviour.

- **Normal cases:** valid, expected inputs.
- **Boundary cases:** values at the edges of allowed ranges.
- **Invalid cases:** malformed or unacceptable inputs.
- **Failure cases:** network, storage or dependency problems.
- **Authorization cases:** actions attempted by users without permission.

**Worked example — event capacity**

Assume an event has a maximum capacity of 30 participants and currently has 29 active registrations.

| Test | Starting condition | Action | Expected result |
|---|---|---|---|
| Normal | 29 registrations; event open | Register one eligible student | Registration succeeds; total becomes 30. |
| Boundary | 30 registrations; event open | Register another student | Registration is rejected; total remains 30. |
| Invalid | Event identifier does not exist | Submit registration | Request is rejected safely; no registration is created. |
| Authorization | User is not signed in | Submit registration | Access is denied or sign-in is required. |
| Failure | Registration service/database unavailable | Submit registration | Clear failure is reported; the system must not falsely confirm success. |

A good test case states its preconditions, action and expected result. Record the actual result only after performing the test. If the environment does not allow a safe test, mark it as not tested and explain why.

- Normal cases: valid expected inputs.
- Boundary cases: values at the edges of allowed ranges.
- Invalid cases: malformed or unacceptable inputs.
- Failure cases: network, storage or dependency problems.
- Authorization cases: actions attempted by users without permission.

Never claim a test passed if it was not executed.

---

## 11. Verification and validation

### 11.1 Verification

**Verification** asks whether a work product meets its specified requirements.

Examples:
- Does the booking service prevent overlapping approved bookings according to the documented rule?
- Does the API reject an invalid request format?
- Does the implemented calculation match the approved formula?

### 11.2 Validation

**Validation** asks whether the resulting product meets real user needs and intended use.

Examples:
- Can students and administrators complete the actual room-booking task?
- Does the workflow solve the scheduling problem?
- Are the interface and outputs understandable to intended users?

### 11.3 Compare

| Verification | Validation |
|---|---|
| Checks conformance to specification. | Checks suitability for user needs. |
| “Are we building the product correctly?” | “Are we building the right product?” |
| May use reviews, inspections and tests. | May use user trials, acceptance activities and feedback. |

A product can meet its written specification and still fail users if the specification was incomplete or misunderstood.

---

## 12. Security and privacy throughout the SDLC

Security is not a final activity added just before release. It should influence decisions throughout the lifecycle.

| SDLC activity | Security and privacy questions |
|---|---|
| Planning | What information and services need protection? What are the major risks? |
| Requirements | Who may access which information? What privacy obligations apply? |
| Design | Where are trust boundaries? How does data move? What happens if a component is compromised? |
| Implementation | Are inputs validated? Are secrets protected? Are dependencies maintained? |
| Testing | Are authorization, validation and failure cases tested? |
| Deployment | Are production settings safe? Are credentials excluded from source code? |
| Operation | Are updates, monitoring, backups and incident response maintained? |

### 12.1 Example: protecting student results

A student should only view results they are authorized to access. Hiding another student's result in the user interface is not enough; the backend must enforce authorization too.

### 12.2 Basic secure-development principles

- Apply least privilege.
- Validate input on the server side.
- Authenticate identities and authorize each protected action.
- Protect credentials and sensitive data.
- Keep dependencies updated.
- Log security-relevant events without exposing secrets.
- Back up important data and test recovery.
- Use authorized test environments.

Detailed threat modelling, cryptography and security testing are covered in later learning areas.

---

## 13. Software team roles

Roles vary by organization; one person may perform several roles in a small team.

| Role | Typical responsibility |
|---|---|
| Product manager / owner | Understands user and business needs and helps prioritize outcomes. |
| Business analyst | Helps discover, analyse and document requirements. |
| UI/UX designer | Researches users and designs interaction and interface experiences. |
| Software developer / engineer | Designs, implements and maintains software. |
| QA / test engineer | Designs and performs testing and quality activities. |
| Security engineer | Helps identify and reduce security risks. |
| DevOps / platform engineer | Supports delivery pipelines, infrastructure and operational reliability. |
| Database engineer / administrator | Designs, operates and protects data systems. |
| Project manager / delivery lead | Coordinates planning, dependencies, communication and delivery. |

Effective software development requires collaboration, communication, documentation and shared responsibility for quality.

---

## 14. Guided practical: write requirements for a simple system

### Objective
Convert a vague request into clear requirements and propose ways to verify them.

### Scenario
A student club wants a system where members can register for events.

### Step 1 — Identify stakeholders
List at least four stakeholders and their goals.

### Step 2 — Define scope
Write what the first version will do and what it will not do.

### Step 3 — Write functional requirements
Write at least four requirements. Each should describe an observable capability.

### Step 4 — Write quality requirements
Write at least three quality requirements covering relevant areas such as security, usability, accessibility, reliability or performance.

### Step 5 — Define acceptance criteria
For each requirement, state evidence that would demonstrate it has been met.

### Step 6 — Identify risks
Identify at least three risks and a possible mitigation for each.

### Deliverables
- Stakeholder table.
- Scope statement.
- Functional requirements.
- Quality requirements.
- Acceptance criteria.
- Risk table.

Do not invent stakeholder approval or claim that requirements have been validated with real users unless that activity has actually occurred.

---

## 15. Common mistakes and misconceptions

| Mistake or misconception | Better understanding |
|---|---|
| Software engineering is just programming. | It includes the full process of delivering and maintaining software. |
| Requirements can be vague. | Requirements should be clear and testable where possible. |
| Non-functional requirements are optional. | Quality attributes can determine whether a system is usable or safe. |
| Testing proves software has no defects. | Testing provides evidence but cannot prove the absence of every defect. |
| Agile means no documentation. | Agile values useful documentation and disciplined engineering. |
| Security is only needed before deployment. | Security belongs throughout the lifecycle. |
| Deployment means the project is finished. | Software needs operation, support and maintenance. |
| A system that meets the specification always satisfies users. | Validation is needed to check whether the specification reflects real needs. |

---

## 16. Exercises

### Foundation
1. Define software engineering.
2. Explain the difference between programming and software engineering.
3. Give three examples of stakeholders for a learning platform.
4. Distinguish functional and non-functional requirements.
5. List the main SDLC activities in a sensible order.
6. Explain verification and validation.

### Intermediate
1. Write four functional and three non-functional requirements for a library system.
2. Create test cases for a login form, including valid, invalid and boundary scenarios.
3. Compare sequential and iterative development.
4. Explain how security can be considered during design and implementation.
5. Identify suitable software team roles for a small project.

### Advanced
1. Analyse the trade-offs between availability, security and cost for a student portal.
2. Create a traceability table linking stakeholder needs to requirements and test cases.
3. Propose a deployment and rollback plan for a small web application.
4. Explain how technical debt can affect maintainability and delivery risk.

---

## 17. Self-assessment

- [ ] I can explain software engineering and how it differs from programming.
- [ ] I can identify stakeholders and their needs.
- [ ] I can write clear functional requirements.
- [ ] I can write measurable quality requirements.
- [ ] I can explain the main SDLC activities and their outputs.
- [ ] I can compare common development approaches.
- [ ] I can distinguish verification from validation.
- [ ] I can explain unit, integration, system, acceptance and regression testing.
- [ ] I can identify security and privacy considerations throughout the lifecycle.
- [ ] I can explain how software teams collaborate.

If you cannot demonstrate an outcome, revisit the relevant section and complete another practical example.

## 18. Summary

Software engineering applies disciplined methods to the full process of delivering software. It begins with understanding problems and stakeholders, then defining requirements, designing and implementing a solution, testing it, deploying it and maintaining it. Development approaches differ in how they organize work and feedback. Verification checks conformance to specifications; validation checks whether the product meets user needs. Quality, security and privacy must be considered throughout the lifecycle.

## 19. Further learning

- [IEEE Computer Society — Software Engineering Body of Knowledge (SWEBOK)](https://www.computer.org/education/bodies-of-knowledge/software-engineering)
- [NIST SP 800-218 — Secure Software Development Framework](https://csrc.nist.gov/pubs/sp/800/218/final)
- [Agile Manifesto](https://agilemanifesto.org/)
- [OWASP](https://owasp.org/)

Use standards and guidance as deeper references. Some documents assume prior technical knowledge; begin with the explanations in this lesson and consult the relevant sections gradually.

**Module 01 complete:** review the [module practical task](README.md), [assignment](../../assignments/module-01-engineering-foundations-brief.md) and [assessment rubric](../../assessments/module-01-assessment-rubric.md) before progressing.
