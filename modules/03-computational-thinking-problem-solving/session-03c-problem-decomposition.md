# Session 03C — Problem Decomposition

## 1. Session overview

Problem decomposition is the process of dividing a complex problem into smaller, meaningful parts. Each part should have a clear responsibility and a defined relationship with the others. Decomposition makes a problem easier to understand, plan, assign, implement and test.

A poor decomposition merely creates many small tasks. A useful decomposition creates parts that fit together to achieve the required outcome without unnecessary overlap or hidden dependencies.

This session builds on the requirements and boundaries established in Session 03B. It introduces functional decomposition, hierarchical breakdown, component contracts, dependency mapping and introductory cohesion and coupling.

### Prerequisites

- Session 03A — Introduction to Computational Thinking.
- Session 03B — Problem Identification and Analysis.

### Learning objectives

By the end, you should be able to:
1. Explain why decomposition reduces complexity.
2. Break a system into levels of responsibility.
3. Define the inputs, outputs, rules and failure cases of a component.
4. Identify dependencies and order work accordingly.
5. Recognize high cohesion and unnecessary coupling.
6. Break a project into deliverables and assign responsibilities.
7. Evaluate whether a decomposition is complete and balanced.

---

## 2. Why decomposition matters

Consider the task “build an online shopping checkout”. It may involve:

- Identifying the customer and shopping cart.
- Checking product availability.
- Calculating prices, discounts, taxes and delivery charges.
- Collecting delivery details.
- Selecting a payment method.
- Requesting payment authorization.
- Confirming the order.
- Updating inventory.
- Sending a receipt.
- Handling payment failure, stock changes and duplicate submissions.

Trying to design all of this as one large procedure makes it difficult to reason about correctness. Dividing it into meaningful responsibilities allows each part to be understood and checked.

Decomposition helps with:
- **Understanding:** complex behaviour becomes visible as smaller responsibilities.
- **Planning:** work can be estimated and sequenced.
- **Collaboration:** team members can work on bounded areas.
- **Testing:** each part can be checked independently and then as part of the whole.
- **Change management:** a change in one responsibility is easier to assess.

Decomposition does not remove complexity. It organizes complexity so it can be managed.

---

## 3. Common ways to decompose a problem

### 3.1 Functional decomposition

Break a system according to what it must do.

Example: an event-registration system:

1. Manage event information.
2. Identify participants.
3. Validate eligibility.
4. Check available capacity.
5. Register participants.
6. Send confirmation.
7. Manage cancellation and waiting lists.
8. Produce attendance reports.

This is useful when the problem is best understood through its activities and outcomes.

### 3.2 Hierarchical decomposition

Break a large responsibility into smaller levels until each part is sufficiently clear to design or assign.

```text
Event Registration
|
+-- Event Management
|   +-- Create event
|   +-- Update event
|   +-- Publish event
|
+-- Participant Registration
|   +-- Identify participant
|   +-- Validate eligibility
|   +-- Check capacity
|   +-- Record registration
|
+-- Communication
|   +-- Send confirmation
|   +-- Send event update
|
+-- Reporting
    +-- Count registrations
    +-- Produce attendance list
```

The top level describes the overall capability. Lower levels expose the responsibilities required to deliver it.

### 3.3 Data-oriented decomposition

Separate the information entities and the operations performed on them. For example, an event-registration process may work with Event, Participant and Registration records.

This is useful for identifying which information is created, read, updated or linked. Do not confuse a data entity with a complete business responsibility: “Registration record” is information, while “register participant” is an activity.

### 3.4 Process-stage decomposition

Divide a workflow into stages such as request, validation, approval, execution and confirmation. This is useful when work moves between people or departments.

Different views can be combined. A project may be decomposed by function first and then by process stage.

---

## 4. How far should you decompose?

A part is sufficiently decomposed when its responsibility can be explained, its inputs and outputs are known, its rules are identifiable and its completion can be verified.

Too little decomposition:

- “Manage the entire checkout.”
- “Process all payments.”
- “Handle users.”

These statements hide many different responsibilities.

Too much decomposition:

- “Open the page.”
- “Move the cursor.”
- “Read one character.”
- “Press one key.”

These may be implementation details rather than meaningful problem responsibilities.

Use this practical test:

1. Can you give the part a clear name?
2. Does it have one main responsibility?
3. Can you identify its required inputs?
4. Can you describe its output or observable effect?
5. Can you state the rules it must follow?
6. Can you identify likely failure cases?
7. Can you test it without reproducing the entire system?

If most answers are yes, the part may be at a useful level.

---

## 5. Worked decomposition — online shopping checkout

### 5.1 Define the objective

Allow a customer to submit an order for items in a cart, provided the order is valid, stock can be reserved and payment is successfully authorized.

This is a simplified learning scope. A real checkout must account for tax rules, payment-provider requirements, privacy, fraud controls, delivery policies and transaction consistency.

### 5.2 Identify major responsibilities

| ID | Responsibility | Purpose |
|---|---|---|
| C1 | Validate cart | Ensure the cart contains valid items and quantities |
| C2 | Check availability | Determine whether requested quantities can be supplied |
| C3 | Calculate total | Apply agreed prices, discounts, taxes and delivery charges |
| C4 | Validate delivery details | Ensure required delivery information is present |
| C5 | Authorize payment | Request authorization from the payment provider |
| C6 | Create order | Record an order after required checks succeed |
| C7 | Confirm outcome | Show order status and provide a reference |
| C8 | Handle failures | Communicate rejection and preserve a consistent state |

### 5.3 Decompose a responsibility further

Take “Calculate total”:

- Retrieve current price for each valid cart item.
- Multiply unit price by requested quantity.
- Determine eligible discounts.
- Calculate applicable taxes using the approved rules.
- Calculate delivery charge using the selected delivery option.
- Add the components.
- Return a detailed total and currency.
- Reject or flag invalid prices or unsupported calculation inputs.

A useful component contract:

| Contract field | Example |
|---|---|
| Component | Calculate order total |
| Inputs | Valid cart lines, price data, eligible discount, tax rules, delivery option |
| Output | Item subtotal, discount, tax, delivery charge, final total and currency |
| Rules | Use approved pricing and rounding rules |
| Failure cases | Missing price, invalid quantity, unknown delivery option |
| Does not do | Authorize payment or create the order |

The “does not do” field is valuable because it protects responsibility boundaries.

### 5.4 Map dependencies

```text
Validate Cart
     |
     v
Check Availability
     |
     +------------------+
     |                  |
     v                  v
Calculate Total    Validate Delivery
     |                  |
     +--------+---------+
              |
              v
       Authorize Payment
              |
        +-----+------+
        |            |
     Approved      Declined
        |            |
        v            v
    Create Order   Explain Failure
        |
        v
  Confirm Order
```

This is a simplified logical dependency map. A production checkout may reserve inventory before payment authorization and must define how reservations expire or are released.

### 5.5 Define component contracts

For each component, record:

- **Inputs:** what information it needs and in what condition.
- **Outputs:** what it returns or changes.
- **Preconditions:** what must be true before it starts.
- **Postconditions:** what must be true when it succeeds.
- **Failure outcomes:** how invalid input or dependency failure is represented.
- **Ownership:** which component is responsible for the decision.

Example — Check Availability:

- Inputs: product identifier, requested quantity, current inventory information.
- Preconditions: product identifier exists and quantity is positive.
- Output: available or unavailable, with the available quantity where permitted.
- Postcondition on success: no claim is made that stock has been reserved unless a reservation operation actually occurred.
- Failure outcomes: unknown product, invalid quantity or inventory service unavailable.

This distinction prevents a common design defect: treating “stock was checked” as if “stock was reserved” had also happened.

---

## 6. Dependencies and sequencing

A dependency exists when one task requires information, an output or a decision from another task.

Types include:
- **Data dependency:** one component needs another component's output.
- **Policy dependency:** a decision relies on an approved rule.
- **External dependency:** a service or team must provide something.
- **Operational dependency:** a step must happen before another step.

A dependency list can be written as:

| Task | Depends on | Why |
|---|---|---|
| Calculate total | Valid cart and current pricing | Invalid cart lines cannot be priced safely |
| Authorize payment | Final amount and payment details | Payment request needs a defined amount |
| Create confirmed order | Required validation and payment result | Order state must reflect the actual outcome |
| Send confirmation | Recorded order reference | Confirmation needs a reliable reference |

A dependency diagram helps identify tasks that can happen independently and tasks that must wait. It also exposes external blockers early.

---

## 7. Cohesion and coupling — introductory design quality

These concepts help evaluate the quality of decomposition.

### Cohesion

Cohesion describes how closely related the responsibilities inside one component are.

- **High cohesion:** a component has a focused purpose. Example: a component dedicated to calculating an order total.
- **Low cohesion:** one component performs unrelated work. Example: a single “Utility” component that calculates prices, sends emails, checks permissions and edits user profiles.

Aim for high cohesion.

### Coupling

Coupling describes how strongly one component depends on the internal details of another.

- **Lower coupling:** a component uses a clearly defined contract and does not need to know the other component's internal implementation.
- **Higher coupling:** many components depend on internal details, shared mutable state or undocumented behaviour.

Aim for clear, limited dependencies. Some coupling is necessary; the goal is not zero coupling but controlled coupling.

### Example

If the payment component directly edits inventory records, sends emails and changes customer profiles, it has too many responsibilities and dependencies. A clearer design allows it to report a payment outcome through a defined interface while the order workflow coordinates the next action.

---

## 8. Decomposition for team collaboration

A project breakdown can help a team plan work. Example:

| Work package | Deliverable | Possible owner |
|---|---|---|
| Requirements | Approved problem statement and requirements | Analyst |
| Event management | Event rules and event data model | Team member A |
| Registration | Eligibility and capacity rules | Team member B |
| Communication | Notification requirements and message templates | Team member C |
| Integration | End-to-end workflow and shared contracts | Team members together |
| Verification | Test scenarios and review evidence | Shared responsibility |

These are possible responsibilities, not fixed job titles. In a small team, one person may own several work packages. The team still needs shared agreement on interfaces and integration.

### Responsibility matrix

A simple RACI model can clarify accountability:

- **R — Responsible:** performs the work.
- **A — Accountable:** owns the final decision or outcome.
- **C — Consulted:** provides input.
- **I — Informed:** receives updates.

For each deliverable, assign one clear accountable owner. Avoid assigning multiple people as final accountable owners for the same decision unless governance explicitly requires it.

### Integration must be planned

Independent work does not automatically fit together. Agree on:
- Input and output formats.
- Shared terminology and identifiers.
- Error and failure representation.
- Ownership of shared records.
- Review and integration points.
- How changes to a contract are communicated.

---

## 9. Common decomposition mistakes

1. **One giant component:** responsibilities are hidden and difficult to test.
2. **Too many tiny tasks:** the breakdown becomes administration rather than meaningful design.
3. **Overlapping responsibilities:** two components both believe they own the same decision.
4. **No component contract:** teams make incompatible assumptions about inputs and outputs.
5. **Hidden dependencies:** work appears independent until integration fails.
6. **Mixing data and behaviour:** a data record is mistaken for a complete process.
7. **Ignoring failure paths:** only the successful path is decomposed.
8. **Excessive coupling:** a change in one component forces unrelated components to change.

---

## 10. Practical exercises

### Foundation — decompose a simple process

Choose a library-book borrowing process.

1. Write the overall objective.
2. Identify at least five major responsibilities.
3. Break two responsibilities into smaller steps.
4. List the input and output of each.
5. Identify two failure cases.

**Self-check:** Each responsibility should have a clear purpose. “Do everything related to books” is not a useful component boundary.

### Intermediate — design a component breakdown

Design an event-registration process.

1. Create a hierarchy with at least three major areas and two levels of sub-responsibilities.
2. Write contracts for three components.
3. Draw a dependency diagram.
4. Identify one task that can proceed independently and explain why.
5. Identify a high-coupling risk and propose a clearer boundary.

**Self-check:** A component contract must state what it does not own where that boundary is likely to be misunderstood.

### Advanced — decompose a campus equipment-loan service

Students request laptops or projectors for academic activities. Equipment availability changes, some requests need approval and returned equipment may be damaged.

1. Define the system objective and boundaries.
2. Decompose request, eligibility, approval, allocation, handover, return and incident handling.
3. Define inputs, outputs, preconditions, postconditions and failure cases for at least four components.
4. Map data, policy and operational dependencies.
5. Identify responsibilities that should remain separate and justify the separation.
6. Produce a work breakdown structure and a small RACI matrix.
7. Describe how the team will manage changes to shared component contracts.

**Self-check:** The design must distinguish equipment being available from equipment being allocated, and distinguish a normal return from a damaged return.

---

## 11. Knowledge check

1. What makes a decomposition useful rather than merely detailed?
2. What is a component contract?
3. Why should a component state what it does not do?
4. Distinguish a data dependency from an external dependency.
5. What is high cohesion?
6. Why is uncontrolled coupling risky?
7. Why does a team need integration planning even when work is divided?

### Answer guidance

1. Each part has a meaningful responsibility, identifiable inputs and outputs, clear rules and verifiable completion.
2. A description of a component's responsibility, inputs, outputs, conditions and failure outcomes.
3. It prevents overlapping ownership and incorrect assumptions.
4. A data dependency requires another component's information; an external dependency relies on a service, organization or resource outside the component/team.
5. The responsibilities within a component are closely related to one focused purpose.
6. Changes in one component can unexpectedly break or require changes in many others.
7. Separate parts must agree on contracts, formats, ownership and failure behaviour to work as one solution.

---

## 12. Session summary

Decomposition turns a complex problem into a structured set of responsibilities. Good decomposition balances detail with clarity, defines component contracts, exposes dependencies and supports independent verification. High cohesion and controlled coupling help keep the design understandable and adaptable.

### Key terms

| Term | Meaning |
|---|---|
| Functional decomposition | Dividing a problem by responsibilities or functions |
| Hierarchical breakdown | Organizing responsibilities into levels |
| Component contract | Definition of responsibility, inputs, outputs and conditions |
| Dependency | A relationship in which one task needs another output or condition |
| Cohesion | How closely related a component's responsibilities are |
| Coupling | How strongly components depend on one another |
| Work breakdown structure | Hierarchical breakdown of project work into deliverables |
| RACI | A model for clarifying responsibility and accountability |

## 13. Further learning

- [NASA Systems Engineering Handbook](https://www.nasa.gov/reference/systems-engineering-handbook/): system decomposition, interfaces and integration.
- [SEBoK — Systems Engineering Body of Knowledge](https://sebokwiki.org/): system architecture and decomposition concepts.
- [Atlassian Team Playbook](https://www.atlassian.com/team-playbook): practical collaboration and responsibility exercises.

## 14. Continue learning

**Next session:** [Session 03D — Pattern Recognition](session-03d-pattern-recognition.md).

[Return to Module 03 overview](README.md).
