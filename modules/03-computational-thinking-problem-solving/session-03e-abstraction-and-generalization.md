# Session 03E — Abstraction and Generalization

## 1. Lesson overview
Abstraction manages complexity by constructing a model that includes information needed for a particular purpose. Generalization expresses a rule that applies to a class of cases. Both can produce incorrect designs when important details or exceptions are ignored.

## 2. Learning objectives
Explain purpose-dependent abstraction, select relevant details, create a simple model, state what it excludes, distinguish abstraction from generalization and identify risks of oversimplification.

## 3. Abstraction depends on purpose
For checking event eligibility, a student record may need student identifier, enrollment status and event registration status. For calculating tuition, different attributes are required. There is no single model containing only universally important details. Importance depends on the question.

## 4. Build a model
1. State the question the model must answer.
2. Identify entities.
3. List attributes that affect the answer.
4. Identify relationships and rules.
5. Exclude details that do not affect this purpose.
6. Record assumptions and omitted behaviour.
7. Test against representative examples.

A library availability model may represent a book title, physical copies and each copy's status. It may omit cover colour. It must not omit copy identity if multiple copies have different availability.

## 5. Levels of abstraction
- High-level: what the system does and who uses it.
- Process: major activities and relationships.
- Logical: data, rules and responsibilities.
- Implementation: language constructs, storage, network calls and device details.

Moving between levels helps communication. A high-level diagram is not enough when debugging a specific failure.

## 6. Abstraction versus generalization
Abstraction selects relevant information for a purpose. Generalization identifies a rule that applies across multiple cases.

Example: for a pass/fail decision, model a validated score and pass threshold. A generalization may say any course using the same policy treats a score at or above the threshold as a pass. This is valid only if the courses share that policy.

## 7. Worked example: checkout total
A simple model includes unit price, quantity, eligible discount and final total.

    subtotal = sum(unitPrice × quantity)
    total = subtotal - eligibleDiscount

Assumptions: same currency; positive whole-number quantities; valid discount not exceeding subtotal; tax and delivery excluded. If tax or shipping is part of the payable amount, excluding it makes the model incomplete. A real checkout must define currency precision, tax, shipping, promotions, refunds and rounding.

## 8. Risks of poor abstraction
Omitting a requirement that changes the outcome; hiding security/privacy constraints; treating distinct roles as identical; ignoring failure states; assuming one country's rules apply everywhere; or using a model outside its intended purpose.

## 9. Guided exercise
Create two models of a student: one for event eligibility, another for academic performance. For each list entities, attributes, rules, excluded details and assumptions. Explain why an attribute may be essential in one model but irrelevant in the other.

## 10. Knowledge check
1. Why is abstraction purpose-dependent?
2. Difference between abstraction and generalization?
3. Give an example of a harmful omission.
4. Why document assumptions?
5. When should you move to a lower abstraction level?

## 11. Summary
Abstraction creates a useful simplified representation without losing information needed for the task. Generalization expresses shared rules across cases. Both require evidence, a clear purpose and explicit limitations.

**Next:** [Session 03F — Algorithm Design Techniques](session-03f-algorithm-design-techniques.md).
