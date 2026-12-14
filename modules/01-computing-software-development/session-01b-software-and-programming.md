# Session 01B — Software and Programming

**Module:** 01 — Introduction to Computing & Software Development  
**Level:** Beginner  
**Prerequisites:** Session 01A — Understanding Computing  
**Programming language used in demonstrations:** Python 3

---

## 1. Session overview

In this lesson, you will learn what software is, why programming languages exist, how a problem is converted into instructions, and how a computer executes a program.

You will study algorithms, source code, syntax, semantics, variables, data types, operators, expressions, control structures, errors and abstraction. Each concept has its own explanation and examples. You will also run a small Python program and modify it to observe how code changes behaviour.

## 2. Learning objectives

By the end of this lesson, you should be able to:

1. Define software and distinguish major software categories.
2. Explain what programming is and why programming languages are needed.
3. Distinguish a problem, algorithm, pseudocode and program.
4. Explain machine code, assembly language and high-level languages.
5. Describe syntax, semantics and the difference between syntax and logic errors.
6. Explain variables, data types, operators and expressions.
7. Explain sequence, selection and iteration using code examples.
8. Describe at a high level how source code is executed.
9. Explain abstraction and identify its benefits and limitations.
10. Explain how functions help organize reusable behaviour.\n11. Run, modify and test simple Python programs.

## 3. Prerequisites and preparation

You should understand the basic meaning of a computer, data, input, processing, output and storage. No programming experience is required.

For the Python demonstration, use Python 3 installed locally or an approved online Python environment. Do not install software on a shared or managed device without permission.

---

## 4. Key terminology

| Term | Meaning |
|---|---|
| Software | Programs, instructions and related data used by a computer system. |
| Program | A set of instructions that a computer can execute. |
| Programming | Designing and expressing computational instructions to solve a problem. |
| Programming language | A formal language used to write programs. |
| Algorithm | A finite, ordered method for solving a problem. |
| Pseudocode | A structured, language-independent way to describe an algorithm. |
| Source code | Program text written in a programming language. |
| Syntax | Rules that define the valid structure of expressions and statements in a language. |
| Semantics | The meaning and behaviour of valid language constructs. |
| Variable | A named reference or storage abstraction used to work with a value in a program. |
| Data type | A classification that determines the kinds of values and operations supported. |
| Operator | A symbol or keyword that performs an operation. |
| Expression | Code that is evaluated to produce a value. |
| Control flow | The order in which program instructions are executed. |
| Debugging | Finding, understanding and correcting the cause of unexpected behaviour. |
| Runtime | The environment and supporting services involved while a program executes. |
| Abstraction | Representing complex details through a simpler interface or model. |

---

## 5. What is software?

### 5.1 Definition

**Software** is the collection of programs, instructions and associated data that tells a computing system what operations to perform.

Hardware is the physical equipment. Software provides instructions and rules that make the equipment useful for particular tasks.

### 5.2 Main categories of software

#### A. System software

System software manages hardware and provides services used by other software.

Examples:
- Operating systems such as Windows, Linux, Android and macOS.
- Device drivers.
- System utilities.

**Purpose:** manage resources, provide common services and support application execution.

#### B. Application software

Application software helps users perform tasks.

Examples:
- Word processors.
- Web browsers.
- Accounting applications.
- Learning management systems.
- Mobile-money applications.

**Purpose:** solve user or organizational problems.

#### C. Development software and tools

These tools help people create, inspect, test and maintain software.

Examples:
- Code editors and Integrated Development Environments (IDEs).
- Compilers and interpreters.
- Debuggers.
- Version control tools such as Git.
- Build and test tools.

**Purpose:** support the software development process.

#### D. Firmware

Firmware is software closely associated with a hardware device and often provides low-level control.

Examples include firmware in routers, embedded controllers and device peripherals.

**Important:** categories can overlap in complex systems. The classification describes a role, not always a completely separate product.

### 5.3 Compare the categories

| Category | Main question it answers | Example |
|---|---|---|
| System software | How are computer resources managed? | Operating system |
| Application software | What task does the user want to perform? | Spreadsheet application |
| Development tool | How is software created and tested? | Code editor |
| Firmware | How does a device perform low-level control? | Router firmware |

### 5.4 Check your understanding

Classify a web browser, operating system, code editor and router firmware. Explain the purpose of each rather than relying only on its name.

---

## 6. What is programming?

### 6.1 Definition

**Programming** is the process of designing and expressing instructions in a programming language so that a computer can carry out a computational task.

Programming is not simply typing code. It includes understanding a problem, identifying inputs and outputs, designing a solution, expressing the solution, testing it and improving it.

### 6.2 A practical problem-solving sequence

1. Understand the problem.
2. Identify the required result.
3. Identify inputs and constraints.
4. Design an algorithm.
5. Express the algorithm as pseudocode or a flowchart.
6. Implement it using a programming language.
7. Run and test the program.
8. Debug defects and improve the solution.
9. Document relevant behaviour and limitations.

### 6.3 Worked example: calculate a shopping total

**Problem:** One item costs TSh 2,500. A customer buys 3 items. Calculate the total before any tax or discount.

- Input: unit price = 2500; quantity = 3.
- Rule: total = unit price × quantity.
- Output: 7500.

**Pseudocode:**

```text
START
    SET unit_price TO 2500
    SET quantity TO 3
    SET total TO unit_price * quantity
    DISPLAY total
END
```

Pseudocode describes the solution without requiring a particular programming language.

### 6.4 Why plan before coding?

Planning helps you:
- Discover missing requirements.
- Identify invalid or boundary inputs.
- Compare possible solutions.
- Explain the intended behaviour.
- Reduce avoidable implementation mistakes.

---

## 7. Algorithms and pseudocode

### 7.1 What is an algorithm?

An **algorithm** is a finite, ordered sequence of well-defined steps used to solve a problem or complete a task.

A useful algorithm should have:
- Clearly defined input, if input is required.
- Clear instructions.
- A result or defined outcome.
- A finite process that terminates.
- Steps precise enough to follow.

### 7.2 Everyday example

Algorithm for making a simple cup of tea:

1. Obtain a cup, water, tea and any desired additions.
2. Heat the water safely.
3. Put tea into the cup.
4. Add hot water.
5. Wait for the required brewing time.
6. Add optional ingredients.
7. Serve.

This is an everyday algorithm. It is not a computer program, but it illustrates ordered instructions.

### 7.3 Pseudocode example: determine whether a number is even

```text
START
    INPUT number
    IF number MOD 2 = 0 THEN
        DISPLAY "Even"
    ELSE
        DISPLAY "Odd"
    END IF
END
```

**Explanation:**
- `INPUT number` obtains a value.
- `MOD` means remainder after division.
- If dividing by 2 leaves remainder 0, the number is even.
- Otherwise, it is odd.

**Test cases:**

| Input | Expected output | Reason |
|---:|---|---|
| 8 | Even | Remainder is 0 |
| 7 | Odd | Remainder is 1 |
| 0 | Even | Zero is divisible by 2 |
| -4 | Even | Negative integers can also be even |

### 7.4 Represent an algorithm with a flowchart

A **flowchart** is a diagram that represents the steps and decisions in an algorithm. It complements pseudocode: pseudocode describes the steps in structured text, while a flowchart makes the control flow visible.

Common flowchart conventions include:

| Shape | Typical meaning |
|---|---|
| Oval or rounded terminator | Start or end |
| Rectangle | Process or calculation |
| Parallelogram | Input or output |
| Diamond | Decision with labelled branches |
| Arrow | Direction of control flow |

The same even-number algorithm can be represented as:

```mermaid
flowchart TD
    A([Start]) --> B[/Read number n/]
    B --> C{Is n modulo 2 equal to 0?}
    C -- Yes --> D[/Display "Even"/]
    C -- No --> E[/Display "Odd"/]
    D --> F([End])
    E --> F
```

Read the diagram from Start, follow each arrow and check that every decision branch reaches an outcome. The diagram is a model of the algorithm; it is not executable Python code.

**Practice:** draw a flowchart for a program that asks for a score, rejects values outside 0–100, and displays whether the score is a pass or fail. Label both branches of every decision and make sure invalid input does not continue to the result step.

### 7.4 Algorithm versus program

| Algorithm | Program |
|---|---|
| Describes a solution method. | Implements instructions in a programming language. |
| Can be written in plain language, pseudocode or a diagram. | Uses the syntax of a specific language. |
| Does not depend on one programming language. | Must follow the rules of its language and execution environment. |
| Focuses on the logic of the solution. | Must express the logic in executable form. |

---

## 8. Programming languages

### 8.1 Why programming languages exist

Processors execute machine-level instructions. Humans need practical ways to express complex operations, organize solutions and maintain programs. Programming languages provide formal rules and abstractions for this purpose.

### 8.2 Machine language

Machine language consists of instructions encoded in forms directly understood by a processor architecture.

Characteristics:
- Specific to an instruction set architecture.
- Difficult for humans to read and write directly.
- Executed by the processor.

### 8.3 Assembly language

Assembly language uses symbolic instruction names and operands that correspond closely to machine instructions.

Example (illustrative assembly syntax; exact instructions vary by processor):

```asm
MOV R1, #5
ADD R1, R1, #3
```

**Conceptual explanation:**
- The first instruction places a value in a register.
- The second adds another value.
- Register names and syntax depend on the processor architecture and assembler.

An **assembler** translates assembly language into machine code or an object-file representation.

### 8.4 High-level languages

High-level languages provide abstractions that are generally easier for humans to read and organize.

Examples:
- Python.
- Java.
- C#.
- JavaScript.
- C and C++.

A high-level language does not mean that the computer directly executes human-readable text in every case. The source code may be compiled, interpreted or transformed into an intermediate representation before execution.

### 8.5 Compare language levels

| Level | Human readability | Relationship to hardware |
|---|---|---|
| Machine language | Very low | Processor instructions |
| Assembly language | Low to moderate | Symbolic representation of processor instructions |
| High-level language | Generally higher | Uses abstractions and requires translation or runtime support |

No single language is best for every problem. Language choice depends on requirements, ecosystem, performance, security, team skills and deployment environment.

---

## 9. Programming paradigms

A **programming paradigm** is a general style or approach to organizing programs.

### 9.1 Procedural programming

A program is organized around procedures or functions that perform steps.

Example:

```python
def calculate_total(price, quantity):
    return price * quantity

total = calculate_total(2500, 3)
print(total)
```

**Explanation:**
- `def` defines a function.
- `calculate_total` is the function name.
- `price` and `quantity` are parameters.
- `return` sends a result back to the caller.
- The final two lines call the function and display its result.

### 9.2 Object-oriented programming

Object-oriented programming organizes software around objects that combine data and behaviour.

Example:

```python
class Product:
    def __init__(self, name, price):
        self.name = name
        self.price = price

    def describe(self):
        return f"{self.name}: TSh {self.price}"

item = Product("Notebook", 2500)
print(item.describe())
```

**Explanation:**
- `class Product` defines a class.
- `__init__` initializes a new object.
- `self.name` and `self.price` store object attributes.
- `describe` is a method.
- `Product(...)` creates an object.
- Calling `item.describe()` executes the method.

Expected output:

```text
Notebook: TSh 2500
```

### 9.3 Functional programming

Functional programming emphasizes functions, expressions and controlled handling of state.

Example:

```python
prices = [1000, 2500, 1500]
with_tax = list(map(lambda price: price * 1.18, prices))
print(with_tax)
```

This example applies a function to each price. It is illustrative; real financial systems must handle currency precision, tax rules and rounding explicitly.

### 9.4 Declarative programming

Declarative programming describes what result is required rather than specifying every operational step.

Example SQL:

```sql
SELECT name
FROM learners
WHERE active = TRUE;
```

This asks the database for names of active learners. The database engine determines how to execute the query.

### 9.5 Event-driven programming

Event-driven programs respond to events such as clicks, messages or sensor signals.

Conceptual JavaScript example:

```javascript
button.addEventListener("click", function () {
    console.log("Button clicked");
});
```

The function runs when the click event occurs. This example assumes a variable named `button` already refers to a valid button element.

**Important:** paradigms can be combined. A real application may use object-oriented structures, functional transformations and event-driven interaction together.

---

## 10. Syntax

### 10.1 Definition

**Syntax** is the set of formal rules that determines how valid statements and expressions must be written in a programming language.

Syntax covers elements such as:
- Keywords.
- Identifiers and names.
- Operators.
- Parentheses and brackets.
- Indentation or statement terminators, depending on the language.
- The order and structure of language constructs.

Syntax answers: **Is this code written in a form the language accepts?**

### 10.2 Python syntax example

Correct code:

```python
price = 2500
quantity = 3
total = price * quantity
print(total)
```

Expected output:

```text
7500
```

Why it is syntactically valid:
1. `price`, `quantity` and `total` are valid identifiers.
2. `=` is used for assignment.
3. `*` is a valid multiplication operator.
4. Each statement follows Python's grammar.
5. Parentheses are correctly used in the function call.

### 10.3 Syntax error example

Incorrect code:

```python
if quantity > 0
    print("Valid quantity")
```

Problem: Python requires a colon after the condition.

Corrected code:

```python
if quantity > 0:
    print("Valid quantity")
```

Expected output when `quantity = 3`:

```text
Valid quantity
```

### 10.4 Indentation in Python

Python uses indentation to define blocks of code.

Correct:

```python
if score >= 50:
    print("Pass")
    print("Continue learning")
```

Incorrect indentation:

```python
if score >= 50:
print("Pass")
```

The second example raises an indentation-related syntax error because the body of the `if` statement is not indented.

### 10.5 Common syntax mistakes

| Mistake | Example | Correction |
|---|---|---|
| Missing colon | `if x > 0` | `if x > 0:` |
| Unclosed bracket | `print("Hello"` | `print("Hello")` |
| Incorrect indentation | Body not indented | Indent the block consistently |
| Misspelled keyword | `pritn("Hi")` | `print("Hi")` (the misspelling is a name error, not necessarily a syntax error) |

Be precise: not every typo is a syntax error. Some mistakes are valid code that fails at runtime.

### 10.6 How to diagnose syntax errors

1. Read the error message.
2. Locate the indicated line and inspect nearby lines.
3. Check punctuation, brackets, quotes and indentation.
4. Compare the code with the language's documented grammar.
5. Correct one issue at a time.
6. Run the program again.

### 10.7 Syntax exercises

1. Identify the missing syntax element in an `if` statement without a colon.
2. Correct an unclosed string literal.
3. Write a valid Python statement that displays `Hello, world!`.
4. Explain why indentation matters in Python.

---

## 11. Semantics

### 11.1 Definition

**Semantics** describes the meaning and behaviour of a valid program construct when it is interpreted or executed.

Semantics answers: **What does this valid code mean, and what does it do?**

A program may have correct syntax but incorrect semantics for the problem it is supposed to solve.

### 11.2 Example: valid syntax, unintended meaning

```python
price = 2500
quantity = 3
total = price + quantity
print(total)
```

Output:

```text
2503
```

This code is syntactically valid. However, if the goal is to calculate a shopping total, the operation is semantically wrong. It adds price and quantity instead of multiplying them.

Correct version:

```python
price = 2500
quantity = 3
total = price * quantity
print(total)
```

Output:

```text
7500
```

### 11.3 Another semantic example: wrong condition

```python
age = 16

if age >= 18:
    print("Eligible")
else:
    print("Not eligible")
```

The program is syntactically valid and its comparison has a defined meaning. Whether the result is correct depends on the actual eligibility rule being implemented. If the intended rule is a minimum age of 21, the condition is semantically wrong for that requirement.

### 11.4 Syntax versus semantics

| Syntax | Semantics |
|---|---|
| Concerned with structure and grammar. | Concerned with meaning and behaviour. |
| Invalid syntax may prevent code from being parsed. | Valid syntax may still express the wrong solution. |
| Example: missing colon in Python `if`. | Example: using addition instead of multiplication for a total. |
| Ask: “Is it written correctly?” | Ask: “Does it do what it is supposed to do?” |

### 11.5 How to check semantics

1. State the intended requirement in plain language.
2. Predict what the code should do.
3. Trace the values through each statement.
4. Run the code with known test cases.
5. Compare actual results with expected results.
6. Check boundary cases and invalid input.
7. Revise the algorithm or implementation if behaviour is wrong.

### 11.6 Semantics exercises

1. Explain why `total = price + quantity` may be wrong for a shopping total.
2. Write a valid condition that checks whether a score is at least 50.
3. Give an example of code that is syntactically valid but does not meet its intended requirement.
4. Explain how test cases help reveal semantic errors.

---

## 12. Variables, data types, operators and expressions

These four ideas work together in almost every program. A variable gives a value a name, a data type describes the kind of value, an operator performs an operation, and an expression combines values and operators to produce a result.

### 12.1 Variables

#### Meaning

A **variable** is a name that a program uses to refer to a value. In Python, assigning a value to a variable binds the name to an object. Other programming languages may use different storage and type models, so do not assume that every language handles variables in exactly the same way.

#### Why variables are useful

Variables allow a program to:
- Keep values that will be used later.
- Give meaningful names to information.
- Reuse a value without writing it repeatedly.
- Update program state as work progresses.
- Make calculations and decisions easier to understand.

#### Creating and using variables

```python
learner_name = "Asha"
score = 78
print(learner_name)
print(score)
```

Expected output:

```text
Asha
78
```

Line-by-line explanation:
1. `learner_name = "Asha"` assigns the string value `"Asha"` to the name `learner_name`.
2. `score = 78` assigns the integer value `78` to the name `score`.
3. `print(learner_name)` displays the value currently referenced by `learner_name`.
4. `print(score)` displays the value currently referenced by `score`.

The equals sign in an assignment statement (`=`) assigns a value; it does not ask whether two values are equal. Equality comparison uses `==`.

#### Reassignment

A variable can be assigned a new value. In Python, the name then refers to the newly assigned value.

```python
balance = 10000
balance = balance - 2500
print(balance)
```

Expected output: `7500`

The second statement reads the current value of `balance`, subtracts `2500`, and assigns the result back to the same name. This is an example of updating program state.

#### Naming rules and conventions

Python variable names:
- May contain letters, digits and underscores.
- Must not begin with a digit.
- Must not be a reserved Python keyword such as `if`, `for` or `class`.
- Are case-sensitive: `score`, `Score` and `SCORE` are different names.
- Should communicate the purpose of the value.

Prefer `total_price` or `student_count` over unclear names such as `x1` or `abc`. Python convention commonly uses `snake_case` for variable names.

#### Common mistakes

| Mistake | Why it is a problem | Better approach |
|---|---|---|
| Using a name that starts with a digit | It is not a valid Python identifier. | Start with a letter or underscore. |
| Writing `Score` when the variable is `score` | Names are case-sensitive. | Use the same spelling and capitalization. |
| Confusing `=` with `==` | Assignment and comparison have different purposes. | Use `=` to assign and `==` to compare. |
| Choosing names such as `x` for everything | The program becomes difficult to understand. | Choose names that describe the value. |

**Check your understanding:** Create variables for a product name, unit price and quantity. Display each value, calculate a subtotal, then change the quantity and calculate the new subtotal.

### 12.2 Data types

#### Meaning

A **data type** classifies a value and defines the kinds of operations that are meaningful for it. Types help a programming language determine how values are represented, checked and used.

Different languages use different type systems. Python is dynamically typed: a name is not permanently declared with one type, although each value still has a type.

#### Common Python built-in types

| Type | Meaning | Example | Typical use |
|---|---|---|---|
| `int` | Integer number | `25` | Counts and whole-number quantities. |
| `float` | Floating-point number | `3.14` | Measurements and decimal approximations. |
| `str` | Text string | `"Hello"` | Names, messages and other text. |
| `bool` | Boolean value | `True`, `False` | Conditions and logical decisions. |
| `list` | Ordered, mutable collection | `[1, 2, 3]` | A sequence of items that may change. |
| `tuple` | Ordered, immutable collection | `(1, 2, 3)` | A fixed sequence of items. |
| `dict` | Key-value mapping | `{"name": "Asha"}` | Related values accessed by keys. |
| `set` | Collection of unique elements | `{1, 2, 3}` | Membership checks and unique values. |

#### Inspecting values and types

```python
age = 20
temperature = 27.5
name = "Asha"
is_active = True

print(type(age))
print(type(temperature))
print(type(name))
print(type(is_active))
```

Expected output:

```text
<class 'int'>
<class 'float'>
<class 'str'>
<class 'bool'>
```

`type()` returns the type of the supplied value. Use it when exploring unfamiliar data or diagnosing a type-related problem.

#### Why type matters

An operation may behave differently depending on the types involved:

```python
print(5 + 2)
print("5" + "2")
```

Expected output:

```text
7
52
```

The first expression adds two numbers. The second joins two strings; this operation is called concatenation. The visible characters look similar, but their types cause different behaviour.

#### Type conversion

**Type conversion** changes a value from one type to another when the conversion is supported.

```python
age_text = "20"
age_number = int(age_text)
next_year = age_number + 1
print(next_year)
```

Expected output: `21`

Common conversion functions include `int()`, `float()`, `str()` and `bool()`. Conversion can fail: for example, `int("twenty")` raises a `ValueError` because the text is not a valid integer representation.

User input from Python's `input()` function is returned as a string, even when the user types digits:

```python
quantity_text = input("Enter quantity: ")
quantity = int(quantity_text)
print(quantity * 2)
```

If the user enters `4`, the output is `8`. If the user enters text such as `four`, conversion with `int()` fails. Later lessons will explore input validation and exception handling in more depth.

#### Mutability: a useful distinction

Some objects can be changed after creation; these are **mutable**. A Python list is mutable. A string and tuple are **immutable**: operations that appear to change them create a new value rather than changing the original object.

```python
items = ["book", "pen"]
items.append("bag")
print(items)

message = "Hello"
message = message + " there"
print(message)
```

Expected output:

```text
['book', 'pen', 'bag']
Hello there
```

The list is modified by `append()`. The string name is assigned a new string value after concatenation.

#### Common mistakes

- Treating a numeric string such as `"42"` as if it were the integer `42`.
- Assuming `/` always produces an integer; Python's `/` produces a floating-point result.
- Converting untrusted input without considering invalid values.
- Assuming every collection type is mutable.

**Check your understanding:** Identify the type of each value: `42`, `42.0`, `"42"`, `False`, `[4, 2]` and `{"score": 42}`. Explain why `42 + 1` and `"42" + "1"` produce different results.

### 12.3 Operators

#### Meaning

An **operator** is a symbol or keyword that tells the language to perform an operation on one or more values. The values an operator works with are called operands.

#### Arithmetic operators

| Operator | Operation | Example | Result |
|---|---|---|---:|
| `+` | Addition | `5 + 2` | `7` |
| `-` | Subtraction | `5 - 2` | `3` |
| `*` | Multiplication | `5 * 2` | `10` |
| `/` | Division | `5 / 2` | `2.5` |
| `//` | Floor division | `5 // 2` | `2` |
| `%` | Modulo (remainder) | `5 % 2` | `1` |
| `**` | Exponentiation | `5 ** 2` | `25` |

Floor division rounds the quotient down to the nearest integer value; with negative numbers, this is toward negative infinity. Modulo returns the remainder associated with floor division.

#### Comparison operators

Comparison operators compare values and produce a Boolean result (`True` or `False`).

| Operator | Meaning | Example | Result |
|---|---|---|---|
| `==` | Equal to | `5 == 5` | `True` |
| `!=` | Not equal to | `5 != 3` | `True` |
| `>` | Greater than | `5 > 3` | `True` |
| `<` | Less than | `5 < 3` | `False` |
| `>=` | Greater than or equal to | `5 >= 5` | `True` |
| `<=` | Less than or equal to | `3 <= 5` | `True` |

#### Logical operators

Logical operators combine or reverse Boolean conditions:

- `and` is true only when both operands are true.
- `or` is true when at least one operand is true.
- `not` reverses a Boolean value.

```python
has_account = True
email_verified = False
print(has_account and email_verified)
print(has_account or email_verified)
print(not email_verified)
```

Expected output:

```text
False
True
True
```

Python's `and` and `or` use short-circuit evaluation: the second operand may not be evaluated if the first operand already determines the result. They can also return one of their operands rather than always returning a Boolean; in conditional expressions, their truth value is what matters.

#### Assignment operators

Assignment operators bind or update a variable:

| Operator | Example | Equivalent idea |
|---|---|---|
| `=` | `score = 10` | Assign 10 to `score`. |
| `+=` | `score += 2` | Add 2 and assign the result back. |
| `-=` | `score -= 2` | Subtract 2 and assign the result back. |
| `*=` | `score *= 2` | Multiply by 2 and assign the result back. |

#### Operator precedence

When an expression contains multiple operators, precedence rules determine which operations are evaluated first. Parentheses make the intended order explicit.

```python
result_without_parentheses = 2 + 3 * 4
result_with_parentheses = (2 + 3) * 4
print(result_without_parentheses)
print(result_with_parentheses)
```

Expected output:

```text
14
20
```

Multiplication has higher precedence than addition, so the first expression is `2 + (3 * 4)`. Parentheses change the order in the second expression.

#### Common mistakes and safety checks

- Using `=` when you mean to compare values with `==`.
- Assuming `/` and `//` produce the same result.
- Dividing by zero, which raises `ZeroDivisionError`.
- Forgetting precedence rules in a long expression; use parentheses to make the intention clear.
- Comparing values of incompatible types without checking the language's rules.

**Check your understanding:** Write expressions to calculate a total cost, test whether a score is at least 50, and check whether a user is both registered and verified. Predict each result before running the expressions.

### 12.4 Expressions

#### Meaning

An **expression** is a combination of literals, variables, operators, function calls or other language constructs that is evaluated to produce a value.

Examples of expressions:

- `5 + 3` produces `8`.
- `price * quantity` produces a calculated amount when both names contain suitable numeric values.
- `score >= 50` produces a Boolean result.
- `name.upper()` calls a method and produces an uppercase string.

#### How expressions are evaluated

To understand an expression:
1. Identify its values, variable names and function calls.
2. Determine the type of each relevant value.
3. Apply parentheses and operator precedence.
4. Evaluate the operations according to the language rules.
5. Identify the final value and its type.

#### Worked example

```python
price = 2500
quantity = 3
discount = 1000
subtotal = price * quantity
total = subtotal - discount
is_large_order = quantity >= 3

print(subtotal)
print(total)
print(is_large_order)
```

Expected output:

```text
7500
6500
True
```

Explanation:
- `price * quantity` multiplies 2500 by 3, producing 7500.
- `subtotal - discount` subtracts 1000 from 7500, producing 6500.
- `quantity >= 3` compares 3 with 3, producing `True`.
- Each `print()` call displays the value produced by its argument expression.

#### Expressions and statements

An expression produces a value. A **statement** performs an action or controls execution. For example, `price * quantity` is an expression, while `total = price * quantity` is an assignment statement containing an expression.

Understanding this distinction helps you read code and identify which parts calculate values and which parts carry out actions.

#### Common mistakes

- Forgetting that an expression's result has a type.
- Misreading operator precedence.
- Using a variable before assigning it, which can raise `NameError` in Python.
- Building a valid expression that does not represent the required business rule.

**Check your understanding:** Write an expression for the average of three test scores. Then write a Boolean expression that checks whether the average is at least 50. Test your expressions with values below, equal to and above 50.

### 12.5 Integrated practice

Use the concepts together in this small program:

```python
product_name = "Notebook"
unit_price = 1500
quantity = 4
discount = 1000

subtotal = unit_price * quantity
total = subtotal - discount
has_discount = discount > 0

print("Product:", product_name)
print("Subtotal:", subtotal)
print("Total:", total)
print("Discount applied:", has_discount)
```

Expected output:

```text
Product: Notebook
Subtotal: 6000
Total: 5000
Discount applied: True
```

Verify the program by changing the quantity, unit price and discount. Predict the output first, run the program, then compare your prediction with the actual result. Consider what should happen if a discount is greater than the subtotal; the program currently permits a negative total, so a real checkout system would need an explicit business rule and validation.

---
## 13. Control structures and control flow

Control structures determine the order in which instructions execute.

### 13.1 Sequence

Sequence means instructions run in order.

```python
name = "Asha"
greeting = "Hello, " + name
print(greeting)
```

The program assigns a name, creates a greeting and displays it in that order.

### 13.2 Selection

Selection chooses which instructions run based on a condition.

```python
score = 67

if score >= 50:
    print("Pass")
else:
    print("Try again")
```

Expected output:

```text
Pass
```

Explanation:
- `if` evaluates the condition.
- `score >= 50` produces a Boolean value.
- If the condition is true, the first block executes.
- Otherwise, the `else` block executes.

### 13.3 Iteration

Iteration repeats a block of instructions.

```python
for number in range(1, 4):
    print(number)
```

Expected output:

```text
1
2
3
```

The `range(1, 4)` expression produces 1, 2 and 3; the ending value 4 is excluded.

### 13.4 While loop

A `while` loop repeats while its condition remains true.

```python
count = 1

while count <= 3:
    print(count)
    count += 1
```

Expected output:

```text
1
2
3
```

The statement `count += 1` increases the value by one. Without a suitable update or exit condition, a loop may never terminate.

### 13.5 Compare the three structures

| Structure | Purpose | Common example |
|---|---|---|
| Sequence | Execute steps in order. | Calculate then display a total. |
| Selection | Choose a path. | Check whether a score is a pass. |
| Iteration | Repeat steps. | Process every item in a list. |

---

## 14. How a program is executed

### 14.1 Source code

Source code is the human-readable program text written in a language such as Python, Java or C.

### 14.2 Translation and execution

The exact process depends on the language and runtime.

A simplified view:

1. You write source code.
2. A language tool checks and processes the code.
3. The code may be compiled, interpreted or translated into an intermediate form.
4. A runtime or operating-system environment provides required services.
5. Processor instructions execute.
6. The program produces output or interacts with other systems.

### 14.3 Compiler

A **compiler** translates source code into another representation, such as machine code or bytecode.

A compiled program may still need libraries, runtime components or a compatible operating system.

### 14.4 Interpreter

An **interpreter** executes code by interpreting source code or an intermediate representation.

Real language implementations may combine compilation and interpretation. Avoid assuming that every language uses only one simple execution model.

### 14.5 Python example

Python code:

```python
print("Hello, world!")
```

Run it using:

```bash
python hello.py
```

On some systems, use:

```bash
python3 hello.py
```

Expected output:

```text
Hello, world!
```

The Python implementation processes the program using its interpreter/runtime. The exact internal execution steps depend on the Python implementation and version.

---

## 15. Errors and debugging

### 15.1 Syntax errors

A syntax error occurs when code violates the language's grammatical rules.

Example:

```python
if score > 50
    print("Pass")
```

The colon is missing after the condition.

### 15.2 Runtime errors

A runtime error occurs while a program is executing.

Example:

```python
number = 10
result = number / 0
print(result)
```

This attempts division by zero and raises an exception.

### 15.3 Logic errors

A logic error occurs when a program runs but produces an incorrect result for its intended purpose.

Example:

```python
length = 5
width = 3
area = length + width
print(area)
```

The program runs, but rectangle area should be calculated using multiplication, not addition.

Correct version:

```python
area = length * width
print(area)
```

Expected output: `15`.

### 15.4 Debugging process

1. Reproduce the problem.
2. Record the exact input and observed behaviour.
3. Read error messages and identify the relevant location.
4. Form a hypothesis about the cause.
5. Inspect values and execution steps.
6. Change one thing at a time.
7. Run the same test again.
8. Add tests to prevent the problem from returning.

---

## 16. Abstraction

### 16.1 Definition

**Abstraction** is the practice of representing a complex system through a simpler model or interface while hiding details that are not currently necessary.

### 16.2 Everyday example

When using a calculator, you press buttons and receive a result. You do not need to manage CPU registers or electrical signals to perform addition.

The calculator interface abstracts the lower-level implementation.

### 16.3 Programming example: function abstraction

```python
def calculate_total(price, quantity):
    return price * quantity

print(calculate_total(2500, 3))
```

You can use `calculate_total` without repeating the multiplication steps every time.

### 16.4 Benefits

- Reduces complexity.
- Encourages reuse.
- Makes code easier to understand.
- Separates responsibilities.
- Helps teams work with stable interfaces.

### 16.5 Limitations

Abstraction does not eliminate complexity. It can hide important performance, security or failure details. When something goes wrong, understanding the underlying layer may be necessary.

---

## 17. Guided practical: run and modify a Python program

### Objective
Run a program, explain its statements and modify its behaviour.

### Step 1 — Create the file

Create a file named `shopping_total.py`.

### Step 2 — Enter the code

```python
unit_price = 2500
quantity = 3
total = unit_price * quantity

print("Total:", total)
```

### Step 3 — Understand each line

| Line | Explanation |
|---|---|
| `unit_price = 2500` | Associates the name `unit_price` with the integer value 2500. |
| `quantity = 3` | Associates the name `quantity` with the integer value 3. |
| `total = unit_price * quantity` | Multiplies the two values and assigns the result to `total`. |
| `print("Total:", total)` | Displays the label and calculated value. |

### Step 4 — Run the program

Open a terminal in the folder containing the file and run:

```bash
python shopping_total.py
```

If required by your system, use:

```bash
python3 shopping_total.py
```

Expected output:

```text
Total: 7500
```

### Step 5 — Modify and test

Change `quantity = 3` to `quantity = 4`, save and run again.

Expected output:

```text
Total: 10000
```

### Step 6 — Extend the program

Add a discount amount and calculate the final total. First write the formula in plain language, then implement it. Test a zero discount and a discount equal to the subtotal. Do not allow a negative final total unless the requirements explicitly define such behaviour.

### Troubleshooting

| Symptom | Possible cause | What to check |
|---|---|---|
| Command not found | Python not installed or not on PATH | Use an approved Python environment or interpreter command. |
| File not found | Terminal is in another folder | Navigate to the folder containing the file. |
| Old output appears | File was not saved or a different file was run | Save changes and verify the file path. |
| Syntax error | Code structure is invalid | Check spelling, brackets, quotes and indentation. |
| Wrong total | Formula or values are incorrect | Trace each value and check the operator. |

---

## 18. Exercises

### Foundation
1. Define software and programming.
2. Name four categories of software and give one example of each.
3. Explain the difference between an algorithm and a program.
4. Define syntax and semantics in your own words.
5. Identify the data type of `42`, `3.5`, `"DIT"` and `False`.

### Intermediate
1. Write pseudocode to calculate the average of three numbers.
2. Write Python code that checks whether a number is positive, negative or zero.
3. Write a loop that displays numbers from 1 to 5.
4. Give one syntax error, one runtime error and one logic error.
5. Explain why a syntactically valid program can still be incorrect.

### Advanced
1. Compare procedural and object-oriented approaches for a simple student-record application.
2. Design an algorithm that validates a password length and explain its limitations. Do not collect or expose real passwords.
3. Modify the shopping program to calculate a discount and design test cases for normal and boundary values.
4. Explain one abstraction used in a web application and describe a case where understanding the hidden layer becomes necessary.

---

## 19. Self-assessment

- [ ] I can distinguish system software, application software, development tools and firmware.
- [ ] I can explain an algorithm and write simple pseudocode.
- [ ] I can distinguish machine, assembly and high-level languages.
- [ ] I can explain syntax with a valid and invalid code example.
- [ ] I can explain semantics with an example of valid code that solves the wrong problem.
- [ ] I can use variables, data types, operators and expressions in a simple program.
- [ ] I can explain sequence, selection and iteration.
- [ ] I can distinguish syntax, runtime and logic errors.
- [ ] I can run and modify the Python demonstration.
- [ ] I can explain abstraction and its limitations.

Revisit any section you cannot explain without copying the definition.

## 20A. Additional runnable Python practice

After completing the guided shopping-total exercise, work through the [Python Foundations practice project](examples/python-foundations/README.md). It reinforces Python variables, numeric types, functions, selection, input validation and automated tests in one small program.

Run the program, inspect the functions, execute its unit tests and complete at least two experiments. The grade boundaries are fictional and are not an official academic grading scale. Do not submit the example unchanged as your assignment.

## 20. Summary

Software provides instructions and services that make computing systems useful. Programming turns problem-solving methods into executable instructions. Algorithms describe solution steps, while programs implement those steps in a language. Syntax defines valid structure; semantics explains meaning and behaviour. Variables, types, operators and control structures are fundamental building blocks. Programs are processed by language tools and runtimes, and must be tested to detect syntax, runtime and logic errors. Abstraction helps manage complexity but does not remove underlying limitations.

## 21. Further learning

- [Python 3 Documentation](https://docs.python.org/3/)
- [Python Tutorial](https://docs.python.org/3/tutorial/)
- [Java Documentation](https://docs.oracle.com/en/java/)
- [MDN Web Docs — JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- [Git Documentation](https://git-scm.com/doc)

If you are completely new to programming, follow this lesson's explanations and examples before relying on language reference documentation, which may assume prior knowledge.

**Next:** [Session 01C — Software Engineering and SDLC](session-01c-software-engineering-and-sdlc.md).
