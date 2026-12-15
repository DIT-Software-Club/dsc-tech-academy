# Session 03I — Test-Case Design and Logical Validation

## 1. Session overview

Testing checks a solution using selected inputs and expected outcomes. Logical validation asks whether the algorithm and its rules correctly satisfy the problem requirements.

A test case is more than an input value. It should identify the starting conditions, input, expected result and the requirement being checked. Comparing actual and expected results helps reveal defects.

This session develops equivalence partitioning, boundary-value analysis, decision tables, negative testing, risk-based prioritization, requirement traceability and defect reporting.

### Prerequisites
- Sessions 03B, 03F, 03G and 03H.
- Ability to write and trace a basic algorithm.

### Learning objectives
You should be able to:
1. Distinguish verification and validation.
2. Derive tests from requirements and acceptance criteria.
3. Apply equivalence partitioning and boundary-value analysis.
4. Design decision-table tests for combinations of conditions.
5. Include negative and exceptional tests.
6. Prioritize tests using risk.
7. Track requirement coverage and report defects clearly.

## 2. Verification and validation

- **Verification:** are we building the solution according to its specified requirements?
- **Validation:** does the solution meet the actual need and intended purpose?

Example:
- A registration form correctly enforces every written field rule: verification.
- Students can successfully complete the intended registration process and receive a clear outcome: validation.

A solution can pass its written specification but still fail users if the specification misunderstood their real need.

## 3. Derive tests from requirements

Start with a clear requirement.

Example requirement:
“The system shall accept a mark from 0 to 100 inclusive. It shall reject values outside this range.”

Derive:
- Valid lower boundary: 0.
- Valid upper boundary: 100.
- Just below lower boundary: -1.
- Just above upper boundary: 101.
- Typical valid value: 65.
- Invalid type or missing value, if the interface permits those inputs.

A test must state the expected result before execution. Otherwise, it is easy to reinterpret unexpected behaviour as acceptable.

### Test-case template

| Field | Meaning |
|---|---|
| Test ID | Unique identifier |
| Requirement ID | Requirement being verified |
| Preconditions | Required starting state |
| Input | Exact data supplied |
| Steps | Action performed |
| Expected result | Defined correct outcome |
| Actual result | Observed outcome |
| Status | Pass, fail or blocked |
| Evidence | Screenshot, log or other record where appropriate |

## 4. Equivalence partitioning

Equivalence partitioning divides inputs into groups expected to behave similarly. Select representative values from each group.

For a mark range of 0–100 inclusive:

| Partition | Example value | Expected behaviour |
|---|---:|---|
| Below range | -10 | Reject |
| Valid range | 65 | Accept |
| Above range | 110 | Reject |

Other useful partitions may include:
- Missing input.
- Non-numeric input.
- Decimal value where only whole numbers are allowed.
- Extremely large value.
- Whitespace-only text.

Partitions depend on the requirement. Do not assume that all invalid inputs belong to one group if they produce different handling.

## 5. Boundary-value analysis

Defects often occur at the edges of allowed ranges.

For 0–100 inclusive, useful boundary tests are:

| Test | Input | Expected |
|---|---:|---|
| Just below lower boundary | -1 | Reject |
| Lower boundary | 0 | Accept |
| Just above lower boundary | 1 | Accept |
| Just below upper boundary | 99 | Accept |
| Upper boundary | 100 | Accept |
| Just above upper boundary | 101 | Reject |

The exact values depend on the input type. For a date range, test the last allowed date and the first disallowed date. For a quantity, consider zero, one, maximum permitted and one above maximum.

## 6. Decision-table testing

A decision table helps when the outcome depends on combinations of conditions.

Example: course registration requires an active account, satisfied prerequisites and available capacity.

| Rule | Account active? | Prerequisite met? | Capacity available? | Expected result |
|---|---|---|---|---|
| R1 | Yes | Yes | Yes | Approve |
| R2 | No | Yes | Yes | Reject: inactive account |
| R3 | Yes | No | Yes | Reject: prerequisite missing |
| R4 | Yes | Yes | No | Reject: course full |
| R5 | No | No | Yes | Reject; report applicable reasons according to policy |
| R6 | Yes | No | No | Reject; prerequisite and capacity conditions fail |

A decision table makes combinations visible and reduces the risk of testing only the happy path. Define whether the system reports the first failure or all applicable failures.

## 7. Negative and exceptional testing

Negative testing checks how a solution behaves when it receives invalid, unexpected or disallowed input.

Examples:
- Empty required field.
- Unknown student ID.
- Duplicate registration.
- Expired registration period.
- Negative quantity.
- Unauthorized user.
- Payment declined.
- External service unavailable.
- Repeated submission after a timeout.

A robust solution should fail safely and communicate a useful result. It should not expose private data, create duplicate transactions or report success when the operation did not complete.

## 8. Coverage and traceability

A coverage matrix links requirements to test cases.

| Requirement | Test cases | Coverage status |
|---|---|---|
| FR-01: accept valid mark | TC-01, TC-02 | Covered |
| FR-02: reject out-of-range mark | TC-03, TC-04 | Covered |
| FR-03: require a value | TC-05 | Covered |
| NFR-01: unauthorized access denied | TC-06 | Covered |

Coverage means a requirement has one or more relevant tests. It does not guarantee that the tests are sufficient or that the requirement itself is correct.

Review for:
- Requirements with no tests.
- Tests not linked to any requirement.
- Requirements with only happy-path tests.
- Acceptance criteria that cannot be measured.
- Tests whose expected result is unclear.

## 9. Risk-based prioritization

When time is limited, test the most consequential risks first.

Consider:
- **Impact:** how serious would failure be?
- **Likelihood:** how likely is the failure?
- **Exposure:** how many users or transactions may be affected?
- **Detectability:** how easily would the defect be noticed?

Example:

| Risk | Impact | Likelihood | Priority |
|---|---|---|---|
| Unauthorized access to student records | Very high | Medium | Highest |
| Duplicate payment or order | Very high | Medium | Highest |
| Incorrect status label | Medium | Medium | Normal |
| Minor spacing inconsistency | Low | High | Lower |

This is a qualitative example. A real team should agree on a consistent scoring scale. Security, privacy, safety and financial integrity risks must not be ignored merely because they are harder to test.

## 10. Worked example — validate an ATM withdrawal algorithm

### Requirements for this learning model
- The account must be active.
- The amount must be positive.
- The amount must not exceed the available balance.
- The amount must comply with an illustrative withdrawal limit.
- A successful withdrawal reduces the balance and produces a confirmation.

A real banking system must additionally enforce authorization, secure transaction handling, audit controls, currency rules, cash availability and bank-specific policies. The example is not a real banking specification.

### Derive test cases

Assume for this exercise: starting balance = 100,000 and maximum withdrawal = 50,000.

| ID | Account active? | Amount | Balance | Expected result |
|---|---|---:|---:|---|
| TC-01 | Yes | 10,000 | 100,000 | Approve; balance 90,000 |
| TC-02 | No | 10,000 | 100,000 | Reject inactive account |
| TC-03 | Yes | 0 | 100,000 | Reject non-positive amount |
| TC-04 | Yes | -5,000 | 100,000 | Reject invalid amount |
| TC-05 | Yes | 100,001 | 100,000 | Reject insufficient balance |
| TC-06 | Yes | 50,000 | 100,000 | Accept if all other rules pass |
| TC-07 | Yes | 50,001 | 100,000 | Reject limit exceeded |
| TC-08 | Yes | 100,000 | 100,000 | Reject if maximum limit is 50,000 |

### Logical validation

A correct decision order should not debit the account before all required checks pass. The balance update must occur only after the withdrawal is authorized and the transaction can be committed safely.

Also consider duplicate requests: if the user retries after a network timeout, the system must not debit twice for one intended withdrawal. This is a transaction-integrity concern, not just a form-validation concern.

## 11. Defect reporting

A useful defect report enables another person to reproduce and investigate the problem.

Example:

| Field | Example |
|---|---|
| Defect ID | BUG-004 |
| Summary | Mark equal to 50 is classified as below pass mark |
| Preconditions | Grading rule uses inclusive threshold of 50 |
| Steps | Submit mark 50 |
| Expected | Pass |
| Actual | Below pass mark |
| Severity | Major for grading correctness |
| Evidence | Test input and observed output |
| Status | Open |

Severity describes impact. Priority describes how urgently the defect should be addressed. A defect can be high severity but have a different scheduling priority depending on context and exposure.

## 12. Common testing mistakes

1. Testing only typical successful values.
2. Missing exact boundary values.
3. Writing expected results after seeing actual results.
4. Failing to link tests to requirements.
5. Treating coverage as proof of correctness.
6. Ignoring invalid input and external failures.
7. Using ambiguous expected outcomes.
8. Failing to preserve evidence.
9. Prioritizing cosmetic issues above critical security or financial risks without justification.

## 13. Practical exercises

### Foundation — test a mark validator
A validator accepts integer marks from 0 to 100 inclusive.
1. Identify valid and invalid equivalence partitions.
2. Select at least six test values.
3. Include both boundaries and values just outside them.
4. State the expected result before running the algorithm.

**Self-check:** 0 and 100 are valid; -1 and 101 are invalid.

### Intermediate — decision table
A library loan is approved only if the borrower account is active, the book is borrowable, the book is available and the borrower is below the loan limit.
1. Create a decision table.
2. Identify meaningful combinations of conditions.
3. Write test cases for each important outcome.
4. Include missing borrower and missing book records.
5. Link every test to a requirement.

**Self-check:** A book being available does not make it borrowable if it is reference-only.

### Advanced — risk-based test plan
Design tests for an online checkout that includes cart validation, stock reservation, payment authorization and order confirmation.
1. Identify at least eight risks.
2. Prioritize them using impact and likelihood.
3. Create normal, boundary, negative and failure-path tests.
4. Build a requirement-to-test coverage matrix.
5. Write one defect report for a duplicate order or incorrect payment state.
6. Explain which failures must leave the order and payment state unchanged.

**Self-check:** A declined or unconfirmed payment must not be reported as a completed paid order. A retry must not create duplicate charges or orders.

## 14. Knowledge check

1. Distinguish verification and validation.
2. What is equivalence partitioning?
3. Why test values just below and above a boundary?
4. When is a decision table useful?
5. What is negative testing?
6. Does 100% requirement coverage guarantee correctness?
7. How does risk-based testing prioritize work?
8. What information makes a defect reproducible?

### Answer guidance
1. Verification checks conformance to specification; validation checks whether the solution meets the real need.
2. Dividing inputs into groups expected to behave similarly and selecting representative values.
3. They reveal boundary-condition defects such as incorrect comparison operators.
4. When outcomes depend on combinations of conditions.
5. Testing invalid, unexpected or disallowed inputs and failure conditions.
6. No. Requirements and tests may be incomplete or incorrect.
7. It prioritizes based on impact, likelihood and exposure.
8. Preconditions, exact steps, input, expected result, actual result and evidence.

## 15. Session summary

Effective test design starts from requirements and expected outcomes. Use equivalence partitions, boundary values, decision tables, negative tests and risk-based prioritization. Maintain traceability and report defects with enough detail to reproduce them.

### Key terms
| Term | Meaning |
|---|---|
| Verification | Checking conformance to specified requirements |
| Validation | Checking that the solution meets its intended need |
| Test case | Defined conditions, input, steps and expected outcome |
| Equivalence partition | Group of inputs expected to behave similarly |
| Boundary-value analysis | Testing values at and around limits |
| Decision table | Representation of condition combinations and outcomes |
| Negative testing | Testing invalid or failure conditions |
| Coverage | The extent to which requirements or behaviours are tested |
| Defect | A flaw that can cause incorrect behaviour |

## 16. Further learning
- [ISTQB](https://www.istqb.org/): foundational software-testing concepts.
- [OWASP Web Security Testing Guide](https://owasp.org/www-project-web-security-testing-guide/): security testing guidance.
- [Google Testing Blog](https://testing.googleblog.com/): testing strategy and engineering practices.

## 17. Continue learning

**Next session:** [Session 03J — Integrated Problem-Solving Project](session-03j-integrated-problem-solving-project.md).

[Return to Module 03 overview](README.md).
