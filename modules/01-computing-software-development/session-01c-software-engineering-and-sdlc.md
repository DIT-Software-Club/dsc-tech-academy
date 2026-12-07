# Session 01C — Software Engineering and the SDLC

## Objectives
Distinguish programming from software engineering; identify requirements and quality attributes; describe SDLC activities; compare process approaches; and explain testing, security and maintenance.

## Terminology
**Software engineering** is a systematic, disciplined and measurable approach to developing, operating and maintaining software. A **requirement** is a capability, constraint or condition a system must satisfy. A **functional requirement** describes behaviour or service. A **non-functional requirement** describes a quality attribute or constraint. **SDLC** means software development life cycle. **Verification** checks whether work products meet specifications (“building the product right”); **validation** checks whether the product meets user needs (“building the right product”). **Technical debt** is future cost caused by shortcuts or design compromises that make change harder.

## Programming versus engineering
Programming expresses computational behaviour in code. Software engineering includes programming plus requirements analysis, architecture, design, testing, security, deployment, operations, maintenance, teamwork and communication. A small script may need lightweight process; a payment platform or safety-critical product needs stronger controls. Process should match risk, complexity and context.

## Requirements
A functional requirement might say: “An authenticated student can view registered courses.” A non-functional requirement might define a response-time target under a specified workload or restrict access to student records to authorized roles. “The system must be fast” is ambiguous until workload, measurement and target are defined. Good requirements are clear, testable, traceable and prioritized.

## Typical SDLC activities
1. **Discovery/planning:** understand problem, stakeholders, scope, risks and feasibility.
2. **Requirements analysis:** identify functional and quality needs.
3. **Design:** define architecture, data, interfaces, workflows and security controls.
4. **Implementation:** build and review code.
5. **Testing/verification:** evaluate components and integrated behaviour.
6. **Deployment/release:** deliver to the target environment with configuration and rollback planning.
7. **Operations/maintenance:** monitor, support, fix defects, patch vulnerabilities and evolve the product.
These activities may repeat in short cycles; testing, security and documentation should not be postponed until the end.

## Process approaches
- **Waterfall-style:** sequential phases; may suit stable requirements and formal gates, but late feedback can make change expensive.
- **Iterative/incremental:** repeated cycles deliver progressively more complete increments and incorporate feedback.
- **Agile approaches:** emphasize collaboration, feedback, adaptation and valuable increments. Agile is a family of values/practices, not “no planning”.
- **DevOps:** combines development and operations practices, automation, continuous delivery, observability and shared responsibility. It is more than a toolset.
No approach is universally best; adapt to stakeholders, product risk and regulatory context.

## Quality attributes
Correctness, reliability, security, performance efficiency, usability, accessibility, maintainability, portability, compatibility and scalability matter in different degrees. These qualities can conflict. Define measurable targets for important attributes where possible.

## Testing and security
Unit tests check small components; integration tests check interactions; system tests evaluate end-to-end behaviour; acceptance tests evaluate stakeholder needs. Testing reveals defects but cannot prove that every defect is absent. Consider normal cases, invalid inputs, boundaries, failure conditions, authorization and regression.
Security belongs throughout the lifecycle: identify assets and threats during design, apply least privilege, validate input, protect secrets, review dependencies and access controls, test security behaviour, monitor systems and respond to vulnerabilities. Consider privacy from requirements onward.

## Team roles
Products may involve product managers, analysts, UX/UI designers, frontend/backend/mobile developers, QA engineers, security engineers, platform/DevOps engineers, data specialists, architects and technical writers. Titles vary and responsibilities overlap. Delivery depends on communication and shared ownership.

## Case study
For a campus room-booking system, identify stakeholders; write three functional and three non-functional requirements; sketch a user journey; identify sensitive data; design tests for conflicting bookings; and describe how to roll back a faulty release.

## Exercises
**Foundation:** define SDLC, functional and non-functional requirements.

**Intermediate:** compare sequential and iterative development for a portal with changing stakeholder feedback.

**Advanced:** propose measurable availability, performance, privacy and security requirements for a payment feature and explain how each could be verified.

## Assignment and assessment
Prepare an engineering brief for a small campus/community application: problem, stakeholders, scope, requirements, workflow, risks, test ideas and proposed approach. Assess clarity, testability, lifecycle understanding and quality/security coverage.

## Summary and references
Software engineering ensures software meets real needs and remains dependable throughout its life. [SWEBOK](https://www.computer.org/education/bodies-of-knowledge/software-engineering), [NIST SSDF](https://csrc.nist.gov/Projects/ssdf), [Agile Manifesto](https://agilemanifesto.org/), [Google SRE Book](https://sre.google/sre-book/table-of-contents/).

## Deeper concepts: stakeholders and testable requirements
A **stakeholder** is a person or group affected by a system: for example, learners, lecturers, administrators, customers, operators or regulators. Requirements can be discovered through interviews, observation of existing work, policy review, workshops and feedback on prototypes. A requirement should be clear enough that stakeholders and developers interpret it consistently.

A functional requirement describes a capability or behaviour. Example: “An authenticated learner can view their own registered courses.” A quality or non-functional requirement describes a quality attribute or constraint. Example: “Only authorized users may view a learner's private records.” “The portal must be fast” is too vague until workload, measurement method and a target are defined. Requirements should be testable, traceable, prioritized and consistent with constraints such as budget, connectivity, device capability, accessibility and legal obligations.

## Design and engineering decisions
Design may include user journeys, screen sketches, component diagrams, data models, API contracts, security boundaries and deployment views. The appropriate detail depends on system complexity and risk. Record important decisions and their rationale. A design decision often involves trade-offs: caching may improve response time but introduce stale-data risks; stronger authentication may improve account security but add user friction; microservices may allow independent deployment but increase operational complexity.

## Testing levels
- **Unit testing:** checks a small function or component in isolation.
- **Integration testing:** checks whether connected components work together, such as an API and database.
- **System/end-to-end testing:** checks a complete workflow across the system.
- **Acceptance testing:** checks whether agreed user or business needs are met.
- **Regression testing:** checks that a change has not broken previously working behaviour.

Tests should cover normal cases, boundaries, invalid input, authorization, failure handling and recovery. Passing tests provide evidence about tested conditions; they do not prove that every possible defect is absent.

## Deployment and maintenance
Deployment makes a software version available in a target environment. Teams should consider configuration, secrets management, database changes, backups, monitoring, rollback and communication. Maintenance continues after release: teams fix defects, patch vulnerabilities, adapt to changing needs and improve reliability or usability. A product is not finished merely because its first version is deployed.

## Practical requirements exercise: room booking
For a campus room-booking system, consider these examples:

| ID | Requirement | Type | Verification idea |
|---|---|---|---|
| FR-01 | A signed-in learner can view available rooms. | Functional | Compare the displayed rooms with known test data. |
| FR-02 | The system prevents two confirmed bookings for the same room and time. | Functional | Attempt overlapping bookings and verify the defined outcome. |
| NFR-01 | Only authorized users can view personal booking details. | Security/privacy | Test owner access and unauthorized access using approved test accounts. |
| NFR-02 | Availability results meet an agreed response-time target under a defined workload. | Performance | Run a documented load test and measure response time. |

The performance target must be agreed and quantified before testing; do not invent a target after seeing the results.

## Additional questions
- How would you turn “make booking easy” into testable requirements?
- What is the difference between verification and validation?
- Why does maintenance continue after deployment?
- Why does Agile still require planning, testing and documentation?
- Give an example of a design trade-off and explain how you would decide?
