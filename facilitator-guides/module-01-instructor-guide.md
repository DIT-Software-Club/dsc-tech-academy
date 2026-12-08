# Instructor Guide — Module 01

## Purpose and audience

This guide supports facilitators teaching learners with mixed prior experience. It is not a fixed timetable. Use as many meetings as required for learners to demonstrate the module outcomes.

## Before teaching

- Read all three session documents and the [learning standards](../LEARNING-STANDARDS.md).
- Prepare a familiar, non-sensitive system example, such as a calculator or public information portal.
- Check that any device/software demonstration works in the available environment.
- Prepare a board or shared document for diagrams and terminology.
- Explain the distinction between observed behaviour and inferred internal implementation.
- Share the assignment and rubric before learners begin assessed work.

## Demonstration preparation — Student Registration System

Use the [Student Registration System example](../modules/01-computing-software-development/examples/student-registration-demo/README.md) as the shared running example across all three sessions.

Before delivery:
1. Download or clone the repository and open the example's `index.html` in a modern browser.
2. Test one successful registration, a duplicate registration number, a page refresh and clearing saved records.
3. Confirm that the browser can use local storage. If it cannot, teach from the source and explain the limitation rather than claiming persistence works.
4. Keep all demonstration records fictional. Never enter real student information.
5. Have the HTML, CSS and JavaScript files ready in a text editor so learners can inspect the structure, presentation and behaviour separately.

Use the example as a teaching aid, not as a complete institutional registration product. Explicitly point out the absence of a backend, authentication, server-side validation, shared database, authorization, backups and audit history.

## Session 01A — Understanding Computing

**Teaching goal:** learners understand that computing is broader than operating a laptop and can model a simple system.

Suggested sequence:
1. Ask learners to name devices and services they use. Sort them into general-purpose, mobile, server and embedded examples.
2. Introduce computing and the computer concept. Clarify that a computer follows instructions and does not possess human understanding.
3. Use a small data set to show why context turns raw values into meaningful information.
4. Draw input → processing → output and add storage. Explain that this is a simplified model.
5. Explain CPU, RAM, persistent storage, motherboard, GPU, input/output devices and network interface using a physical device or labelled diagram.
6. Complete the system-analysis lab in pairs or small groups.
7. Ask learners to identify one observed fact and one unverified inference.

**Check for understanding:** ask learners to explain why a phone is a computer, why RAM is not long-term storage and what changes when a network connection is unavailable.

**Common misconception:** learners may assume every detail of a digital service is visible from its interface. Reinforce the difference between observation and inference.

## Session 01B — Software and Programming

**Teaching goal:** learners distinguish software categories and understand how a problem becomes an algorithm and then a program.

Suggested sequence:
1. Revisit the system diagram from 01A and identify where software participates.
2. Classify examples as system software, application software, development tools or firmware; discuss cases that overlap.
3. Solve a simple everyday problem without code. Identify inputs, outputs, rules and edge cases.
4. Introduce algorithm, pseudocode, source code, syntax and semantics.
5. Explain machine, assembly and high-level languages without suggesting that one language is universally best.
6. Compare procedural, object-oriented, functional, declarative and event-driven paradigms.
7. Demonstrate a short program line by line; ask learners to predict output before execution.
8. Introduce syntax, logic and runtime errors with safe examples.

**Check for understanding:** ask learners to write pseudocode for a familiar task and produce normal, boundary and invalid test cases.

**Common misconception:** learners may think programming is only typing code or that a compiler guarantees a correct program. Explain problem analysis, testing and the distinction between translation and correctness.

## Session 01C — Software Engineering and SDLC

**Teaching goal:** learners see software delivery as a lifecycle involving people, requirements, design, implementation, testing, deployment and maintenance.

Suggested sequence:
1. Present a simple campus problem, such as room booking.
2. Identify stakeholders and ask what each needs.
3. Turn vague requests into testable functional and quality requirements.
4. Sketch a user journey and identify sensitive information.
5. Explain lifecycle activities and show how feedback can cause iteration.
6. Compare sequential, iterative/incremental and Agile approaches; explain DevOps as collaboration and operational practice.
7. Introduce unit, integration, system, acceptance and regression testing.
8. Discuss security and privacy across the lifecycle, not as a final checklist.
9. Ask groups to present one requirement, its test and a possible failure/rollback response.

**Check for understanding:** ask learners to distinguish verification from validation and to explain why maintenance continues after release.

**Common misconception:** Agile does not mean no planning or documentation; DevOps is not merely a tool; testing does not prove the absence of all defects.

## Connect the three sessions through one example

- **01A — Computing model:** ask learners to identify the form as input, JavaScript validation and record creation as processing, the confirmation/table as output, and browser local storage as local persistence. Explain that local storage is not the same as a shared institutional database.
- **01B — Programming:** trace the form submission event through input reading, trimming, required-field checks, duplicate detection, object creation, storage and rendering. Ask learners to predict the result before each test. Show how `textContent` displays user input as text rather than interpreting it as HTML.
- **01C — Software engineering:** derive functional requirements from the scenario, identify quality requirements and limitations, then connect each requirement to a verification case. Ask what additional components and controls a real university deployment would require.

Do not teach the code as a black box. Explain the purpose of each file and trace one complete user action from the interface into JavaScript and back to the rendered table.

## Supporting mixed experience

- Beginners: provide worked examples, labelled diagrams, definitions and guided questions.
- Intermediate learners: ask them to complete a similar task independently and test edge cases.
- Advanced learners: ask them to challenge assumptions, compare trade-offs and explain architecture or execution details at an appropriate depth.
- Use mixed groups carefully so advanced learners explain reasoning rather than simply doing the work for others.

## Feedback and reassessment

Give specific feedback: what was correct, what is missing or inaccurate, and what action will close the gap. Let learners revise diagrams, requirements or test cases and explain the changes. Do not use speed as a substitute for understanding.

## Module completion decision

A learner is ready to progress when they can explain the core concepts in their own words, analyse a simple system, outline an algorithm with test cases, describe the SDLC and identify relevant quality/security concerns. Use the rubric and keep evidence of the decision. If an outcome is not demonstrated, identify a targeted practice activity and reassess it.

## Facilitator improvement notes

After delivery, record questions that caused confusion, examples that worked, time actually needed, accessibility barriers and content that needs correction. Update the learning material rather than relying on undocumented verbal explanations.
