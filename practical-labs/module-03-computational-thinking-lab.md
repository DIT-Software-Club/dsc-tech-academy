# Module 03 Practical Lab — Computational Thinking & Problem-Solving

## 1. Purpose
Practise analyzing a problem before implementation. You will create a problem statement, decompose a process, model its rules, design an algorithm, dry-run it and build a test matrix.

## 2. Preparation
You need completed Sessions 03A–03I, a notebook or text editor, paper or [diagrams.net](https://app.diagrams.net/) for flowcharts, and optionally a spreadsheet for trace tables. Create a folder named module-03-lab. Do not use real personal, financial or institutional data.

## 3. Lab A — Student grading
For this exercise only, use the fictional policy: scores from 0 through 100 are valid; 50 or above is a pass.

Tasks:
1. Write a problem statement.
2. Identify input, output, constraints and assumptions.
3. Write pseudocode to reject invalid scores and classify valid scores.
4. Draw a flowchart.
5. Trace scores 49, 50 and 100.
6. Test -1, 0, 49, 50, 51, 100 and 101.

Reference pseudocode:

    INPUT score
    IF score < 0 OR score > 100 THEN
        OUTPUT "Invalid score"
    ELSE IF score >= 50 THEN
        OUTPUT "Pass"
    ELSE
        OUTPUT "Not yet passed"
    END IF

Expected classifications: -1 invalid; 0 not yet passed; 49 not yet passed; 50 pass; 51 pass; 100 pass; 101 invalid.

## 4. Lab B — ATM withdrawal decision
Use fictional rules: amount must be positive, a multiple of 10, not exceed available balance and not exceed 500,000.

Tasks: list inputs, outputs and preconditions; decompose validation, balance checking and limit checking; write pseudocode with a clear rejection reason; create at least eight test cases; explain why this is only a decision model, not a real banking implementation. Do not use real account details or credentials.

## 5. Lab C — Checkout abstraction
Model a cart with product price and quantity. Identify the minimum information required to calculate a subtotal; define validation rules for price and quantity; write the accumulation algorithm; dry-run a cart with three items; state whether discounts, tax, delivery, inventory and payment are included; explain how excluding a required charge makes the model incomplete.

## 6. Lab D — Library borrowing decomposition
Break the process into identifying borrower, finding requested copy, checking account eligibility, checking copy availability, recording loan and communicating outcome. For each part, define inputs, outputs and one failure case. Draw a dependency flow and identify assumptions requiring confirmation from a real library policy.

## 7. Troubleshooting your reasoning

| Problem | Questions to ask |
|---|---|
| Algorithm has no invalid path | What can go wrong with each input? |
| Flowchart branches do not end | Does every path have a defined outcome? |
| Trace differs from expected | At which exact step did state first become incorrect? |
| Requirements conflict | Which stakeholder or policy can resolve the conflict? |
| Model is too complicated | Which details are necessary for this question? |
| Model is too simple | Which omitted detail changes the result? |

## 8. Lab submission checklist
- [ ] Problem statement and scope
- [ ] Stakeholders and requirements
- [ ] Inputs, processes and outputs
- [ ] Constraints and assumptions
- [ ] Decomposition and component contracts
- [ ] Pattern and abstraction notes
- [ ] Pseudocode and flowchart
- [ ] At least three trace tables (normal, boundary and invalid/exceptional)
- [ ] Test matrix with expected results
- [ ] Limitations and reflection

**Next:** [Module 03 Assignment](../assignments/module-03-problem-solving-assignment.md).
