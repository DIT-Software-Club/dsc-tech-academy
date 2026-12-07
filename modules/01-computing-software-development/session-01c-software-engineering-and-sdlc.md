

## Prerequisites and preparation
Learners should understand the basic meaning of software and programming from Session 01B. No software development tool is required. Prepare a whiteboard or shared document for a simple room-booking workflow and a requirements table.

## Worked example: make a vague request testable
Vague request: “The booking system should be easy and fast.” Ask: easy for which user, doing which task, on what device? Ask: fast under how many concurrent users, measured at which point, and against what response-time target? Rewrite the statement only after stakeholders agree on measurable conditions. Do not invent a numerical target without evidence or agreement.

## Verification and validation in practice
For the room-booking example, verification might check that the booking feature follows the specified conflict-prevention rule. Validation might involve learners and administrators trying a prototype and confirming that the workflow solves their actual scheduling problem. A product can satisfy a written specification and still fail to meet user needs if the specification was incomplete.

## Security throughout the lifecycle
At discovery, identify valuable data and likely misuse. During requirements, define who may access which records. During design, establish trust boundaries and data flows. During implementation, validate inputs and protect credentials. During testing, check authorization and failure behaviour. During deployment, protect configuration and secrets. During operation, patch dependencies, monitor relevant events and respond to incidents. This is an introductory lifecycle view; later security modules will cover threat modelling and controls in depth.

## Further reading
- [IEEE Computer Society — SWEBOK Guide](https://www.computer.org/education/bodies-of-knowledge/software-engineering): use the current Guide version and errata.
- [NIST SP 800-218 — Secure Software Development Framework (SSDF)](https://csrc.nist.gov/pubs/sp/800/218/final): practices that can be integrated into different SDLC models.
- [Agile Manifesto](https://agilemanifesto.org/): the values and principles behind Agile approaches.
