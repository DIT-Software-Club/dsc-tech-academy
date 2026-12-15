# Student Grading — Problem-Solving Demonstration

## Purpose
This small example connects the Module 03 reasoning process to a runnable Python implementation. Read the analysis before running the code. The grading thresholds below are fictional teaching rules, not an official DIT or national grading scale.

## 1. Problem statement
Given one numeric score, determine whether it is valid and, if valid, classify it according to the agreed illustrative grade bands. Invalid scores must not receive a grade.

## 2. Requirements and assumptions
- Input is one numeric score.
- Valid range is inclusive: 0 to 100.
- 80–100: A; 70–79: B; 60–69: C; 50–59: D; 0–49: F.
- Non-numeric input is invalid.
- Non-finite numeric values such as NaN and infinity are invalid.
- The example does not calculate GPA, weighted marks or official academic results.

## 3. Decomposition
1. Receive the input.
2. Validate that it is numeric.
3. Validate the permitted range.
4. Select the matching grade band.
5. Return a clear result.

## 4. Algorithm

    INPUT score
    IF score is not numeric THEN
        OUTPUT "Invalid score"
    ELSE IF score < 0 OR score > 100 THEN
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

## 5. Run the program
From this directory, run:

    python student_grading.py

On some systems use python3. Follow the prompts. Try 49, 50, 79, 80, 100, -1, 101, a non-numeric value, `nan` and `inf`.

## 6. Run automated tests

    python -m unittest -v

Expected result: all tests pass, including rejection of non-finite numeric input. If Python is not installed, use the official [Python downloads](https://www.python.org/downloads/) and verify the interpreter command.

## 7. Trace and test
| Input | Expected result | Reason |
|---:|---|---|
| -1 | Invalid score | Below minimum |
| 0 | F | Lowest valid score |
| 49 | F | Immediately below pass boundary |
| 50 | D | Pass boundary |
| 79 | B | Immediately below A boundary |
| 80 | A | A boundary |
| 100 | A | Highest valid score |
| 101 | Invalid score | Above maximum |
| abc | Invalid score | Not numeric |
| nan | Invalid score | Not a finite number |
| inf | Invalid score | Not a finite number |

## 8. Experiments
1. Change the pass threshold and identify every affected test.
2. Add a new requirement for decimal scores and decide whether the current implementation supports it.
3. Explain why the order of grade conditions matters.
4. Add tests before changing the implementation.

**Next:** Return to [Module 03](../../README.md).
