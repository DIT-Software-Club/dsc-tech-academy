# Module 01 Practical Lab — Analyse a Digital System

## Purpose
Apply the computing foundations from Sessions 01A–01C to a familiar application. You will describe what can be observed, model how information moves, identify likely components and propose ways to test the system.

## Learning outcomes
By completing this lab, you should be able to:
- Identify a system's purpose, users, inputs and outputs.
- Explain a plausible input–processing–output–storage flow.
- Distinguish direct observations from technical inferences.
- Identify hardware, software and network dependencies.
- Describe failure cases, privacy concerns and basic tests.

## Choose a system
Choose one system you can access lawfully, such as a calculator, notes app, browser, learning portal, public transport app or mobile-money app. Do not perform transactions, access other people's accounts or inspect systems without permission. For a sensitive service, analyse only the public user interface and use hypothetical examples.

## Part A — Context and observations
Record:
1. System name and type.
2. Intended purpose and users.
3. The user problem it helps solve.
4. Three things you directly observed.
5. Two things you infer but cannot confirm from the interface.
6. Your assumptions and how you would verify them.

## Part B — System model
Create a labelled diagram showing:
- User/actor.
- Input (data or action).
- Processing (rules or transformations; label inferred internals as assumptions).
- Output.
- Storage, if applicable.
- Devices and network connections, if relevant.

Add arrows showing the direction of information flow. Describe one normal use case in numbered steps.

## Part C — Failure and quality analysis
Describe at least three possible failure cases. Examples include invalid input, unavailable network, service outage, insufficient permissions or storage failure. For each, record the symptom, possible cause, user impact and safe recovery or prevention.

Identify at least two quality attributes, such as usability, reliability, performance, accessibility, privacy or security. Explain why each matters to the selected system.

## Part D — Testing
Write at least five test cases. Include normal behaviour, boundary/invalid input, failure handling and access/privacy where relevant.

| Test ID | Scenario/input | Expected behaviour | Actual result | Pass/fail |
|---|---|---|---|---|
| T-01 | Normal valid action | State a specific expected result | Complete after testing | Record |
| T-02 | Invalid or missing input | Safe, understandable handling | Complete after testing | Record |
| T-03 | Boundary condition | Correct defined behaviour | Complete after testing | Record |
| T-04 | Network/service unavailable (if applicable) | Clear failure/retry behaviour | Complete after testing | Record |
| T-05 | Unauthorized or privacy-sensitive action (only if safely testable) | Access denied or data protected | Complete after testing | Record |

Do not mark a test as passed until you have performed it. If you cannot safely test it, write “not tested” and explain why.

## Deliverables
1. One-page system description.
2. One labelled system diagram.
3. Observation-versus-inference table.
4. Failure and quality analysis.
5. Test table with actual evidence or an explicit not-tested status.
6. A short reflection: what did you learn, what remains unknown and what would you investigate next?

## Completion checklist
- [ ] System and intended users are identified.
- [ ] Observations are separated from assumptions.
- [ ] Diagram includes inputs, processing, outputs and storage where relevant.
- [ ] At least three failure cases are explained.
- [ ] Quality attributes are justified.
- [ ] At least five test cases are defined.
- [ ] Results are honest and reproducible.
- [ ] No private data, credentials or unauthorized activity is included.

## Troubleshooting
If you cannot identify internal processing, do not guess. Describe the visible behaviour and label internal details as hypotheses. If the system is unsafe or inappropriate to test, use a harmless alternative or a hypothetical scenario. If a result differs from expectation, record the exact steps and investigate rather than altering the evidence.

## Extension challenge
Compare two applications that solve a similar problem. Evaluate differences in workflow, accessibility, reliability, privacy and error handling. Explain which design is more appropriate for a clearly defined user group and why.
