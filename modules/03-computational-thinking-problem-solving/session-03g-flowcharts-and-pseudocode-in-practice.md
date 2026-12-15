# Session 03G — Flowcharts and Pseudocode in Practice

## 1. Lesson overview
Pseudocode and flowcharts communicate an algorithm without committing to a programming language. They help review logic, identify missing paths and explain decisions before implementation. Module 01 introduced the basic forms; this session focuses on consistent notation, branches, loops and checking representations against requirements.

## 2. Learning objectives
Choose a suitable representation, use common flowchart symbols, write structured pseudocode, represent sequence/selection/iteration and ensure every decision path is accounted for.

## 3. Common flowchart symbols

| Symbol | Meaning | Typical use |
|---|---|---|
| Oval / terminator | Start or end | Entry and exit |
| Rectangle | Process | Calculation or action |
| Parallelogram | Input or output | Read or display data |
| Diamond | Decision | Yes/no or true/false branch |
| Arrow | Flow line | Execution direction |
| Connector | Link between sections | Reduce crossing lines |

Label decision branches Yes/No or True/False. A decision should have clearly defined outgoing paths.

## 4. Pseudocode conventions
Pseudocode is not one universal programming language. Use INPUT/READ, OUTPUT/DISPLAY, ← for assignment, IF/ELSE/END IF, FOR EACH/END FOR or WHILE/END WHILE, indentation and meaningful variable names. Avoid language-specific punctuation unless requested.

## 5. Worked example: validate and classify a score
Requirements: accept a numeric score; reject values outside 0–100; classify 50 or more as Pass; classify below 50 as Not yet passed.

    START
        INPUT score
        IF score < 0 OR score > 100 THEN
            OUTPUT "Invalid score"
        ELSE
            IF score >= 50 THEN
                OUTPUT "Pass"
            ELSE
                OUTPUT "Not yet passed"
            END IF
        END IF
    END

The outer decision validates the range before classification. This prevents 120 from being classified as a pass.

## 6. Equivalent flowchart structure

    [Start]
       |
    /Input score/
       |
    <score < 0 OR score > 100?>
       | Yes                 | No
    /Invalid/          <score >= 50?>
       |                  | Yes       | No
      [End]            /Pass/     /Not yet passed/
                          |            |
                         [End]        [End]

Every branch reaches an output and then End. A branch without a destination makes the flowchart incomplete.

## 7. Representing iteration
To calculate the total of three prices:

    START
        total ← 0
        FOR count ← 1 TO 3
            INPUT price
            total ← total + price
        END FOR
        OUTPUT total
    END

A flowchart shows initialization, loop decision, input, accumulation and a return arrow. Ensure the loop variable changes and the exit condition can be met.

## 8. From requirements to a representation
1. Identify inputs and outputs.
2. Mark calculations or state changes as processes.
3. Mark rules choosing paths as decisions.
4. Mark repeated work as a loop.
5. Connect actions in execution order.
6. Label decision branches.
7. Check every path ends or returns to a defined loop.
8. Compare the representation against each requirement.

## 9. Choosing a representation
Pseudocode is often easier for detailed calculations and nested logic. Flowcharts show paths and loops visually. Large systems may become unreadable as one diagram; decompose them into smaller diagrams with named subprocesses.

## 10. Guided exercise
Create pseudocode and a flowchart for a library borrowing decision: find the requested copy; report not found if absent; report unavailable if unavailable; report the reason if borrower is ineligible; otherwise approve the loan. State missing policy assumptions. Confirm both representations have the same paths and outcomes.

## 11. Knowledge check
1. Which symbol represents a decision?
2. Why label decision branches?
3. Difference between assignment and comparison?
4. How can a flowchart show repetition?
5. What should you do when a flowchart becomes too large?

## 12. Summary
Pseudocode communicates algorithmic steps in structured language; flowcharts show paths visually. Both should describe the same logic, include all branches and loops, and be checked against requirements.

**Next:** [Session 03H — Trace Tables and Dry Runs](session-03h-trace-tables-and-dry-runs.md).
