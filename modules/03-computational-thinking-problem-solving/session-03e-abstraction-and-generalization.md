# Session 03E — Abstraction and Generalization

## 1. Session overview

Abstraction is the practice of creating a simplified representation of a real situation by focusing on the information needed for a particular purpose. Generalization is the process of identifying a rule or model that can apply to more than one case.

They are related but not identical:
- Abstraction decides what information matters in a model.
- Generalization identifies what can be shared across multiple cases.

These practices help manage complexity. However, an abstraction that removes a critical condition can produce an incorrect or unsafe solution. A general rule that ignores important differences can fail when applied to a new case.

This session moves beyond basic definitions and teaches you to build, inspect and refine a simple model.

### Prerequisites

- Sessions 03A–03D.
- Understanding of requirements, patterns and component responsibilities.

### Learning objectives

By the end, you should be able to:
1. Explain abstraction and generalization and distinguish them.
2. Select information relevant to a specific problem.
3. Identify entities, attributes and relationships in a simple domain.
4. Create a simplified model and state its assumptions and omissions.
5. Recognize over-abstraction and under-abstraction.
6. Generalize shared rules while preserving important differences.
7. Evaluate whether a model is appropriate for its intended purpose.

---

## 2. Why abstraction is necessary

A real-world system contains more detail than any single problem requires.

A university environment may include students, lecturers, courses, buildings, payments, timetables, assessments, library records, policies and many other things.

If the current problem is checking whether a student may register for a course, the model may need:
- Student identifier and status.
- Course identifier and capacity.
- Prerequisite rules.
- Registration period.
- Existing registrations.

It probably does not need:
- The student's preferred music.
- The colour of the lecture-room walls.
- The lecturer's unrelated personal interests.

The goal is not to represent the entire university. The goal is to represent enough of the university domain to make a correct registration decision.

**Abstraction is always relative to a purpose.** A detail that is irrelevant to one model may be essential to another.

---

## 3. Build an abstraction step by step

Use this repeatable method:

1. **State the question.** What decision or behaviour must the model support?
2. **Identify the boundary.** Which part of the real world is being represented?
3. **List candidate information.** Identify people, objects, events, rules and relationships.
4. **Test relevance.** Could this information change the result or satisfy a requirement?
5. **Keep essential details.** Include information needed for correctness, security, fairness and operation.
6. **Record omissions.** State what is intentionally excluded and why.
7. **Validate the model.** Compare its outputs with real or carefully designed scenarios.
8. **Refine it.** Add, remove or change details when evidence shows the model is insufficient.

Do not start by deleting fields from an existing form without understanding why they exist. A field may support legal, operational, audit or accessibility requirements.

---

## 4. Entities, attributes and relationships

A simple model can begin by identifying:

- **Entity:** a type of thing the domain needs to represent.
- **Attribute:** a property describing an entity.
- **Relationship:** an association between entities.

### Example: event registration

Entities:
- Participant
- Event
- Registration

Possible attributes:

| Entity | Attributes relevant to registration |
|---|---|
| Participant | participant ID, account status |
| Event | event ID, capacity, registration status |
| Registration | registration ID, participant ID, event ID, status, submission time |

Relationships:
- A participant can have multiple registrations.
- An event can have multiple registrations.
- Each registration refers to one participant and one event.

Conceptual view:

```text
PARTICIPANT 1 ----- many REGISTRATION many ----- 1 EVENT

Participant
- participant_id
- account_status

Registration
- registration_id
- participant_id
- event_id
- status

Event
- event_id
- capacity
- registration_status
```

This is a simplified domain model. It does not yet specify database tables, indexes, APIs or a programming language. Those are later design decisions.

---

## 5. Under-abstraction and over-abstraction

### Under-abstraction

A model includes too much detail for the question being solved.

Example: a simple event-capacity check includes participant biography, profile theme, browser history and unrelated preferences. These fields add complexity without helping the capacity decision.

Risks:
- More information to maintain.
- More opportunities for privacy exposure.
- More complicated rules.
- Greater chance of irrelevant details influencing decisions.

### Over-abstraction

A model removes details that are necessary for a correct outcome.

Example: a registration model records only “participant” and “event”, but ignores account eligibility, event capacity and registration status.

Risks:
- Incorrect approvals.
- Missing validation.
- Unhandled exceptions.
- Misleading outputs.

### Purpose test

Ask of each candidate detail:

1. Does a requirement depend on it?
2. Can it change a decision or output?
3. Is it needed for security, privacy, audit or fairness?
4. Is it required by policy or law?
5. If excluded, can the solution still behave correctly?

If the answer to any of the first four is yes, do not discard the detail without further analysis.

---

## 6. Generalization — reuse what is genuinely common

Suppose a campus platform supports:
- Library borrowing.
- Equipment loans.
- Event registration.

All three may require:
- Identifying a person.
- Checking eligibility.
- Checking resource or capacity availability.
- Recording an approved transaction.

This shared structure can be generalized as:

```text
Receive request
    |
Identify requester
    |
Validate eligibility
    |
Check resource / capacity
    |
Apply domain-specific rules
    |
Record approved outcome
    |
Communicate result
```

But the domain rules differ:

| Process | Domain-specific rule |
|---|---|
| Library borrowing | Borrowing limit and book category |
| Equipment loan | Equipment condition and approval |
| Event registration | Event capacity and registration deadline |

A good generalization captures common structure without pretending that all details are identical.

### Appropriate versus overgeneralized rule

**Overgeneralized:** “Every available resource can be allocated.”

This ignores reservations, permissions, safety checks and resource condition.

**More appropriate:** “A resource may be allocated only when it is available, eligible for the requested use, not reserved for another user and all required approvals are satisfied.”

The second rule is more complete, but it still needs domain-specific definitions.

---

## 7. Worked example — create a library borrowing model

### Step 1: Define the purpose

Question: “Can this borrower take this book out of the library now?”

This is narrower than modelling the entire library.

### Step 2: Identify candidate entities

- Borrower
- Book
- Loan
- Reservation

### Step 3: Select relevant attributes

| Entity | Candidate attributes | Why relevant |
|---|---|---|
| Borrower | ID, account status, active loan count, borrowing limit | Identifies borrower and checks eligibility |
| Book | ID, category, availability status | Identifies book and checks borrowability |
| Loan | borrower ID, book ID, due date, return status | Records an approved borrowing transaction |
| Reservation | book ID, borrower ID, reservation status | Prevents allocation that conflicts with a reservation |

### Step 4: Define relationships

- A borrower can have multiple loans.
- A book can have many loans over time, but only permitted active-loan states at a time.
- A book may have reservations.
- A loan links one borrower to one book for a defined period.

### Step 5: State decision rules

A request may proceed only if:
- Borrower exists.
- Borrower account is eligible.
- Book exists.
- Book category permits borrowing.
- Book is available and not reserved in a conflicting way.
- Borrower is below the allowed limit.

### Step 6: State omissions

This introductory model does not calculate fines, manage inter-library transfers, predict demand or handle damaged returns. These are excluded because they are not needed to answer the current eligibility question. They would be required in a broader library-management model.

### Step 7: Validate the model

Test:
- Active borrower, available ordinary book.
- Inactive borrower.
- Reference-only book.
- Reserved book.
- Borrower at the limit.
- Missing book record.

If the model cannot distinguish these cases, it is not detailed enough for the stated purpose.

---

## 8. Worked example — event registration

Suppose an event platform must decide whether a participant can register.

### Simplified model

Inputs:
- Participant identifier.
- Event identifier.

Relevant information:
- Participant account status.
- Event registration status.
- Event capacity.
- Current confirmed registration count.
- Whether the participant is already registered.
- Registration deadline.

Decision:
- Participant must exist and be eligible.
- Event must exist and accept registrations.
- Deadline must not have passed.
- Participant must not already have a confirmed registration.
- Capacity must be available, or an explicit waiting-list rule must apply.

### What if the model is too simple?

If the model includes only capacity, it may accept duplicate registrations. If it includes only account status, it may accept a registration after the deadline. The model must include every condition that can change the decision.

### What if the model is too complex?

If the immediate purpose is eligibility, adding venue decoration preferences and unrelated profile information creates unnecessary complexity and may introduce privacy concerns.

---

## 9. Abstraction and privacy

Abstraction can support data minimization: collect and use only the information needed for a legitimate purpose.

However, “less data” is not automatically a complete privacy design. You must still consider:
- Whether the data is necessary and lawful to collect.
- Who can access it.
- How long it is retained.
- Whether it is shared with external parties.
- Whether the model creates unfair or discriminatory outcomes.
- Whether omitted information is required for accessibility or legitimate review.

Do not remove information that is necessary to protect users or meet a valid requirement. Instead, define purpose, access and retention carefully.

---

## 10. Common mistakes

1. **Assuming abstraction means deleting as much as possible.** Keep every detail required for the stated purpose.
2. **Building a model without a question.** Define the decision or behaviour first.
3. **Ignoring relationships.** Entities may depend on one another.
4. **Overgeneralizing.** Shared structure does not mean identical domain rules.
5. **Hiding assumptions.** Make simplifications explicit.
6. **Confusing a conceptual model with implementation.** A domain model is not automatically a database schema or API design.
7. **Failing to validate the model.** Check it against normal, boundary and exceptional cases.
8. **Ignoring privacy and fairness.** A simplified model can still misuse information or produce harmful decisions.

---

## 11. Practical exercises

### Foundation — choose relevant details

A student wants to know whether they can register for a course.

Candidate information:
- Student ID.
- Account status.
- Course ID.
- Course capacity.
- Prerequisite completion.
- Favourite colour.
- Registration deadline.
- Preferred music.

1. Select information needed for the decision.
2. Explain why each selected item matters.
3. Identify which details are irrelevant to this decision.
4. State one assumption that must be verified.

**Self-check:** Account status, course identity, capacity, prerequisites and deadline may affect the decision. Do not call a field irrelevant for every possible purpose; relevance depends on the question.

### Intermediate — build a simple domain model

Design a model for campus event registration.

1. Identify at least three entities.
2. Give each entity at least three relevant attributes.
3. Describe relationships between entities.
4. State the purpose and boundary of your model.
5. List five assumptions or exclusions.
6. Test the model against five scenarios, including duplicate registration and a full event.

**Self-check:** Your model must distinguish a participant from a registration record. A participant may register for multiple events.

### Advanced — compare two abstractions

A campus equipment-loan service wants to allocate laptops and projectors.

1. Create a minimal model that checks whether equipment is available.
2. Create a more complete model that also considers condition, reservations, approval and borrower eligibility.
3. Compare what each model can and cannot decide.
4. Identify risks caused by under-abstraction in the minimal model.
5. Identify details that could be excluded without harming the allocation decision.
6. Generalize the common loan workflow while preserving differences between laptops and projectors.
7. Explain how you would validate the model with stakeholders.

**Self-check:** A model that says “available = yes” is insufficient if damaged or reserved equipment must not be allocated.

---

## 12. Knowledge check

1. What question should be answered before building an abstraction?
2. Distinguish an entity, attribute and relationship.
3. What is under-abstraction?
4. What is over-abstraction?
5. Why is generalization not the same as making every process identical?
6. How can abstraction support data minimization?
7. Why should a conceptual model be tested against exceptions?

### Answer guidance

1. What decision, behaviour or outcome must the model support?
2. An entity is a represented thing; an attribute describes it; a relationship connects entities.
3. A model that omits information required for a correct result.
4. A model that includes unnecessary detail for its purpose.
5. Shared structure can be reused while domain-specific rules remain different.
6. It focuses the model on information necessary for the legitimate purpose.
7. Exceptions reveal whether the model has omitted a condition that changes the result.

---

## 13. Session summary

Abstraction creates a purpose-specific simplified model. Generalization identifies rules or structures that apply across multiple cases. A strong model includes the information needed for correctness, states its assumptions and omissions, preserves important differences and is validated against realistic scenarios.

### Key terms

| Term | Meaning |
|---|---|
| Abstraction | Simplifying a representation by focusing on relevant details |
| Generalization | Identifying a rule or model applicable to multiple cases |
| Entity | A type of thing represented in a model |
| Attribute | A property of an entity |
| Relationship | An association between entities |
| Domain model | A conceptual representation of important domain concepts and relationships |
| Under-abstraction | Omitting details needed for the intended purpose |
| Over-abstraction | Retaining unnecessary complexity or detail for the purpose |

## 14. Further learning

- [Microsoft Learn — Data modeling](https://learn.microsoft.com/en-us/azure/architecture/data-guide/relational-data/data-modeling): concepts for representing information and relationships.
- [SEBoK — Systems Engineering Body of Knowledge](https://sebokwiki.org/): system models, boundaries and abstraction.
- [OWASP Privacy Risks](https://owasp.org/www-project-top-10-privacy-risks/): privacy considerations relevant to information modelling.

## 15. Continue learning

**Next session:** [Session 03F — Algorithm Design Techniques](session-03f-algorithm-design-techniques.md).

[Return to Module 03 overview](README.md).
