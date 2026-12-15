# Session 03D — Pattern Recognition

## 1. Session overview

Pattern recognition is the process of identifying meaningful similarities, repetition, trends or relationships in information and processes. It helps you understand what is common across multiple cases, reuse a suitable approach and identify unusual cases that need different handling.

In software problem-solving, patterns may appear in:
- Repeated steps in a business process.
- Similar rules applied to many records.
- Trends in numerical or time-based data.
- Repeated structures in a sequence.
- Common validation or error-handling requirements.

A pattern is useful only when the similarity is real and relevant. Superficial resemblance does not prove that two cases should follow the same rule.

### Prerequisites

- Session 03A — Introduction to Computational Thinking.
- Session 03B — Problem Identification and Analysis.
- Session 03C — Problem Decomposition.

### Learning objectives

By the end, you should be able to:
1. Identify repetition in a process, dataset or sequence.
2. Distinguish a meaningful pattern from coincidence.
3. Recognize counting, accumulation, searching and validation patterns.
4. Describe a pattern as a general rule.
5. Identify exceptions and conditions under which a pattern is valid.
6. Use simple tables and dry runs to verify a suspected pattern.

---

## 2. What counts as a pattern?

A pattern is a repeated or related structure that can be described consistently.

Examples:
- Every event registration requires a participant identifier and a valid event.
- Each invoice line has a quantity, unit price and line total.
- A service request moves through received, reviewed and completed states.
- A sequence increases by the same amount each time.
- A process repeats until all records have been examined.

A pattern may be:
- **Structural:** similar fields or parts appear in different records.
- **Behavioural:** the same action or decision is repeated.
- **Numerical:** values follow a mathematical relationship.
- **Temporal:** events recur over time.
- **Procedural:** the same steps are followed for different inputs.

### Pattern versus coincidence

Suppose three students arrive at a service desk at 09:00. That alone does not prove that students always arrive at 09:00. The observation may be accidental or based on a small sample.

Before treating a similarity as a pattern, ask:
1. How many observations support it?
2. Are the observations independent and representative?
3. Could another factor explain the similarity?
4. Does the pattern continue when new cases are examined?
5. Are there exceptions or different operating conditions?

In data analysis, correlation or repetition alone does not prove causation.

---

## 3. Recognizing patterns in processes

Consider three services:

| Service | Steps |
|---|---|
| Borrow a library book | Identify borrower → Check account → Check book → Record loan |
| Register for an event | Identify participant → Check eligibility → Check capacity → Record registration |
| Request equipment | Identify requester → Check eligibility → Check equipment → Record allocation |

A shared structure appears:

1. Identify the requester.
2. Check eligibility.
3. Check resource availability.
4. Record an approved transaction.

This pattern can guide a reusable high-level process. However, each service still has domain-specific rules. A library borrowing limit is not the same as event capacity or equipment authorization.

**General rule:** reuse the shared structure, but keep the rules that genuinely differ explicit.

---

## 4. Recognizing patterns in numerical data

### 4.1 Constant difference

Sequence: 5, 8, 11, 14, 17

Differences:

| Current value | Next value | Difference |
|---:|---:|---:|
| 5 | 8 | +3 |
| 8 | 11 | +3 |
| 11 | 14 | +3 |
| 14 | 17 | +3 |

The observed pattern is “add 3”. A possible next value is 20.

Do not assume that a short sequence has only one possible rule. Many mathematical rules can fit a limited number of values. State the simplest rule supported by the context, and seek more evidence where correctness matters.

### 4.2 Multiplicative pattern

Sequence: 2, 4, 8, 16, 32.

Each value is multiplied by 2 to obtain the next value. The rule differs from adding a constant.

### 4.3 Repeating pattern

Sequence: A, B, C, A, B, C, A, B, C.

The three-item group repeats. A process might use this to rotate tasks, but a real scheduling rule may also need to account for availability and fairness.

---

## 5. Common computational patterns

Recognizing common patterns helps you describe a solution without treating every problem as completely new.

### 5.1 Counting

Counting determines how many items satisfy a condition.

Example: count registrations that have been approved.

```text
SET approved_count = 0

FOR each registration
    IF registration status is "Approved"
        approved_count = approved_count + 1
    END IF
END FOR

DISPLAY approved_count
```

The important pattern is:
- Start a counter at zero.
- Examine each item.
- Increase the counter when the condition is true.
- Report the final count.

Dry run:

| Registration | Status | Condition true? | approved_count |
|---|---|---|---:|
| R01 | Approved | Yes | 1 |
| R02 | Pending | No | 1 |
| R03 | Approved | Yes | 2 |
| R04 | Rejected | No | 2 |

Result: 2 approved registrations.

### 5.2 Accumulation

Accumulation combines values into a running total.

Example: calculate the total value of invoice lines.

```text
SET total = 0

FOR each invoice_line
    line_total = invoice_line.quantity * invoice_line.unit_price
    total = total + line_total
END FOR

DISPLAY total
```

Dry run using quantities and unit prices:

| Line | Quantity | Unit price | Line total | Running total |
|---|---:|---:|---:|---:|
| A | 2 | 5,000 | 10,000 | 10,000 |
| B | 1 | 8,000 | 8,000 | 18,000 |
| C | 3 | 2,000 | 6,000 | 24,000 |

Counting and accumulation are related but different:
- Counting adds one for each matching item.
- Accumulation adds a value that may vary for each item.

### 5.3 Searching

Searching finds an item that matches a target.

A simple linear search checks items one by one:

```text
SET found = false
SET position = -1

FOR index from 0 to number_of_items - 1
    IF items[index] equals target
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
```

Example: search for 12 in [7, 4, 12, 9].

| Index | Value | Equals 12? | Result |
|---:|---:|---|---|
| 0 | 7 | No | Continue |
| 1 | 4 | No | Continue |
| 2 | 12 | Yes | Found at index 2 |

The search stops once the target is found. If the target is absent, all items are examined.

### 5.4 Validation

Validation checks whether information satisfies a rule.

Examples:
- A quantity must be a positive whole number.
- An email field must satisfy the agreed format rules.
- A registration must refer to an existing event.
- A date must fall within an allowed period.

A repeated validation pattern can be shared, but the actual rule must remain explicit.

---

## 6. Recognize exceptions before generalizing

Consider a process that checks whether a student may borrow a book. Most books can be borrowed, but reference books cannot leave the library.

A careless generalization says: “If the book is available, approve borrowing.”

A safer rule says: “Approve only if the book exists, is available, is borrowable, and the student satisfies the borrowing rules.”

The exception is not an insignificant detail. It changes the result.

Use an exception table:

| General pattern | Possible exception | Required handling |
|---|---|---|
| Every request is reviewed | Some request types need specialist approval | Route to the correct reviewer |
| Available items can be allocated | Item is reserved for another person | Do not allocate |
| Valid records are processed | Record is duplicated | Apply duplicate policy |
| A loop examines all entries | An entry is malformed | Reject, skip or report according to an explicit rule |

A robust pattern description includes both the common rule and the conditions under which it does not apply.

---

## 7. Worked example — analyze service-desk requests

A service desk receives requests with a category, submission date, status and priority.

### Step 1: Inspect sample records

| ID | Category | Priority | Status |
|---|---|---|---|
| Q01 | Account access | High | Open |
| Q02 | Software setup | Normal | Open |
| Q03 | Account access | High | Closed |
| Q04 | Network access | Normal | Open |
| Q05 | Account access | High | Open |

### Step 2: Identify observations

- Account-access requests appear three times.
- High-priority requests appear three times.
- Two high-priority requests are open.
- One high-priority request is closed.

### Step 3: Form a cautious hypothesis

Account-access requests may be a frequent category. This small sample is not enough to conclude that account access is the most common issue over an entire semester.

### Step 4: Define useful patterns

- Count requests by category.
- Count open requests by priority.
- Search for a request by ID.
- Reuse a validation rule for required fields.

### Step 5: Define exceptions

- A closed request should not be counted as open.
- A missing priority value should not silently be treated as normal.
- Duplicate request IDs should be investigated.
- High priority must have an agreed definition.

### Step 6: State what evidence is still needed

Analyze a representative time period, check data quality and agree on category definitions before making staffing or policy decisions.

---

## 8. Common pattern-recognition mistakes

1. **Overgeneralizing from a small sample.** Gather sufficient and representative evidence.
2. **Confusing coincidence with a stable pattern.** Test the rule against additional cases.
3. **Ignoring exceptions.** Record conditions that change the outcome.
4. **Confusing counting with accumulation.** A counter increases by a defined unit; an accumulator adds varying values.
5. **Assuming repeated steps have identical rules.** Reuse the structure but preserve domain-specific conditions.
6. **Treating correlation as causation.** A relationship between variables does not by itself explain why it exists.
7. **Failing to define missing data.** Decide whether incomplete records are rejected, reported or handled another way.

---

## 9. Practical exercises

### Foundation — find patterns

Use this sequence: 4, 7, 10, 13, 16.

1. Calculate the difference between consecutive values.
2. Describe the simplest observed rule.
3. Predict the next two values.
4. Explain why more than one mathematical rule could fit a short sequence.
5. Identify a repeated step in a campus process.

**Self-check:** State the rule, not only the next number.

### Intermediate — distinguish counting and accumulation

A shop records these sales:

| Item | Quantity | Unit price |
|---|---:|---:|
| Notebook | 3 | 2,000 |
| Pen | 5 | 500 |
| Folder | 2 | 1,500 |
| Pencil | 4 | 300 |

1. Design a counting procedure for the number of product lines.
2. Design an accumulation procedure for total sales value.
3. Dry-run both procedures in a table.
4. Explain why the final line count differs from the total quantity sold.
5. Identify one invalid-data case and define its handling.

**Self-check:** The number of product lines is 4; the total quantity is 14. The sales value is calculated by multiplying each quantity by its unit price and adding the line totals.

### Advanced — test a suspected operational pattern

A campus help desk believes that network problems increase on Mondays.

1. Define the data fields needed to investigate the claim.
2. Explain how you would avoid counting duplicate incidents.
3. Choose a representative period and explain why one week may be insufficient.
4. Identify confounding factors such as semester start, planned maintenance or reporting changes.
5. Define how you would compare Monday with other weekdays.
6. State what evidence would support or weaken the claim.
7. Explain why the observed pattern would not automatically prove its cause.

**Self-check:** Your method should compare like with like and distinguish the number of reported incidents from the actual number of technical failures.

---

## 10. Knowledge check

1. What is a pattern?
2. Why is a repeated observation not always a reliable pattern?
3. Distinguish counting from accumulation.
4. How does linear search work?
5. Why must exceptions be recorded?
6. Can two processes share a pattern but still require different rules?
7. Why does correlation not prove causation?

### Answer guidance

1. A meaningful repeated or related structure, behaviour, trend or relationship.
2. It may be coincidence, a biased sample or the result of an unexamined factor.
3. Counting increments a counter for matching items; accumulation adds values to a running total.
4. It checks each item in order until the target is found or the collection is exhausted.
5. Exceptions can change the correct outcome and invalidate an overgeneralized rule.
6. Yes. The common structure can be reused while domain-specific conditions remain separate.
7. Other factors may explain the relationship; additional evidence and analysis are required.

---

## 11. Session summary

Pattern recognition identifies meaningful similarities in processes, data and sequences. It supports reusable reasoning such as counting, accumulation, searching and validation. A reliable pattern description must state its conditions, evidence and exceptions. Do not generalize from coincidence or a small, biased sample.

### Key terms

| Term | Meaning |
|---|---|
| Pattern | A meaningful repeated or related structure |
| General rule | A statement describing what is common across cases |
| Exception | A case that does not follow the general rule |
| Counter | A variable used to count occurrences |
| Accumulator | A variable used to combine values |
| Linear search | Checking items sequentially for a target |
| Validation | Checking whether information satisfies defined rules |
| Correlation | A statistical relationship between variables |

## 12. Further learning

- [Khan Academy — Statistics and probability](https://www.khanacademy.org/math/statistics-probability): interpreting data and relationships.
- [VisuAlgo](https://visualgo.net/): visual algorithm demonstrations, including searching.
- [CS Unplugged](https://www.csunplugged.org/en/): practical pattern and data activities.

## 13. Continue learning

**Next session:** [Session 03E — Abstraction and Generalization](session-03e-abstraction-and-generalization.md).

[Return to Module 03 overview](README.md).
