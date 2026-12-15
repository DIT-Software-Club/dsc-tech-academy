# Session 03F — Algorithm Design Techniques

## 1. Session overview

An algorithm is a finite, ordered and sufficiently precise procedure for solving a problem. Algorithm design translates requirements and models into steps that can be followed, reviewed and tested before implementation in a programming language.

A useful algorithm defines its inputs, outputs, decisions, repetition, termination conditions and important failure cases. This session develops the sequence, selection and iteration concepts introduced in Module 01, then applies counters, accumulators, searching, filtering, nested logic and introductory efficiency analysis.

### Prerequisites
- Sessions 03A–03E.
- Basic understanding of pseudocode, flowcharts and the three control structures.

### Learning objectives
You should be able to:
1. Describe the properties of a useful algorithm.
2. Define inputs, outputs, preconditions and postconditions.
3. Use sequence, selection and iteration correctly.
4. Design counters, accumulators, searches, filters and maximum/minimum algorithms.
5. Handle nested decisions and loops.
6. Define termination and exceptional cases.
7. Reason about basic algorithm efficiency.

---

## 2. Properties of a useful algorithm

A useful algorithm has:
- **Defined inputs:** the information required to begin.
- **Defined outputs:** the result or observable effect.
- **Definiteness:** every instruction has a clear meaning.
- **Finiteness:** it terminates after a finite number of steps for intended inputs.
- **Effectiveness:** each step can be carried out.
- **Correctness:** it produces the required result for inputs within its stated conditions.
- **Robustness:** it defines relevant invalid and exceptional situations.

An algorithm that works only for the successful path may be incomplete even if its normal example is correct.

## 3. Define a design contract

Before writing steps, record:

| Element | Question | Example: average mark |
|---|---|---|
| Inputs | What is supplied? | A collection of marks |
| Outputs | What is produced? | Average mark |
| Preconditions | What must be true before execution? | Collection is not empty; marks are valid |
| Postconditions | What must be true after success? | Average equals sum divided by count |
| Constraints | What rules must be respected? | Marks fall within the approved range |
| Failure outcomes | What happens when a rule fails? | Report invalid or empty input |

A contract makes assumptions visible. It also helps testers derive test cases.

## 4. Three fundamental control structures

### 4.1 Sequence

Instructions execute in order.

    RECEIVE quantity
    RECEIVE unit_price
    SET subtotal = quantity * unit_price
    DISPLAY subtotal

The calculation must happen after the values have been received and validated.

### 4.2 Selection

Selection chooses a path based on a condition.

    IF account_status = "Active"
        DISPLAY "Continue"
    ELSE
        DISPLAY "Account is not active"
    END IF

For multiple outcomes, order conditions carefully:

    IF score < 0 OR score > 100
        DISPLAY "Invalid score"
    ELSE IF score >= 70
        DISPLAY "Distinction"
    ELSE IF score >= 50
        DISPLAY "Pass"
    ELSE
        DISPLAY "Below pass mark"
    END IF

If the broad condition score >= 50 is checked before score >= 70, a high score may be classified too early.

### 4.3 Iteration

Iteration repeats instructions.

    FOR each item in collection
        DISPLAY item
    END FOR

A loop needs a starting state, a condition or collection boundary, a body, progress and a termination condition. Without progress toward termination, it may run forever.

## 5. Counters and accumulators

A **counter** counts occurrences:

    SET passed_count = 0
    FOR each mark
        IF mark >= pass_mark
            passed_count = passed_count + 1
        END IF
    END FOR

An **accumulator** combines values:

    SET total = 0
    FOR each mark
        total = total + mark
    END FOR

They can be combined to calculate an average:

    SET total = 0
    SET count = 0

    FOR each mark
        total = total + mark
        count = count + 1
    END FOR

    IF count = 0
        DISPLAY "No marks supplied"
    ELSE
        DISPLAY total / count
    END IF

The empty-input check prevents division by zero. A real grading process must also apply its approved grading policy and validate every mark.

## 6. Finding a maximum or minimum

To find the maximum in a non-empty collection:

    IF collection is empty
        DISPLAY "No values supplied"
    ELSE
        SET maximum = first value
        FOR each remaining value
            IF value > maximum
                maximum = value
            END IF
        END FOR
        DISPLAY maximum
    END IF

Why initialize with the first value rather than zero? Because all values might be negative. For [-8, -3, -12], zero is not the maximum value in the collection.

Dry run:

| Value examined | Current maximum | Update? |
|---:|---:|---|
| 6 | 6 | Initialize |
| 2 | 6 | No |
| 9 | 9 | Yes |
| 4 | 9 | No |

Result: 9.

## 7. Searching and filtering

### Linear search

Linear search checks items one by one:

    SET found = false
    SET position = -1

    FOR index from 0 to length(items) - 1
        IF items[index] = target
            SET found = true
            SET position = index
            STOP LOOP
        END IF
    END FOR

    IF found
        DISPLAY position
    ELSE
        DISPLAY "Not found"
    END IF

It works without requiring sorted data. If the target is absent, all items are examined.

### Filtering

Filtering collects every item that satisfies a condition:

    SET approved_items = empty collection
    FOR each item in items
        IF item.status = "Approved"
            ADD item TO approved_items
        END IF
    END FOR
    DISPLAY approved_items

Search may stop after one match; filtering normally examines all items.

## 8. Nested decisions and loops

A nested decision is a condition inside another condition:

    IF account_status = "Active"
        IF prerequisite_satisfied = true
            DISPLAY "Eligible to register"
        ELSE
            DISPLAY "Prerequisite not satisfied"
        END IF
    ELSE
        DISPLAY "Account is not active"
    END IF

A nested loop places one loop inside another. If one loop processes n students and an inner loop processes m courses for every student, the algorithm may perform n × m comparisons.

Nested structures are useful, but can become difficult to read. Use meaningful names, consistent indentation and clear responsibilities.

## 9. Algorithm design methodology

1. Restate the required outcome.
2. Identify inputs, outputs, constraints and assumptions.
3. Define valid and invalid input conditions.
4. Divide the task into logical steps.
5. Identify decisions and repeated actions.
6. Select suitable control structures.
7. Define initialization, progress and termination for every loop.
8. Write clear pseudocode.
9. Trace representative inputs manually.
10. Design normal, boundary and invalid test cases.
11. Refine unclear or duplicated logic.

Do not optimize prematurely. First create a correct and understandable algorithm.

## 10. Correctness, termination and loop reasoning

A **precondition** must be true before execution. A **postcondition** should be true after successful completion.

For an average calculation:
- Precondition: at least one valid mark is supplied.
- Postcondition: the result equals the sum of accepted marks divided by their count.

A **loop invariant** is a statement that remains true at a defined point in every iteration. For a running total, after processing the first k values, the total should equal the sum of those k values. When all values are processed, the total is the sum of the entire collection.

To reason about termination, identify what changes on each iteration and why that change eventually makes the loop condition false. If progress cannot be demonstrated, investigate a possible infinite loop.

## 11. Introductory algorithm efficiency

Efficiency describes resources such as time and memory. Big-O notation describes how resource requirements grow as input size grows; it is not an exact runtime measurement.

| Complexity | General interpretation | Example |
|---|---|---|
| O(1) | Constant work as input grows | Read one item by index |
| O(n) | Work grows approximately in proportion to n | Scan a list once |
| O(log n) | Work grows logarithmically | Binary search |
| O(n²) | Work may grow with the square of n | Compare every item with every other item |

**Linear search** checks items one by one and works on unsorted collections: worst-case O(n).

**Binary search** repeatedly halves the search interval and requires sorted data with a suitable access pattern: O(log n) comparisons in the usual analysis. Sorting itself has a cost, so binary search is not automatically the best choice.

If a loop processes n items and an inner loop processes n items for every outer iteration, the number of operations grows approximately as n × n, or O(n²).

## 12. Worked example — student grading summary

Assume a learning exercise uses marks from 0 to 100 and a pass threshold of 50. These are illustrative rules, not an official grading policy.

Requirements: reject an empty collection; reject invalid marks; calculate average; count passing marks; find the highest mark.

    RECEIVE marks
    IF marks is empty
        DISPLAY "No marks supplied"
        STOP
    END IF

    SET total = 0
    SET pass_count = 0
    SET highest = first mark

    FOR each mark in marks
        IF mark < 0 OR mark > 100
            DISPLAY "Invalid mark"
            STOP
        END IF

        total = total + mark

        IF mark >= 50
            pass_count = pass_count + 1
        END IF

        IF mark > highest
            highest = mark
        END IF
    END FOR

    average = total / number_of_marks
    DISPLAY average, pass_count, highest

For [45, 70, 80, 35]:

| Mark | Running total | Pass count | Highest |
|---:|---:|---:|---:|
| 45 | 45 | 0 | 45 |
| 70 | 115 | 1 | 70 |
| 80 | 195 | 2 | 80 |
| 35 | 230 | 2 | 80 |

Average = 230 / 4 = 57.5. Pass count = 2. Highest = 80.

This version stops at the first invalid mark. Another design could collect all validation errors before stopping. The correct behaviour depends on the requirement.

## 13. Common algorithm design mistakes

1. Missing input validation.
2. Checking broad conditions before more specific conditions.
3. Initializing a value incorrectly.
4. Off-by-one errors at the beginning or end of a collection.
5. Infinite loops caused by missing progress.
6. Division by zero.
7. Ignoring failure outcomes.
8. Optimizing before correctness.
9. Using unnecessary nested logic.

## 14. Practical exercises

### Foundation — sequence, selection and iteration
Design an algorithm that receives five numbers and displays the largest.
1. Define input and output.
2. Write pseudocode.
3. Explain how the initial maximum is selected.
4. Dry-run [4, 9, 2, 9, 1].
5. Test five equal values and five negative values.

**Self-check:** The sample result is 9. Do not assume zero is always a valid initial maximum.

### Intermediate — counters, accumulators and filtering
A transaction collection contains amount and status.
1. Calculate the total for completed transactions only.
2. Count pending transactions.
3. Find the largest completed transaction.
4. Define behaviour for empty input and invalid amounts.
5. Dry-run at least five records.

**Self-check:** Pending transactions must not contribute to the completed total. State how refunds or negative amounts are handled.

### Advanced — nested logic and efficiency
A system compares students with courses to identify eligible registrations.
1. Define required student and course information.
2. Design a nested-loop approach to inspect all pairs.
3. Apply account, prerequisite and capacity rules.
4. Define what happens when a course is full.
5. Estimate comparisons for n students and m courses.
6. Explain one safe way to reduce unnecessary comparisons.
7. Dry-run a small example and identify termination conditions.

**Self-check:** Comparing every student with every course creates n × m pairs. Any optimization must preserve the rules.

## 15. Knowledge check

1. What makes an algorithm finite and definite?
2. Distinguish sequence, selection and iteration.
3. Why is a counter different from an accumulator?
4. Why might initializing a maximum to zero be incorrect?
5. What condition is required for binary search?
6. What is a loop invariant?
7. What does O(n) describe?
8. How can a loop become infinite?

### Answer guidance
1. It has clear instructions and completes in a finite number of steps for intended inputs.
2. Sequence runs in order; selection chooses a path; iteration repeats work.
3. A counter counts occurrences; an accumulator combines values.
4. If all values are negative, zero is not the maximum in the collection.
5. The collection must be sorted and support the required access pattern.
6. A property that remains true at a defined point in every iteration.
7. Work that grows approximately in proportion to input size.
8. Its condition never becomes false, often because progress is missing or incorrect.

## 16. Session summary

Algorithm design translates requirements into precise, finite and testable steps. Choose control structures deliberately, use counters and accumulators correctly, define loop progress and termination, and validate normal, boundary and invalid cases. Establish correctness before optimizing.

### Key terms
| Term | Meaning |
|---|---|
| Algorithm | A finite, ordered and precise procedure |
| Precondition | A condition required before execution |
| Postcondition | A condition expected after successful execution |
| Counter | A variable used to count occurrences |
| Accumulator | A variable used to combine values |
| Linear search | Sequentially checking items for a target |
| Binary search | Repeatedly halving a sorted search interval |
| Loop invariant | A property that remains true during loop execution |
| Big-O notation | A description of how resource use grows with input size |

## 17. Further learning
- [VisuAlgo](https://visualgo.net/): interactive algorithm visualizations.
- [OpenDSA](https://opendsa-server.cs.vt.edu/): open learning material on algorithms and data structures.
- [Python documentation — Control flow](https://docs.python.org/3/tutorial/controlflow.html): later reference for executable syntax.

## 18. Continue learning

**Next session:** [Session 03G — Flowcharts and Pseudocode in Practice](session-03g-flowcharts-and-pseudocode-in-practice.md).

[Return to Module 03 overview](README.md).
