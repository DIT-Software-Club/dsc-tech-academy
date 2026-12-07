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