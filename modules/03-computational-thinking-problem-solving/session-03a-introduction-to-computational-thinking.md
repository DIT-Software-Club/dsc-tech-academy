# Session 03A — Introduction to Computational Thinking

## 1. Lesson overview
Computational thinking is a disciplined way of approaching problems so that a person or computer-supported process can help solve them. It is not the same as coding and is not limited to computer scientists. It helps turn a vague situation into something understandable, identify what matters and design a solution that can be followed and checked.

Module 01 introduced algorithms and simple representations. Here, the emphasis moves from recognizing those terms to applying a repeatable method to situations with multiple requirements and possible outcomes.

## 2. Learning objectives
You should be able to define computational thinking, explain why coding should not be the first step, describe decomposition/pattern recognition/abstraction/algorithm design, apply the practices to a familiar problem and identify where human judgement remains necessary.

## 3. Problem-solving is broader than coding
Imagine a campus queue where students wait to collect identity cards. The problem may involve unclear service hours, incomplete records, duplicate requests and uneven service capacity. Writing an application immediately does not tell you which causes matter or what the application should do.

Ask: What is going wrong? Who experiences it? What outcome counts as improvement? What information is missing? Which parts can be separated? What rules determine a correct outcome? How can the proposed process be tested?

Coding implements a design. It cannot compensate for a misunderstood requirement.

## 4. The four core practices

### Decomposition
Divide a complex problem into smaller parts. For identity-card collection these may include verifying identity, finding the student record, checking card readiness, recording collection and handling missing records. Each part needs a clear responsibility and defined information passed to other parts.

### Pattern recognition
Notice similarities and repeated activities. If every collection request requires identity verification and a readiness check, those steps form a repeated process. A pattern is useful only when cases are sufficiently similar; do not hide different rules behind an assumption.

### Abstraction
Focus on details relevant to the current question while temporarily ignoring details that do not affect the decision. For a card-collection eligibility check, student identifier and card status may matter; favourite programming language does not. Relevance depends on purpose.

### Algorithm design
An algorithm is a finite, ordered and sufficiently precise set of steps for solving a problem. Example: receive a student identifier; find the record; report if no record exists; report if the card is not ready; otherwise confirm collection eligibility. Real institutions may require identity, authorization, audit and privacy controls.

## 5. How the practices work together

| Practice | Question | Example output |
|---|---|---|
| Decomposition | What smaller parts make up the problem? | Sub-problem list |
| Pattern recognition | What repeats? | Shared validation rule |
| Abstraction | Which details matter? | Simplified model |
| Algorithm design | What exact steps produce the result? | Pseudocode or flowchart |

A useful workflow is understand → decompose → recognize patterns → abstract → design → test → refine. You may revisit earlier decisions when new information appears.

## 6. Worked example: choosing transport
A student chooses transport based on destination, available options, cost, travel time and personal constraints. Decompose the task into identifying destination, listing options, comparing cost/time and selecting. Recognize that each option has common attributes. Ignore details that do not affect the decision. Reject unavailable options and compare remaining options against stated priorities. Test what happens when no option is available or two options have equal cost. Safety and accessibility may be essential requirements.

## 7. Common misconceptions
- Computational thinking means writing code: it is used before and beyond coding.
- A computer always finds the best answer: it follows the model and rules supplied.
- Every problem has one obvious solution: alternatives have trade-offs.
- Abstraction means deleting details: it excludes details from a particular model while preserving what the problem requires.
- An algorithm is correct because it looks logical: correctness needs reasoning and tests.

## 8. Guided exercise
Choose a familiar process: borrowing a library book, registering for an event or purchasing an item. Describe the difficulty; list people/systems involved; identify three sub-problems; identify one repeated pattern; list relevant and irrelevant details for one decision; write five to eight high-level steps; state two situations not yet handled. Do not write code.

## 9. Knowledge check
1. Why can coding begin too early?
2. How is decomposition different from abstraction?
3. Give an example of a pattern in a campus process.
4. Why is an algorithm more precise than “process the request”?
5. Can two algorithms solve the same problem?

## 10. Summary
Computational thinking turns complex or unclear situations into problems that can be analyzed systematically. Decomposition manages complexity, pattern recognition identifies similarities, abstraction focuses attention and algorithm design defines steps.

**Next:** [Session 03B — Problem Identification and Analysis](session-03b-problem-identification-and-analysis.md).
