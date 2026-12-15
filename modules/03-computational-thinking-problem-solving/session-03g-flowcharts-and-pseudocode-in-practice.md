# Session 03G — Flowcharts and Pseudocode in Practice

## 1. Session overview

Algorithms describe the logic of a solution. Pseudocode and flowcharts make that logic easier to communicate, inspect and review before implementation.

- **Pseudocode** expresses an algorithm using structured, readable statements without requiring exact programming-language syntax.
- **A flowchart** represents a process using standardized shapes connected by arrows.

The two representations should describe the same logic. If pseudocode rejects an invalid mark but the flowchart sends it to the calculation step, the design is inconsistent.

### Prerequisites
- Module 01 introduction to pseudocode and flowcharts.
- Sessions 03A–03F, especially algorithm design.

### Learning objectives
You should be able to:
1. Choose standard flowchart symbols.
2. Write readable, language-independent pseudocode.
3. Represent sequence, selection, iteration and nested decisions.
4. Translate one algorithm into both forms.
5. Check consistency between the representations.
6. Identify common diagram and pseudocode defects.

## 2. Standard flowchart symbols

| Symbol | Shape | Purpose |
|---|---|---|
| Terminator | Oval / rounded terminal | Start or end |
| Process | Rectangle | Operation or calculation |
| Input / Output | Parallelogram | Receive or display information |
| Decision | Diamond | Evaluate a condition and branch |
| Flowline | Arrow | Direction of control |
| Connector | Small circle or labelled connector | Connect separated diagram sections |
| Predefined process | Rectangle with double vertical edges | Refer to a separately defined procedure |

Structural illustration of a decision:

    (START)
       |
    < condition? >
      /       \
    Yes       No
     |         |
   [Action] [Alternative]
      \       /
       (END)

Use the actual standardized shapes when drawing a diagram. The text illustration shows the logic only.

### Flowchart rules
- Have a clear Start and End for a complete process.
- Connect steps with arrows.
- Put a clear condition inside each decision diamond.
- Label decision branches, normally Yes/No or True/False.
- Avoid crossing lines where possible.
- Keep flow direction consistent, usually top-to-bottom or left-to-right.
- Ensure every branch reaches a meaningful outcome.
- Use connectors when a diagram continues elsewhere.
- Keep text inside symbols short and precise.

## 3. Writing readable pseudocode

Pseudocode has no single universal syntax. Consistency and clarity matter more than a particular keyword style.

Recommended conventions:
- Use meaningful names such as student_count.
- Use one action per line where practical.
- Indent statements inside IF and loop blocks.
- Use clear keywords such as RECEIVE, SET, IF, ELSE, END IF, FOR, WHILE and DISPLAY.
- Make conditions explicit.
- Define invalid-input behaviour.
- Avoid language-specific syntax unless it improves clarity.

Example:

    RECEIVE quantity
    RECEIVE unit_price

    IF quantity <= 0 OR unit_price < 0
        DISPLAY "Invalid input"
    ELSE
        total = quantity * unit_price
        DISPLAY total
    END IF

State your convention where assignment and comparison could be confused.

## 4. Represent sequence

Requirement: receive two values, calculate their sum and display the result.

Pseudocode:

    START
    RECEIVE first_number
    RECEIVE second_number
    SET total = first_number + second_number
    DISPLAY total
    END

Flowchart structure:

    (START)
       |
    / Receive first /
       |
    / Receive second /
       |
    [total = first + second]
       |
    / Display total /
       |
     (END)

Use terminators for Start/End, input-output symbols for receiving/displaying, and a process symbol for the calculation.

## 5. Represent selection

Requirement: receive a mark, reject values outside 0–100, otherwise classify it using a pass threshold of 50.

Pseudocode:

    START
    RECEIVE mark

    IF mark < 0 OR mark > 100
        DISPLAY "Invalid mark"
    ELSE IF mark >= 50
        DISPLAY "Pass"
    ELSE
        DISPLAY "Below pass mark"
    END IF

    END

Flowchart structure:

    (START)
       |
    / Receive mark /
       |
    < mark < 0 OR mark > 100? >
       /                 \
     Yes                  No
      |                    |
    / Invalid /       < mark >= 50? >
      |                 /       \
    (END)              Yes       No
                        |         |
                     / Pass / / Below /
                        |         |
                        +----+----+
                             |
                           (END)

The first decision protects classification from invalid input. The second decision runs only for a valid mark.

## 6. Represent iteration

Requirement: calculate the total of a known number of values.

Pseudocode:

    START
    RECEIVE number_of_values
    SET total = 0
    SET count = 0

    WHILE count < number_of_values
        RECEIVE value
        SET total = total + value
        SET count = count + 1
    END WHILE

    DISPLAY total
    END

The loop has:
- Initialization: total = 0 and count = 0.
- Condition: count is less than number_of_values.
- Body: receive a value and add it.
- Progress: increase count.
- Termination: count reaches number_of_values.

A flowchart must show the condition diamond, a Yes path into the loop body, a return arrow to the condition and a No path to the output/end. Without the return arrow, the diagram does not represent repetition.

## 7. Represent nested decisions

Requirement: allocate equipment only when the requester is eligible and equipment is available.

    START
    RECEIVE requester_id, equipment_id

    IF requester is not eligible
        DISPLAY "Requester not eligible"
    ELSE
        IF equipment is not available
            DISPLAY "Equipment unavailable"
        ELSE
            DISPLAY "Allocation may proceed"
        END IF
    END IF

    END

The nested decision is inside the eligible branch. If the requester is not eligible, equipment availability does not change the rejection outcome.

When drawing:
1. Draw the eligibility decision.
2. Route No to the rejection output.
3. Route Yes to the availability decision.
4. Draw both availability outcomes.
5. Join completed branches at the appropriate End or continuation.

## 8. Subprocesses and connectors

Large algorithms should not be forced into one enormous diagram. A predefined-process symbol can refer to a separately documented procedure, such as:
- Validate requester.
- Calculate order total.
- Record transaction.
- Send confirmation.

Each subprocess needs a defined contract: inputs, outputs and failure outcomes. A label such as “Process request” is not enough unless its separate definition explains what happens.

Use matching connector labels when a diagram continues on another page. The reader should be able to follow the flow without guessing.

## 9. Worked example — student grading decision

### Requirement
Receive a mark from 0 to 100. Reject invalid marks. For valid marks, display Pass if the mark is at least 50; otherwise display Below pass mark.

These are illustrative learning rules, not an official grading policy.

### Pseudocode

    START
    RECEIVE mark

    IF mark < 0 OR mark > 100
        DISPLAY "Invalid mark"
    ELSE
        IF mark >= 50
            DISPLAY "Pass"
        ELSE
            DISPLAY "Below pass mark"
        END IF
    END IF

    END

### Flowchart outline

    (START)
       |
    / Receive mark /
       |
    < invalid range? >
       /          \
     Yes           No
      |             |
    / Invalid /  < mark >= 50? >
      |           /       \
    (END)        Yes       No
                  |         |
               / Pass / / Below /
                  |         |
                  +----+----+
                       |
                     (END)

### Consistency check

| Scenario | Pseudocode path | Flowchart path | Expected result |
|---|---|---|---|
| -5 | Invalid condition true | Invalid branch | Invalid mark |
| 0 | Valid, pass false | Valid → No | Below pass mark |
| 49 | Valid, pass false | Valid → No | Below pass mark |
| 50 | Valid, pass true | Valid → Yes | Pass |
| 100 | Valid, pass true | Valid → Yes | Pass |
| 101 | Invalid condition true | Invalid branch | Invalid mark |

The two representations agree for these cases.

## 10. Common representation mistakes

### Flowchart mistakes
1. Using a process rectangle for a decision.
2. Leaving a decision branch unlabeled.
3. Creating a branch that never reaches an outcome.
4. Forgetting the loop return arrow.
5. Drawing arrows with unclear direction.
6. Placing Start or End in the middle of an unfinished path.
7. Adding too much text inside one symbol.
8. Splitting a diagram without clear connectors.

### Pseudocode mistakes
1. Inconsistent indentation.
2. Missing END IF or END WHILE.
3. Ambiguous assignment and comparison.
4. Vague instructions such as “handle data”.
5. Missing invalid-input behaviour.
6. A loop without initialization or progress.
7. Conditions that overlap or leave an unintended gap.
8. Pseudocode and flowchart describing different logic.

## 11. Practical exercises

### Foundation — convert a simple process
Requirement: receive a person's age and display whether they are at least 18.
1. Define input and output.
2. Write pseudocode.
3. Draw a flowchart using standard symbols.
4. Test ages 17, 18 and 19.
5. Decide how negative ages should be handled.

**Self-check:** The boundary value 18 must follow the eligible path. A negative age should not be treated as an ordinary age.

### Intermediate — nested decisions and loops
Design course registration:
- Student account must be active.
- Prerequisites must be satisfied.
- Course capacity must be available.
- Multiple course requests must be examined.

1. Write pseudocode with nested decisions.
2. Add a loop over requests.
3. Draw a flowchart or split it into a main flow and defined subprocesses.
4. Label every decision branch.
5. Test one successful and three rejected cases.
6. Ensure the pseudocode and diagram agree.

**Self-check:** A request that fails an earlier required condition must not continue to approval.

### Advanced — design a complete process
A shop checkout receives multiple cart items, validates quantities, calculates a total, checks stock and requests payment authorization.

1. Define inputs, outputs and assumptions.
2. Decompose the algorithm into named subprocesses.
3. Write pseudocode for the main workflow.
4. Draw a main flowchart and one detailed subprocess.
5. Include invalid quantity, unavailable stock and declined payment paths.
6. Define termination and the state that must remain consistent.
7. Create a trace table for a small cart.

**Self-check:** A declined payment must not be represented as a confirmed paid order. A stock check is not the same as a stock reservation.

## 12. Knowledge check

1. What is the purpose of a decision diamond?
2. Which symbol represents input or output?
3. Why should pseudocode be language-independent?
4. What must a loop show in a flowchart?
5. Why are connectors useful?
6. How can you verify that pseudocode and a flowchart agree?
7. What is a predefined process?

### Answer guidance
1. It evaluates a condition and directs flow along alternative paths.
2. A parallelogram.
3. It communicates logic without tying the design to one language's syntax.
4. Initialization, condition, body, progress and return path.
5. They link separated diagram sections clearly.
6. Trace the same scenarios through both representations and compare outcomes.
7. A separately defined procedure represented as one step in a larger diagram.

## 13. Session summary

Pseudocode and flowcharts communicate algorithm logic in complementary forms. Use standard symbols, clear labels, consistent indentation and explicit branch and loop behaviour. Keep both representations aligned and validate them with the same scenarios.

### Key terms

| Term | Meaning |
|---|---|
| Pseudocode | Language-independent structured description of an algorithm |
| Flowchart | Diagram showing the flow of a process or algorithm |
| Terminator | Symbol representing start or end |
| Process | A step that performs an operation |
| Decision | A condition that selects a path |
| Flowline | Arrow showing direction of control |
| Connector | Symbol linking separated diagram sections |
| Predefined process | A separately documented subprocess |

## 14. Further learning
- [diagrams.net](https://app.diagrams.net/): create flowcharts and process diagrams.
- [Lucidchart — Flowchart guide](https://www.lucidchart.com/pages/what-is-a-flowchart): flowchart concepts and symbols.
- [Python documentation — Control flow](https://docs.python.org/3/tutorial/controlflow.html): later comparison with executable syntax.

## 15. Continue learning

**Next session:** [Session 03H — Trace Tables and Dry Runs](session-03h-trace-tables-and-dry-runs.md).

[Return to Module 03 overview](README.md).
