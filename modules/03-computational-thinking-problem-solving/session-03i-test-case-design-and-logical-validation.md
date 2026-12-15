# Session 03I — Test-Case Design and Logical Validation

## 1. Lesson overview
Testing checks whether a solution behaves as required for selected inputs and conditions. Good test cases are derived from requirements, not chosen only because they are easy to run. This session introduces normal, boundary, invalid and edge cases, expected results and evidence-based validation.

## 2. Learning objectives
Distinguish verification from validation, derive tests from requirements, identify normal/boundary/invalid/edge cases, record expected and actual results, and use equivalence partitions and boundary-value analysis.

## 3. Verification and validation
- Verification: are we building the solution according to its specification?
- Validation: does the solution address the actual user need?

A system can satisfy a written specification based on a misunderstanding. Both questions matter.

## 4. Test-case structure
Record test ID, requirement, preconditions, input/action, expected result, actual result, status and evidence.

For an illustrative score range 0–100 and pass threshold 50:

| ID | Input | Expected result |
|---|---:|---|
| SCORE-01 | 75 | Valid; Pass |
| SCORE-02 | 50 | Valid; Pass |
| SCORE-03 | 49 | Valid; Not yet passed |
| SCORE-04 | 0 | Valid; Not yet passed |
| SCORE-05 | 100 | Valid; Pass |
| SCORE-06 | -1 | Invalid score |
| SCORE-07 | 101 | Invalid score |

These are teaching rules, not an official grading policy.

## 5. Categories of tests
- Normal cases: typical valid inputs.
- Boundary cases: values at or immediately around a limit.
- Invalid cases: inputs violating the specification.
- Edge cases: unusual but meaningful situations, such as empty lists, one-item lists, duplicate identifiers or no available inventory.

Categories can overlap.

## 6. Equivalence partitioning
Divide inputs into groups expected to behave similarly. For scores: below 0 is invalid; 0–49 is valid/not passed; 50–100 is valid/passed; above 100 is invalid. Choose representatives from each partition, then add boundary values to target likely mistakes.

## 7. Boundary-value analysis
Many defects occur at boundaries because of incorrect comparison operators or off-by-one errors. For pass threshold 50, test 49, 50 and 51. This distinguishes greater-than from greater-than-or-equal. For a quantity rule of 1–10, test 0, 1, 2, 9, 10 and 11.

## 8. Expected versus actual results
Expected results come from requirements. Actual results come from executing the solution. Do not change the expected result because implementation produced something else. If a requirement is unclear, resolve the ambiguity and update the specification.

A failed test is evidence of a mismatch. Record enough detail for another person to reproduce it.

## 9. Worked example: ATM rules
Assume fictional teaching rules: amount must be positive, a multiple of 10, not exceed balance and not exceed 500,000.

| Test | Balance | Amount | Expected |
|---|---:|---:|---|
| ATM-01 | 100,000 | 20,000 | Accept |
| ATM-02 | 100,000 | 0 | Reject: not positive |
| ATM-03 | 100,000 | -10 | Reject: not positive |
| ATM-04 | 100,000 | 25 | Reject: denomination |
| ATM-05 | 20,000 | 30,000 | Reject: insufficient balance |
| ATM-06 | 900,000 | 500,000 | Accept if other conditions pass |
| ATM-07 | 900,000 | 500,010 | Reject: exceeds limit |

These are fictional rules, not a real bank's policy.

## 10. Test coverage and limitations
A suite may cover many requirements and still miss an untested interaction. Consider combinations of user role, account status, input validity, resource availability and service failure. Prioritize high-impact outcomes such as money movement, access control and irreversible actions.

## 11. Guided exercise
Design at least 12 test cases for a library borrowing algorithm. Include valid borrower and available copy, borrower not found, inactive account, unavailable copy, missing identifier, duplicate request and policy boundaries. Label assumptions. State expected outcome and requirement for every case.

## 12. Knowledge check
1. Difference between verification and validation?
2. Why test values below and above a boundary?
3. What is an equivalence partition?
4. Why should expected results come from requirements?
5. Does a passing test suite prove there are no defects?

## 13. Summary
Test design converts requirements into reproducible checks. Equivalence partitioning reduces redundant cases; boundary analysis targets limit errors; invalid and edge cases reveal missing paths. Record expected outcomes before observing actual behaviour.

**Next:** [Session 03J — Integrated Problem-Solving Project](session-03j-integrated-problem-solving-project.md).
