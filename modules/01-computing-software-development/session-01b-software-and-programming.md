# Session 01B — Software and Programming

## Objectives
Explain software categories, programming, source code, programming languages, paradigms and high-level execution models. Connect program design to the system analysis in Session 01A.

## Terminology
A **program** is a set of instructions a computer can execute or interpret. **Source code** is human-readable program text. A **programming language** is a formal language for expressing computations. A **compiler** translates source or an intermediate representation into another form. An **interpreter** executes instructions by interpreting source or an intermediate form. A **runtime** supplies the execution environment and services. A **library** is reusable code; a **framework** provides a reusable structure and conventions; a **paradigm** is a broad style of programming.

## Software categories
- **System software** manages hardware and provides services/platforms, such as operating systems and drivers.
- **Application software** helps users perform tasks, such as browsing, accounting, messaging and learning.
- **Development software** helps create software: editors, compilers, debuggers, build tools and version control.
- **Firmware** provides low-level device control and is closely associated with hardware.
Categories may overlap; a database server is infrastructure software that also exposes services to applications.

## What programming means
Programming expresses a solution as precise instructions. It involves understanding the problem, designing an algorithm, choosing data representations, writing code, executing it, testing behaviour and correcting defects. Syntax correctness does not guarantee correctness: the program must satisfy requirements for valid inputs, invalid inputs, edge cases and normal operation.

## Language abstraction
**Machine language** encodes processor instructions. **Assembly language** represents machine instructions symbolically and is architecture-specific. **High-level languages** provide abstractions that simplify expression and maintenance; examples include Python, Java, C, C++, JavaScript, C# and Go. High-level code ultimately relies on machine-level operations.

## Common paradigms
- **Procedural:** organizes computation into procedures/functions.
- **Object-oriented:** organizes software around objects combining state and behaviour; encapsulation and composition are key ideas.
- **Functional:** emphasizes function composition, expression evaluation and often immutability.
- **Declarative:** describes desired results or relationships rather than every operational step; SQL is an example.
- **Event-driven:** reacts to events such as clicks, messages or sensor signals.
Many languages support multiple paradigms; these categories are not mutually exclusive.

## How programs execute
Depending on the language and implementation, source may be compiled to native code, translated to bytecode or another intermediate representation, interpreted, or executed through a combination of compilation and runtime techniques. The operating system and runtime provide memory, files and networking services. Avoid assuming all compiled or interpreted languages behave identically.

## Problem-solving before coding
1. State the problem and desired result.
2. Identify inputs, outputs, constraints and edge cases.
3. Break the task into smaller steps.
4. Express the steps as an algorithm or pseudocode.
5. Test the logic with sample and boundary cases.
6. Implement in an appropriate language.
7. Run, test, debug and improve.

Example: calculate a shopping total by multiplying each item price by quantity and summing the results. Clarify currency, invalid values, rounding and empty input.

```text
SET total TO 0
FOR EACH item IN items
    SET total TO total + (item.price * item.quantity)
DISPLAY total
```
Pseudocode communicates logic independently of a particular programming language; its notation is not universally standardized.

## Practical activity
Choose a task such as checking whether a number is even or calculating a bill. Write the problem, inputs, outputs, rules, pseudocode and three test cases before coding.

## Exercises
**Foundation:** define software, program, source code, compiler and interpreter; classify an OS, browser, editor and firmware.

**Intermediate:** compare procedural, object-oriented and functional approaches.

**Advanced:** compare two languages for a specific use case using ecosystem, deployment, performance, maintainability and team skills. Explain trade-offs rather than claiming a universal best language.

## Common mistakes
Choosing a language before understanding the problem; treating valid syntax as proof of correctness; assuming all software is user-facing; assuming all language implementations work alike; and coding before identifying edge cases.

## Assignment and assessment
Write a short, reasoned comparison of two languages for one defined use case. Assess correct classification, explanation of programming and the ability to trace a simple algorithm.

## Summary and references
Software makes systems useful; programming expresses algorithms in formal languages; execution models and language choice depend on context. Next: [Session 01C — Software Engineering and SDLC](session-01c-software-engineering-and-sdlc.md).

Further learning: [Python Docs](https://docs.python.org/3/), [Java Docs](https://docs.oracle.com/en/java/), [MDN JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide).

## Deeper concepts: algorithms and control structures
An algorithm is a finite, ordered method for solving a problem. One problem can have multiple valid algorithms with different clarity, resource use and performance. A program implements an algorithm and supporting behaviour in a programming language.

Three fundamental control structures are **sequence** (instructions run in order), **selection** (a condition chooses a path) and **iteration** (instructions repeat). Programs also use variables to refer to values, data types to define kinds of values and operations, functions to group reusable behaviour and data structures to organize information. These ideas are developed in later programming modules.

## Demonstration: a small Python program
```python
price = 2500
quantity = 3
total = price * quantity
print(total)
```

Price and quantity refer to integer values. The assignment operator associates the value on the right with the name on the left. The multiplication operator calculates the product. The print function displays the result. Expected output: 7500. This example assumes valid positive integer values; it does not address currency formatting, discounts, taxes, rounding or invalid input. A real application must define those rules. Predict the output before running the example, then change the quantity and explain the result.

## Syntax, semantics and errors
**Syntax** is the set of rules for writing valid statements. A syntax error violates those rules. **Semantics** concerns what a valid statement means. A **logic error** allows a program to run but produces an incorrect result because the algorithm or assumptions are wrong. A **runtime error** occurs while the program is executing, such as an invalid operation or unavailable resource. Debugging means gathering evidence to identify the cause; random edits make diagnosis harder.

## Choosing a language responsibly
There is no universally best language. Consider the problem domain, target platform, performance, safety, ecosystem, libraries, deployment environment, maintainability, team capability and long-term support. JavaScript is common in browsers; Java is used in many backend and enterprise systems; Python is common in automation, education and data work; C and C++ are used where low-level control or performance is important. These examples are not exclusive boundaries.

## Test design before implementation
For a calculation of price multiplied by quantity, define expected behaviour before testing. A zero quantity may legitimately produce zero. A negative price may be invalid or may represent an adjustment depending on business rules. Tests are meaningful only when requirements define the expected result. Include normal, boundary and invalid cases rather than testing only the happy path.

## Additional questions
- How does an algorithm differ from a program?
- Why does a successful compilation not prove the program is correct?
- Give an example of a syntax error and a logic error.
- Why can one language support more than one programming paradigm?
- What information should be known before choosing a language?
