# Session 03F — Algorithm Design Techniques

## 1. Lesson overview
An algorithm describes a finite and precise method for producing a result. A useful algorithm defines inputs, outputs, decisions, repetition, validation, termination and important failure outcomes.

## 2. Learning objectives
Identify inputs and outputs, define preconditions, design sequence/selection/iteration, use validation, reason about termination and distinguish correctness from efficiency.

## 3. Properties of a useful algorithm
- Input: clearly defined values.
- Output: defined results.
- Definiteness: each step is unambiguous.
- Finiteness: terminates after finite steps for supported inputs.
- Effectiveness: each step can be carried out.
- Correctness: results satisfy the specification.

An algorithm may be correct but inefficient, or efficient but solve the wrong problem. Correctness comes first.

## 4. Control structures
Sequence:

    READ unitPrice
    READ quantity
    subtotal ← unitPrice × quantity
    OUTPUT subtotal

Selection:

    IF balance >= amount THEN
        OUTPUT "Sufficient balance"
    ELSE
        OUTPUT "Insufficient balance"
    END IF

Iteration:

    total ← 0
    FOR EACH price IN prices
        total ← total + price
    END FOR
    OUTPUT total

Choose a loop that matches the task: known repetitions, each item in a collection, or repetition while a condition remains true.

## 5. Validation and guard conditions
Validation checks whether input satisfies defined rules. A guard prevents an operation when a required condition is not met.

    READ score
    IF score < 0 OR score > 100 THEN
        OUTPUT "Invalid score"
    ELSE
        IF score >= 50 THEN
            OUTPUT "Pass"
        ELSE
            OUTPUT "Not yet passed"
        END IF
    END IF

This example assumes numeric input. A real input process also needs a policy for non-numeric values.

## 6. Algorithm design process
1. Restate the problem and desired output.
2. List inputs, constraints and assumptions.
3. Define preconditions.
4. Define postconditions.
5. Select data and control structures.
6. Write steps in order.
7. Include invalid inputs and exceptional outcomes.
8. Check loops make progress and terminate.
9. Dry-run representative cases.
10. Refine unclear or duplicated steps.

## 7. Worked example: grade classification
For this teaching example only: 80–100 A; 70–79 B; 60–69 C; 50–59 D; 0–49 F. This is not an official academic grading scale.

    READ score
    IF score < 0 OR score > 100 THEN
        OUTPUT "Invalid score"
    ELSE IF score >= 80 THEN
        OUTPUT "A"
    ELSE IF score >= 70 THEN
        OUTPUT "B"
    ELSE IF score >= 60 THEN
        OUTPUT "C"
    ELSE IF score >= 50 THEN
        OUTPUT "D"
    ELSE
        OUTPUT "F"
    END IF

Order matters. Checking score >= 50 first would incorrectly classify 85 as D if execution stopped at the first true condition. Test 0, 49, 50, 59, 60, 69, 70, 79, 80, 100, -1 and 101.

## 8. Termination and progress
Every loop needs an initial state, continuation condition, update moving toward completion and a clear exit.

    count ← 1
    WHILE count <= 5
        OUTPUT count
        count ← count + 1
    END WHILE

Without the update, the loop may never terminate.

## 9. Compare alternative algorithms
Linear search examines items one by one and works even when a list is unsorted. Binary search repeatedly halves the search range but requires data ordered by the searched key. Never ignore an algorithm's preconditions.

## 10. Guided exercise
Design an ATM withdrawal decision algorithm. Include account existence/status, positive amount, allowed denomination, sufficient balance and daily limit. State missing rules as assumptions. This is a learning model, not a real banking protocol.

## 11. Knowledge check
1. What makes an algorithm finite?
2. Why are preconditions important?
3. How can a loop fail to terminate?
4. Why does selection order matter?
5. What precondition does binary search require?

## 12. Summary
Algorithm design converts requirements into finite, precise steps. Sequence, selection and iteration provide control flow; validation protects assumptions; preconditions and postconditions clarify correctness; dry runs expose mistakes.

**Next:** [Session 03G — Flowcharts and Pseudocode in Practice](session-03g-flowcharts-and-pseudocode-in-practice.md).
