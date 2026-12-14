# Python Foundations — Runnable Practice

This companion project supports **Module 01, Session 01B — Software and Programming**. It gives you a small Python program to run, inspect, modify and test after studying the lesson.

## Learning goals

By working through this project, you will practise:
- variables and basic data types;
- arithmetic expressions and operators;
- functions, parameters and return values;
- selection with `if` / `elif` / `else`;
- input validation and exceptions;
- test cases and automated unit tests.

## Requirements

- Python 3.10 or later.
- A terminal or command prompt.
- No third-party packages are required. The included `.gitignore` excludes generated Python bytecode and common virtual-environment folders from Git commits.

Check your Python version:

```bash
python --version
```

On some systems, use `python3 --version` instead.

## Run the program

From this folder, run:

```bash
python grade_calculator.py
```

Enter a learner name and a score from 0 to 100. The program validates the score and displays the corresponding grade category.

Example interaction:

```text
Learner name: Amina
Score (0-100): 78
Result for Amina
Score: 78.0
Grade: B
```

Your exact interaction depends on the values you enter.

## Understand the implementation

Open `grade_calculator.py` and follow these parts:

1. `calculate_grade(score)` receives a value and returns a grade category.
2. `parse_score(raw_score)` converts text to a number and rejects invalid or out-of-range values.
3. `main()` collects input, calls the functions and displays the result.
4. The `if __name__ == "__main__"` guard lets the file run as a program while still allowing its functions to be imported by tests.

The grade boundaries are an example policy for this exercise, not an official institutional grading scale:
- A: 80–100
- B: 70–79.99
- C: 60–69.99
- D: 50–59.99
- F: below 50

## Run automated tests

Run:

```bash
python -m unittest -v
```

The tests cover grade boundaries, invalid text, non-finite values and out-of-range scores. A passing test means the tested behaviour matched the assertions; it does not prove that every possible defect is absent.

## Experiments

1. Change one grade boundary and update the tests to match your new policy.
2. Add a function that calculates the average of three scores.
3. Reject a blank learner name.
4. Add a test for each new boundary and invalid input.
5. Trace the program manually and record the value of each variable at each step.

## Troubleshooting

- **`python` is not recognized:** try `python3`; otherwise install Python from the official source and ensure it is available on your PATH.
- **IndentationError:** check that statements inside functions and conditions use consistent indentation.
- **ValueError:** inspect where text is converted to a number and ensure invalid input is handled.
- **A test fails:** read the assertion and actual value, then inspect the relevant function. Do not change a test merely to hide a defect.

## Scope and safety

This is a command-line learning example. It does not store records, connect to a database or implement an institution's official grading policy. Use fictional names and scores only.

**Next:** return to [Module 01](../../README.md), then complete the [system analysis lab](../../../../practical-labs/module-01-system-analysis-lab.md) and independent assignment.
