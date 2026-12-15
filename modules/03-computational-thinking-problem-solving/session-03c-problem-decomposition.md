# Session 03C — Problem Decomposition

## 1. Lesson overview
A complex problem can be difficult to understand as one large task. Decomposition divides it into smaller parts with clear responsibilities. The parts must fit together, cover required behaviour and have understandable boundaries.

## 2. Learning objectives
Explain decomposition, identify major functions, create a hierarchical breakdown, define component inputs and outputs, identify dependencies and avoid duplicated or missing responsibilities.

## 3. Why decomposition helps
“Build registration” is too broad to plan, implement or test as one action. It may include event discovery, participant details, validation, capacity checks, confirmation and organizer management. Breaking it down helps identify missing requirements, assign work, test parts independently and change one area without unnecessarily changing unrelated areas.

## 4. Hierarchical decomposition

    Campus Event Registration
    ├── Event discovery
    │   ├── List published events
    │   └── View event details
    ├── Registration
    │   ├── Capture participant details
    │   ├── Validate details
    │   └── Check event capacity
    ├── Confirmation
    │   ├── Record confirmed registration
    │   └── Communicate outcome
    └── Organizer operations
        ├── View registrations
        └── Update event status

Each child contributes to its parent. A required capability without a place in the hierarchy may indicate an incomplete decomposition.

## 5. Functional decomposition and contracts
Checkout functions might include building cart, validating product availability, calculating item totals, applying discounts, calculating final amount, requesting payment authorization and recording outcome.

For each sub-problem define purpose, inputs, outputs, owned rules, errors and dependencies.

Example — Calculate subtotal:
- Inputs: validated cart lines with unit price and quantity.
- Output: subtotal.
- Rule: sum unit price multiplied by quantity for each valid line.
- Does not own: stock reservation, discount eligibility or payment.

Clear contracts prevent components applying different versions of the same rule.

## 6. Dependencies and ordering
Event details can be displayed independently of a registration. A capacity decision depends on current confirmed-registration count. Confirmation depends on a successful registration decision.

    Capture details → Validate details → Check capacity
                                          ↓
                               Record registration
                                          ↓
                                  Send outcome

If shared data changes between a check and update, recognize the consistency problem; later programming and database modules explore it.

## 7. Avoid poor decomposition
- Too broad: “Handle checkout” hides responsibilities.
- Too tiny: splitting every arithmetic operation creates unnecessary coordination.
- Overlapping: two components both own discount calculation.
- Missing: no component handles invalid payment response.
- Unbalanced: one sub-problem remains almost as complex as the original.
- Technology-led: splitting by framework before understanding responsibilities.

## 8. Worked example: ATM withdrawal
A simplified process includes reading account reference, verifying customer/session, validating amount, checking account status and balance, checking limits and cash availability, authorizing transaction, coordinating cash dispensing and recording outcome.

Cash dispensing and account debiting must be coordinated. A real ATM must handle partial failures, such as authorization succeeding while cash is not dispensed. This decomposition identifies a requirement; it is not a production banking protocol.

## 9. Guided exercise
Decompose an online checkout into 4–7 major functions. For each document purpose, inputs, outputs and one failure condition. Draw a hierarchy and dependency flow. Assign every requirement from Session 03B without duplication.

## 10. Knowledge check
1. Why is a hierarchy useful?
2. What belongs in a component contract?
3. What is a dependency?
4. Give an example of overlapping responsibilities.
5. Why include failure paths?

## 11. Summary
Decomposition transforms a broad problem into coherent responsibilities. Hierarchies show structure; functional breakdowns show work; contracts define boundaries; dependency analysis explains ordering.

**Next:** [Session 03D — Pattern Recognition](session-03d-pattern-recognition.md).
