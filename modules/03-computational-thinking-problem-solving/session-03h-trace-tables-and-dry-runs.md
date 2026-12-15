# Session 03H — Trace Tables and Dry Runs

## 1. Lesson overview
A dry run is a manual execution of an algorithm using chosen inputs. A trace table records how variables and decisions change step by step. This helps detect logic errors before writing or running a program.

## 2. Learning objectives
Explain dry runs, track variables through sequence/selection/iteration, record condition results and outputs, identify incorrect updates and choose inputs that reveal different behaviours.

## 3. Program state
The state of an algorithm is information that can affect what happens next, such as current variable values and loop position. A trace table records selected parts of that state. Include the values needed to explain the algorithm.

## 4. Trace an accumulation

    total ← 0
    FOR EACH price IN [2000, 1500, 500]
        total ← total + price
    END FOR
    OUTPUT total

| Iteration | price | total before | total after |
|---:|---:|---:|---:|
| 1 | 2000 | 0 | 2000 |
| 2 | 1500 | 2000 | 3500 |
| 3 | 500 | 3500 | 4000 |

Expected output: 4000. Each step is visible, making it easier to locate the first incorrect update.

## 5. Trace a decision

    score ← 68
    IF score >= 50 THEN
        result ← "Pass"
    ELSE
        result ← "Not yet passed"
    END IF
    OUTPUT result

| Step | score | Condition | result |
|---|---:|---|---|
| Initial | 68 | — | Not assigned |
| Decision | 68 | True | — |
| Assignment | 68 | True | Pass |
| Output | 68 | True | Pass |

## 6. Trace a loop

    count ← 1
    WHILE count <= 3
        OUTPUT count
        count ← count + 1
    END WHILE

| Check | count before | count <= 3 | Output | count after |
|---:|---:|---|---:|---:|
| 1 | 1 | True | 1 | 2 |
| 2 | 2 | True | 2 | 3 |
| 3 | 3 | True | 3 | 4 |
| 4 | 4 | False | — | 4 |

Output: 1, 2, 3. The fourth check exits the loop. Do not confuse the last executed value with the value at the final failed condition check.

## 7. Detect a logic error
Suppose an average of three scores is calculated as total divided by 2. For 60, 70 and 80, total is 210 and the result becomes 105. The algorithm executes, but the divisor is wrong. The correct divisor is 3.

## 8. Choose useful dry-run inputs
Use ordinary input, smallest and largest valid input, values at decision boundaries, invalid input, empty input where allowed and repeated values. One successful example does not prove correctness.

## 9. Guided exercise
Dry-run this algorithm with scores 10, 20, 30, then repeat with 0, 50, 100.

    total ← 0
    count ← 0
    FOR EACH score IN inputScores
        IF score >= 50 THEN
            total ← total + score
            count ← count + 1
        END IF
    END FOR
    IF count = 0 THEN
        OUTPUT "No passing scores"
    ELSE
        OUTPUT total / count
    END IF

Create columns for current score, condition, total, count and output. Explain why the final decision is needed.

## 10. Knowledge check
1. What information belongs in a trace table?
2. Why include the final failed loop condition?
3. Can a dry run prove correctness for every possible input?
4. Difference between syntax and logic errors?
5. Which inputs test a pass boundary of 50?

## 11. Summary
Dry runs simulate execution without a computer. Trace tables record variable state, decisions and outputs. Use several carefully selected inputs; a trace provides evidence for tested cases, not a proof for every possible input.

**Next:** [Session 03I — Test-Case Design and Logical Validation](session-03i-test-case-design-and-logical-validation.md).
