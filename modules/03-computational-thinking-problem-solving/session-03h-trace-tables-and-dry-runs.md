# Session 03H — Trace Tables and Dry Runs

## 1. Session overview

A dry run is the manual execution of an algorithm using selected input values. A trace table records how important variables and decisions change as each step runs.

Tracing helps you:
- Understand an algorithm's behaviour.
- Check whether a condition is evaluated correctly.
- Find incorrect variable updates.
- Detect off-by-one and loop-termination defects.
- Explain why a particular output was produced.

A trace table does not prove that an algorithm is correct for every possible input. It is evidence for the scenarios you traced and should be combined with systematic test-case design.

### Prerequisites
- Sessions 03F and 03G.
- Understanding of variables, sequence, selection and iteration.

### Learning objectives
You should be able to:
1. Explain program state and variable tracing.
2. Select useful columns for a trace table.
3. Trace sequence, decisions, loops, counters and accumulators.
4. Trace nested conditions and loops.
5. Trace collection/array processing.
6. Identify the first incorrect state transition in a faulty algorithm.
7. Choose test inputs that reveal likely logic defects.

## 2. What is program state?

Program state is the information held by an algorithm at a particular point in its execution. It includes the current values of relevant variables and, where necessary, the current position in a collection and the active decision path.

Example:

    SET total = 0
    SET count = 0
    total = total + 5
    count = count + 1

The state changes from total=0, count=0 to total=5, count=1.

A trace table makes these changes visible.

## 3. How to build a useful trace table

1. Read the algorithm before tracing.
2. List variables whose values can change or affect decisions.
3. Include the current input or collection item.
4. Include the condition result where a branch is important.
5. Add an iteration number or step number.
6. Update values in execution order.
7. Record output only when the algorithm produces it.

Do not add every possible variable automatically. Choose columns that help answer the question being investigated.

A typical table may contain:

| Step | Current input | Variable A | Variable B | Condition | Action/output |
|---:|---|---:|---:|---|---|

Use one row per meaningful state change or loop iteration. Be consistent about whether values shown are before or after an update.

## 4. Trace sequence

Algorithm:

    SET price = 4000
    SET quantity = 3
    SET total = price * quantity
    DISPLAY total

| Step | price | quantity | total | Action |
|---:|---:|---:|---:|---|
| 1 | 4000 | — | — | Set price |
| 2 | 4000 | 3 | — | Set quantity |
| 3 | 4000 | 3 | 12000 | Calculate total |
| 4 | 4000 | 3 | 12000 | Display 12000 |

The output is 12,000.

## 5. Trace a decision

Algorithm:

    RECEIVE mark
    IF mark >= 50
        result = "Pass"
    ELSE
        result = "Below pass mark"
    END IF
    DISPLAY result

| mark | Condition mark >= 50 | Branch | result |
|---:|---|---|---|
| 49 | False | ELSE | Below pass mark |
| 50 | True | IF | Pass |
| 75 | True | IF | Pass |

The value 50 is important because it is exactly on the decision boundary.

## 6. Trace a counter and accumulator

Algorithm:

    SET total = 0
    SET count = 0
    FOR each value in [4, 7, 3]
        total = total + value
        count = count + 1
    END FOR

| Iteration | Current value | total before | total after | count after |
|---:|---:|---:|---:|---:|
| Initial | — | — | 0 | 0 |
| 1 | 4 | 0 | 4 | 1 |
| 2 | 7 | 4 | 11 | 2 |
| 3 | 3 | 11 | 14 | 3 |

Final total = 14 and count = 3.

## 7. Trace nested conditions

Algorithm:

    IF account_active
        IF prerequisite_met
            result = "Eligible"
        ELSE
            result = "Prerequisite missing"
        END IF
    ELSE
        result = "Account inactive"
    END IF

| account_active | prerequisite_met | Inner decision evaluated? | Result |
|---|---|---|---|
| False | True | No | Account inactive |
| True | False | Yes | Prerequisite missing |
| True | True | Yes | Eligible |

The first case is important: the inner condition is not evaluated because the outer condition already determines the outcome.

## 8. Trace nested loops

Consider:

    FOR row from 1 to 2
        FOR column from 1 to 3
            DISPLAY row, column
        END FOR
    END FOR

| Outer row | Inner column | Output |
|---:|---:|---|
| 1 | 1 | (1, 1) |
| 1 | 2 | (1, 2) |
| 1 | 3 | (1, 3) |
| 2 | 1 | (2, 1) |
| 2 | 2 | (2, 2) |
| 2 | 3 | (2, 3) |

The inner loop completes all three iterations for row 1 before the outer loop advances to row 2. Total iterations = 2 × 3 = 6.

## 9. Trace a collection or array

Algorithm:

    SET values = [8, 3, 10, 5]
    SET maximum = values[0]

    FOR index from 1 to length(values) - 1
        IF values[index] > maximum
            maximum = values[index]
        END IF
    END FOR

| Index | Current value | Maximum before | Comparison | Maximum after |
|---:|---:|---:|---|---:|
| Initial | 8 | — | Initialize | 8 |
| 1 | 3 | 8 | 3 > 8 is false | 8 |
| 2 | 10 | 8 | 10 > 8 is true | 10 |
| 3 | 5 | 10 | 5 > 10 is false | 10 |

Final maximum = 10.

The first item is used for initialization, so the loop begins at index 1. Starting at index 0 would compare the first item with itself; that is unnecessary but not always incorrect. Starting at index 2 would skip index 1 and could miss the true maximum.

## 10. Debug by finding the first incorrect step

Suppose the intended algorithm counts values greater than or equal to 50, but the implementation uses:

    IF value > 50
        count = count + 1
    END IF

Input: [40, 50, 60]

Expected count = 2. Actual count = 1.

Trace:

| Value | Condition value > 50 | Count |
|---:|---|---:|
| 40 | False | 0 |
| 50 | False | 0 |
| 60 | True | 1 |

The first incorrect decision occurs at value 50. The intended boundary was >= 50, but the algorithm used > 50.

A disciplined debugging method:
1. Reproduce the issue with a specific input.
2. State the expected result.
3. Trace the algorithm in execution order.
4. Find the first point where actual state differs from expected state.
5. Identify the rule or update responsible.
6. Correct the algorithm.
7. Re-run the original case and nearby boundary cases.

Do not change multiple unrelated lines at once; it makes the cause of improvement or regression harder to identify.

## 11. Common tracing mistakes

1. Updating variables in the wrong order.
2. Skipping an iteration.
3. Forgetting that a nested loop completes before the outer loop advances.
4. Evaluating a condition using a value that has already changed.
5. Confusing an array index with a displayed position.
6. Omitting a variable that controls termination.
7. Recording only the final value instead of intermediate states.
8. Assuming one successful trace proves correctness.

## 12. Practical exercises

### Foundation — trace a simple algorithm

    SET x = 5
    SET y = 2
    SET x = x + y
    SET y = x * 2
    DISPLAY x, y

1. Create a trace table.
2. Record every state change.
3. State the final output.

**Self-check:** Final x = 7 and y = 14.

### Intermediate — trace a loop and decision

    SET total = 0
    SET count = 0
    FOR each mark in [45, 50, 75, 30]
        total = total + mark
        IF mark >= 50
            count = count + 1
        END IF
    END FOR

1. Create columns for mark, total and count.
2. Record every iteration.
3. State the final total and pass count.
4. Change the condition to mark > 50 and identify which row changes the result.

**Self-check:** Total = 200. With >= 50, pass count = 2. With > 50, pass count = 1.

### Advanced — find the first defect

An algorithm is intended to find the largest value in a non-empty collection:

    SET maximum = 0
    FOR each value in values
        IF value > maximum
            maximum = value
        END IF
    END FOR

1. Trace it using [4, 9, 2].
2. Trace it using [-8, -3, -12].
3. Identify the first state that makes the second result incorrect.
4. Propose a correction.
5. Trace the corrected algorithm using a single-item collection and a collection containing repeated maximum values.

**Self-check:** Initializing maximum to zero fails when all values are negative. Initializing it to the first item is appropriate when the collection is known to be non-empty; otherwise, handle the empty case first.

## 13. Knowledge check

1. What is program state?
2. Why should trace-table columns be selected carefully?
3. What is the difference between tracing a counter and an accumulator?
4. Why does an inner loop complete before an outer loop advances?
5. How can a trace reveal an off-by-one error?
6. What is the first-incorrect-step technique?
7. Does a successful dry run prove an algorithm is correct?

### Answer guidance
1. The current values and relevant execution position of an algorithm.
2. Columns should expose the values and decisions needed to understand the behaviour without unnecessary clutter.
3. A counter tracks occurrences; an accumulator combines values.
4. That is the defined execution order of nested loops.
5. It reveals a skipped or extra index/iteration at a boundary.
6. Find the earliest point where actual execution diverges from expected behaviour.
7. No. It verifies only selected scenarios and must be combined with broader reasoning and testing.

## 14. Session summary

Trace tables make state changes visible. Choose useful variables, trace conditions and loops in execution order, and use the first incorrect step to locate logic defects. Include boundary and invalid scenarios, not only successful examples.

### Key terms
| Term | Meaning |
|---|---|
| Dry run | Manual execution of an algorithm with selected inputs |
| Trace table | A table recording variable values and decisions |
| Program state | Current variable values and execution context |
| Iteration | One repetition of a loop |
| Boundary value | A value at or near a decision limit |
| Off-by-one error | A defect involving an incorrect count or index boundary |
| Debugging | Finding and correcting defects |

## 15. Further learning
- [Python Tutor](https://pythontutor.com/): visualize execution and variable changes.
- [VisuAlgo](https://visualgo.net/): step-by-step algorithm visualizations.
- [Python documentation — Control flow](https://docs.python.org/3/tutorial/controlflow.html): later reference for executable loops and conditions.

## 16. Continue learning

**Next session:** [Session 03I — Test-Case Design and Logical Validation](session-03i-test-case-design-and-logical-validation.md).

[Return to Module 03 overview](README.md).
