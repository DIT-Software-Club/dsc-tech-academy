# Session 03D — Pattern Recognition

## 1. Lesson overview
Pattern recognition identifies meaningful similarities, repeated actions, relationships or structures across examples. It can reveal opportunities to reuse a solution or simplify an algorithm. Superficial similarity does not prove two cases should be treated identically.

## 2. Learning objectives
Identify repeated steps, distinguish relevant from irrelevant differences, express a pattern as a general rule, identify exceptions and decide when reuse is appropriate.

## 3. Finding repeated structure
Imagine an application validates event registration, library membership and student profile update forms. Each may check that mandatory fields are present. This is a reusable validation pattern.

But other rules differ: event registration may check capacity; library membership may check eligibility; profile updates may verify ownership. Reuse the common rule without pretending the complete processes are identical.

| Case | Common structure | Important difference |
|---|---|---|
| Event registration | Check required identity fields | Check event capacity |
| Library borrowing | Check required identity fields | Check account and copy eligibility |
| Profile update | Check required identity fields | Verify user authorization |

## 4. Common algorithmic patterns
**Counting:** initialize a counter, examine each value, increase when a condition is true, report the count.

**Accumulation:** initialize a running total, process each item, add its contribution, report the total.

**Search:** examine candidates, compare each with the target, stop on a match or report no match after all candidates are checked.

Implementation and efficiency depend on data and requirements.

## 5. Worked example: count passing students
Assume scores are validated and 50 is the pass threshold. Input: 42, 50, 68, 37, 81. Start count at 0. Values 50, 68 and 81 satisfy the condition, so result is 3.

    passedCount ← 0
    FOR EACH score IN scores
        IF score >= 50 THEN
            passedCount ← passedCount + 1
        END IF
    END FOR
    OUTPUT passedCount

If the list is empty, result should be zero. If scores are not validated, invalid values need an explicit policy.

## 6. Generalizing without overgeneralizing
1. List several concrete examples.
2. Mark steps that are genuinely common.
3. Identify differences that change the result.
4. Write a rule covering the common case.
5. Document exceptions.
6. Test against ordinary and unusual examples.

Do not generalize from one example when the domain contains important variation. Correlation does not prove causation.

## 7. Guided exercise
A shop applies different rules to physical goods, digital products and subscriptions. List common purchase steps, identify important differences, propose one reusable checkout step and identify a case that should not use it. Write a general rule and test it against all three types.

## 8. Knowledge check
1. What makes a pattern meaningful?
2. Why is it dangerous to ignore exceptions?
3. Difference between reusable pattern and identical complete solution?
4. Describe counting and accumulation.
5. How can you test whether a general rule is too broad?

## 9. Summary
Pattern recognition identifies useful repetition and relationships. Comparison, counting, accumulation and search patterns help express common structures. Sound generalization preserves meaningful differences and handles exceptions.

**Next:** [Session 03E — Abstraction and Generalization](session-03e-abstraction-and-generalization.md).
