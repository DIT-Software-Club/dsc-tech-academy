# Session 03A — Introduction to Computational Thinking

## 1. Session overview

Computational thinking is a structured way of understanding problems and designing solutions that can be carried out consistently, checked and improved. It helps people move from a vague situation such as “students wait too long” to a clearly described problem, a model of the important information and a sequence of decisions that produces a defined result.

Computational thinking is useful in software engineering, business operations, research, logistics, education, healthcare and everyday decision-making. It does not require a computer. A person can use it with paper, a whiteboard or a spreadsheet. A computer becomes useful when parts of the solution need to be automated or repeated at scale.

Module 01 introduced algorithms, pseudocode and flowcharts. This session builds on those foundations. The focus is not simply memorizing four terms; it is understanding how the practices work together and why problem analysis must happen before implementation.

### Prerequisites

- Understand the basic meaning of a problem, an algorithm, pseudocode and a flowchart.
- Be able to describe a process as a sequence of steps.
- No programming language is required in this session.

### Learning objectives

By the end of this session, you should be able to:

1. Explain computational thinking in your own words.
2. Distinguish problem-solving, computational thinking, algorithm design and coding.
3. Explain decomposition, pattern recognition, abstraction and algorithm design.
4. Apply all four practices to one problem from beginning to end.
5. Identify assumptions, constraints and exceptional situations that can make a proposed solution fail.
6. Explain why a solution must be validated before it is implemented.

---

## 2. Start with the problem, not the technology

Consider this statement:

> Students spend too much time waiting to collect examination results.

A coding-first reaction might be: “Let us build a mobile application.” That is a proposed technology, not yet a demonstrated solution.

Before selecting technology, investigate the situation:

- What does “too much time” mean? Is the average wait 10 minutes, one hour or several days?
- At which point does the delay occur: locating records, confirming identity, printing results or serving students?
- Does the problem affect every student or only students with missing records?
- Who is involved: students, academic officers, system administrators or lecturers?
- What outcome would count as improvement?
- Are there privacy, identity-verification or institutional-policy requirements?

The application might not be the best solution. Clearer procedures, better record organization, additional service capacity or fixing an existing system could address the cause more effectively.

**Key principle:** a technically impressive implementation is not successful if it solves the wrong problem.

### Four related ideas

| Idea | Main concern | Typical output |
|---|---|---|
| Problem-solving | Achieving a desired outcome | A justified solution |
| Computational thinking | Structuring the reasoning | A model of the problem and solution |
| Algorithm design | Defining precise steps and decisions | An algorithm, pseudocode or flowchart |
| Programming | Expressing instructions in a language a computer can execute | Source code and an executable program |

These activities are related, but they are not interchangeable. Programming usually comes after enough analysis has been completed to make implementation meaningful.

---

## 3. The four core practices

Computational thinking is commonly taught through four mutually supporting practices. They are not a rigid one-way checklist. New information discovered during testing may require you to revisit the problem or change your model.

### 3.1 Decomposition — divide complexity into manageable parts

Decomposition means breaking a large problem into smaller parts that can be understood, handled and checked independently.

Imagine a library wants to improve its book-borrowing process. “Manage library borrowing” is too broad to solve as one undifferentiated task. It can be divided into:

1. Identify the borrower.
2. Find the requested book.
3. Check whether the book is available.
4. Check whether the borrower may borrow another book.
5. Record the loan.
6. Update the book's availability.
7. communicate the due date.
8. Handle unavailable books, blocked accounts or failed record updates.

Each part has a responsibility. Some parts depend on earlier results. For example, a loan should not be recorded until borrower eligibility and book availability have been checked.

**Why it helps**

- Reduces cognitive load.
- Makes responsibilities clearer.
- Exposes missing steps and dependencies.
- Allows different people to work on separate parts.
- Makes testing more focused.

**A useful decomposition test:** Can you explain what each part receives, what it does, what it produces and what happens if it fails? If not, the part may still be too broad or unclear. Detailed decomposition is covered in Session 03C.

### 3.2 Pattern recognition — identify meaningful similarities

Pattern recognition means finding repeated structures, behaviours or rules across different cases.

In a library, different borrowers may request different books, but each request may require the same checks:

- Is the borrower identifiable?
- Is the account active?
- Is the book available?
- Is the borrowing limit respected?

The repeated checks suggest a common validation process.

Patterns help avoid designing a completely different procedure for every similar case. They can also reveal trends. For example, if many requests fail because books are marked unavailable after they have already been returned, the repeated failure may point to a process or record-update problem.

**Do not confuse coincidence with a reliable pattern.** Two situations may look similar but have different rules. A student borrowing a reference-only book may be subject to a different policy from a student borrowing an ordinary book. Before reusing a rule, check whether the cases genuinely share the same conditions.

### 3.3 Abstraction — focus on what matters to the question

Abstraction means creating a simplified representation by keeping details relevant to a particular purpose and leaving out details that do not affect the current decision.

For a basic book-availability check, useful information may include:

- Book identifier
- Current availability status
- Whether the book is reserved

The colour of the library walls and the borrower's favourite music do not affect that decision.

However, abstraction is purpose-dependent. A library interior-design study would need information about the building, furniture and lighting. Those details were irrelevant to the availability check, but they are essential to a different problem.

**Abstraction is not careless deletion.** If a detail can change the correctness, safety, fairness or legality of the outcome, it may need to remain in the model.

### 3.4 Algorithm design — define precise steps

An algorithm is a finite, ordered and sufficiently precise procedure for solving a problem or completing a task.

A useful algorithm should make clear:

- What information is required.
- What actions are performed.
- Which conditions change the path.
- What result is produced.
- How invalid or exceptional situations are handled.
- How the process finishes.

For example, a simplified book-borrowing eligibility procedure could be:

1. Receive a borrower identifier and book identifier.
2. Find the borrower record.
3. If no borrower record exists, report that the borrower cannot be identified and stop.
4. Check whether the borrower's account is active.
5. If the account is inactive, explain that borrowing is not permitted and stop.
6. Find the book record.
7. If the book does not exist, report that it cannot be found and stop.
8. Check whether the book is available and borrowable.
9. If it is not available or is reference-only, explain why borrowing cannot proceed and stop.
10. Check the borrower's borrowing limit.
11. If the limit has been reached, explain that no additional loan can be issued and stop.
12. Record the loan, update availability and provide the due date.
13. Confirm that the loan was recorded successfully.

This is a simplified learning model. A real library must also consider concurrent requests, failed database updates, audit records, privacy and institutional borrowing rules.

---

## 4. How the four practices work together

Use the following mental model:

```text
Real-world situation
        |
        v
Understand the desired outcome
        |
        v
DECOMPOSITION
Separate the problem into manageable parts
        |
        v
PATTERN RECOGNITION
Find meaningful repetition and shared rules
        |
        v
ABSTRACTION
Keep the information needed for the chosen purpose
        |
        v
ALGORITHM DESIGN
Specify steps, decisions and outcomes
        |
        v
DRY RUN + TEST CASES
Check normal, boundary and exceptional situations
        |
        v
Refine the model and solution
        |
        v
Implementation (in a later programming module)
```

The order is a useful guide, not a rule that prevents you from revisiting earlier work. For example, a test may reveal that the model omitted a reservation status. You must then improve the abstraction and possibly the algorithm.

| Practice | Question to ask | Typical result |
|---|---|---|
| Decomposition | What smaller responsibilities make up this problem? | Sub-problems and dependencies |
| Pattern recognition | Which steps or rules repeat across cases? | Shared rules or reusable process |
| Abstraction | Which details affect this decision? | A simplified model |
| Algorithm design | What exact steps lead to each possible outcome? | Pseudocode or flowchart |

---

## 5. Worked example — improve a campus book-borrowing process

### 5.1 Initial problem statement

A library receives complaints that students sometimes arrive to borrow books but cannot complete the process. Some books are unavailable, some students have exceeded their borrowing limits and some requests take too long because information is checked repeatedly.

The statement describes symptoms, not a complete specification. For this introductory exercise, assume the immediate goal is:

**Design a clear procedure that decides whether a student may borrow a requested book and records an approved loan.**

A real project would first confirm the causes and policies with library stakeholders. The assumptions below are for learning only.

### 5.2 Identify the information

| Category | Information |
|---|---|
| Inputs | Student ID, book ID |
| Student data | Account status, current number of loans, borrowing limit |
| Book data | Existence, availability, borrowable/reference-only status |
| Process | Identify records, validate eligibility, check availability, record loan |
| Outputs | Approved loan with due date, or a clear rejection reason |
| Constraints | A reference-only book cannot be borrowed; the limit cannot be exceeded |
| Assumptions | Student and book records can be retrieved; borrowing policy is known |

Notice that the borrowing limit is a policy value. Do not invent a universal limit: a real library must provide its actual rule.

### 5.3 Decompose the process

```text
Borrow a book
|
+-- Identify student
|   +-- Find student record
|   +-- Check account status
|
+-- Identify book
|   +-- Find book record
|   +-- Check availability
|   +-- Check borrowing category
|
+-- Check borrowing rules
|   +-- Check current loan count
|   +-- Compare with borrowing limit
|
+-- Complete transaction
    +-- Record loan
    +-- Update book status
    +-- Calculate / assign due date
    +-- Confirm result
```

### 5.4 Recognize patterns

Each validation has a similar structure:

1. Obtain the required record or value.
2. Check whether it satisfies a rule.
3. If it does not, stop the relevant process and provide a reason.
4. If it does, continue to the next check.

This is a useful pattern, but the checks are not identical. A missing student record, an inactive account and an unavailable book require different explanations.

### 5.5 Apply abstraction

For the decision “may this student borrow this book?”, model only the information that affects eligibility:

- Student exists.
- Student account is active.
- Book exists.
- Book is available.
- Book is borrowable.
- Current loan count is below the allowed limit.

The model does not need the student's home address or the book's purchase price to make this particular decision. Those fields may be important elsewhere in the library system.

### 5.6 Design the high-level algorithm

```text
START
  RECEIVE student_id, book_id

  FIND student
  IF student does not exist
      DISPLAY "Student record not found"
      STOP
  END IF

  IF student account is not active
      DISPLAY "Account is not eligible"
      STOP
  END IF

  FIND book
  IF book does not exist
      DISPLAY "Book not found"
      STOP
  END IF

  IF book is not borrowable
      DISPLAY "This book cannot be borrowed"
      STOP
  END IF

  IF book is not available
      DISPLAY "Book is currently unavailable"
      STOP
  END IF

  IF current_loans >= borrowing_limit
      DISPLAY "Borrowing limit reached"
      STOP
  END IF

  RECORD loan
  UPDATE book availability
  CONFIRM successful loan
END
```

This algorithm still contains an important design question: what if recording the loan succeeds but updating availability fails? A production system should make the related updates reliable as one transaction or provide a safe recovery mechanism. We identify this limitation now rather than pretending the simplified algorithm covers every operational concern.

### 5.7 Check the design with scenarios

| Scenario | Expected outcome | Reason |
|---|---|---|
| Valid student, active account, available borrowable book, below limit | Approve and record loan | All rules pass |
| Student ID does not exist | Reject | Student cannot be identified |
| Account inactive | Reject | Account rule fails |
| Book does not exist | Reject | Requested record cannot be found |
| Book is reference-only | Reject | Category is not borrowable |
| Book is already on loan | Reject | Book is unavailable |
| Student is exactly at the borrowing limit | Reject | Current loans are not below the limit |
| Student is one loan below the limit | Continue to approval | Limit condition passes |

This table is an early form of logical validation. Session 03I will teach systematic test-case design in greater depth.

---

## 6. Coding-first versus computational-thinking-first

| Coding-first reaction | Computational-thinking-first approach |
|---|---|
| Select a framework immediately | Confirm the problem and desired outcome |
| Create screens before understanding users | Identify stakeholders and their tasks |
| Add fields because they seem useful | Model only information needed for defined requirements |
| Write one large procedure | Decompose responsibilities and define boundaries |
| Test only a successful example | Test normal, boundary and exceptional cases |
| Assume the first design is correct | Review evidence and refine the design |

A coding-first approach is not always wrong in a small experiment or prototype. The risk is treating an early technical idea as if it were a verified solution.

---

## 7. Common mistakes and how to avoid them

1. **Choosing technology before understanding the problem.** Write the problem statement and desired outcome first.
2. **Breaking a problem into arbitrary pieces.** Each part should have a meaningful responsibility and a clear relationship with other parts.
3. **Assuming every similar case follows the same rule.** Look for exceptions and verify the conditions under which a pattern applies.
4. **Removing information that affects correctness.** State what your model excludes and why that information is safe to exclude.
5. **Writing vague algorithm steps.** Replace “process the request” with specific actions, decisions and outcomes.
6. **Designing only for the successful path.** Consider missing records, invalid input, unavailable resources and failed operations.
7. **Treating a dry run as proof of correctness.** A few examples can reveal defects, but they cannot establish that every possible case is correct.

---

## 8. Practical exercises

Complete the exercises without writing program code. Show your reasoning, not only your final answer.

### Foundation — understand the practices

Choose one familiar process: registering for a course, borrowing a library book, buying an item or requesting a student service.

1. Describe the problem in two or three sentences.
2. Identify at least two people or groups affected.
3. List four smaller tasks that make up the process.
4. Identify one repeated action or rule.
5. List three details relevant to the process and two that are irrelevant to one specific decision.
6. Write six to eight high-level algorithm steps.

**Self-check:** Can another person understand the problem and follow your steps without asking what vague words such as “handle”, “process” or “check everything” mean?

### Intermediate — handle rules and exceptions

Use the course-registration process.

1. Identify the inputs, outputs and at least four constraints.
2. Decompose registration into at least five responsibilities.
3. Identify two patterns shared by different registration requests.
4. Create a simplified model for deciding whether a student can register for a course.
5. Write an algorithm that handles an unknown student, a full course and unmet prerequisites.
6. Provide at least five scenarios and state the expected outcome for each.

**Self-check:** Every rejection should have a specific reason. Your algorithm should not approve a student merely because the course has space if another required condition has failed.

### Advanced — challenge your model

A campus service desk receives requests through an online form and in person. Some requests are urgent, some are incomplete, and some require approval from another department.

1. Define the problem and the measurable outcome you want to improve.
2. Identify stakeholders and possible conflicting needs.
3. Decompose the process into responsibilities and show dependencies.
4. Identify which rules can be shared and which request types need different handling.
5. Design an abstraction for prioritizing requests. State what information it includes and excludes.
6. Write an algorithm covering normal, incomplete, urgent and approval-required requests.
7. Identify two risks your simplified model does not yet address.

**Self-check:** A useful model should explain why one request receives higher priority than another. “Urgent requests go first” is incomplete unless urgency is defined using an agreed rule.

---

## 9. Knowledge check

Answer before reading the guidance.

1. Why is computational thinking not the same as programming?
2. What is the difference between decomposition and abstraction?
3. Give an example of a repeated pattern in a student-service process.
4. Why must a pattern be checked for exceptions?
5. What makes an algorithm more precise than “process the request”?
6. Can two different algorithms solve the same problem? Explain.
7. Why should a model state its assumptions and limitations?
8. Does passing three test scenarios prove an algorithm is correct? Why or why not?

### Answer guidance

1. Computational thinking structures problem analysis and solution design; programming expresses instructions in an executable language.
2. Decomposition separates a problem into smaller responsibilities. Abstraction simplifies a model by focusing on details relevant to a purpose.
3. Examples include checking identity, validating required fields or confirming account status for every request.
4. Similar-looking cases may be governed by different conditions. Ignoring exceptions can produce incorrect outcomes.
5. It specifies actions, order, decisions, inputs and possible outcomes clearly enough to follow.
6. Yes. Different procedures can produce the same required result, though their clarity, performance and maintainability may differ.
7. Assumptions define what the solution relies on; limitations show where it may not work or where further requirements are needed.
8. No. Those tests provide evidence for selected cases only. More systematic coverage and reasoning are needed.

---

## 10. Session summary

Computational thinking is a disciplined approach to turning a situation into a problem that can be analyzed and solved. Its four core practices support one another:

- **Decomposition** breaks complexity into manageable parts.
- **Pattern recognition** identifies meaningful similarities and repeated rules.
- **Abstraction** focuses on information relevant to a particular purpose.
- **Algorithm design** defines precise steps, decisions and outcomes.

The most important habit is to understand and model the problem before committing to an implementation. A useful solution must also account for constraints, exceptions, assumptions and evidence from validation.

### Key terms

| Term | Meaning |
|---|---|
| Computational thinking | A structured approach to analyzing problems and designing solutions |
| Decomposition | Breaking a complex problem into smaller parts |
| Pattern recognition | Identifying meaningful similarities or repetition |
| Abstraction | Simplifying a model by focusing on relevant details |
| Algorithm | A finite, ordered and precise procedure |
| Constraint | A condition or limit a solution must respect |
| Assumption | Something treated as true for the purpose of current analysis |
| Validation | Checking whether a solution meets its intended requirements |

## 11. Further learning

- [BBC Bitesize — Computational thinking](https://www.bbc.co.uk/bitesize/guides/zp92mp3/revision/1): introductory explanations and examples.
- [CS Unplugged](https://www.csunplugged.org/en/): activities that teach computer science concepts without requiring a computer.
- [VisuAlgo](https://visualgo.net/): interactive visualizations of algorithms and data structures; useful for later sessions.
- [diagrams.net](https://app.diagrams.net/): a tool for drawing process and logic diagrams.

Use these resources to reinforce the ideas. The required learning outcomes are defined by this session and the module roadmap.

## 12. Continue learning

Before moving on, make sure you can explain the four practices using one problem of your own and show how they connect.

**Next session:** [Session 03B — Problem Identification and Analysis](session-03b-problem-identification-and-analysis.md).

[Return to Module 03 overview](README.md).
