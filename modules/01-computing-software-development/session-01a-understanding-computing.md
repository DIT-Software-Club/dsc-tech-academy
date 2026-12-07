# Session 01A — Understanding Computing

**Module:** 01 — Introduction to Computing & Software Development  
**Level:** Beginner  
**Prerequisites:** None  
**Estimated study effort:** Flexible; take the time needed to understand and practise each section.

---

## 1. Session overview

This lesson introduces computing and the basic structure of a computer system. You will learn what computing means, how data becomes useful information, how a computer receives and processes input, and how hardware components work together.

You do not need previous programming experience. Everyday examples such as a calculator, smartphone, ATM interface or student portal will help you connect the concepts to systems you already use.

## 2. Learning objectives

By the end of this lesson, you should be able to:

1. Define computing and explain what makes a device a computer.
2. Distinguish data from information using examples.
3. Explain the input–processing–output–storage (IPOS) model and its limitations.
4. Identify major hardware components and describe their roles.
5. Explain the difference between memory and persistent storage.
6. Describe the role of an operating system and device drivers.
7. Trace a simple digital task from user input to output.
8. Distinguish what you can observe from what you can only infer about a system.

## 3. Prerequisites and preparation

No formal computing or programming knowledge is required. You only need familiarity with a phone, computer or another digital device.

**Useful materials:** notebook, pen, and optionally a phone or computer. If you do not have a device available, use the examples and draw the diagrams on paper.

**Before you begin:** choose one digital system you have used, such as a calculator, clock, browser, messaging application or mobile-money interface. You will use it in the exercises.

---

## 4. Key terminology

| Term | Meaning |
|---|---|
| Computing | Using computational processes to represent, process, store or communicate information. |
| Computer | A programmable electronic or digital system that processes data according to instructions. |
| Data | Recorded values, symbols or observations. |
| Information | Data interpreted in a context so that it becomes meaningful or useful. |
| Hardware | The physical components of a computing system. |
| Software | Programs, instructions and related data used by a computing system. |
| Input | Data or signals supplied to a system. |
| Processing | Operations performed on data according to instructions. |
| Output | A result or signal produced by a system. |
| Storage | Retaining data for later use. |
| Memory | Components used to hold data and instructions for computer operations; the term includes different technologies and roles. |
| Operating system (OS) | System software that manages hardware resources and provides common services to applications. |

Do not try to memorize this table alone. Each term is explained and applied in the sections below.

---

## 5. What is computing?

### 5.1 Definition

**Computing** is the activity of carrying out operations on data using defined methods and computational systems. These operations may include calculating, comparing, organizing, transforming, storing, retrieving and transmitting data.

Computing is broader than using a desktop or laptop. It occurs in smartphones, vehicles, hospital equipment, payment terminals, industrial controllers, servers and many embedded devices.

### 5.2 Why computing is useful

Computing helps people and organizations to:

- Process large amounts of data consistently.
- Perform repetitive operations quickly.
- Store and retrieve information.
- Communicate across distances.
- Model, simulate and analyse problems.
- Automate tasks under defined rules.

Computers do not automatically understand human intentions. They operate using instructions, data and mechanisms designed by people. The quality of the result depends on the instructions, input data, hardware, software and operating conditions.

### 5.3 Examples

| Situation | Computing activity |
|---|---|
| Calculator | Performs arithmetic operations on supplied values. |
| Mobile banking | Processes authorized requests and communicates with banking services. |
| Weather service | Collects measurements and calculates or presents forecasts. |
| Traffic control | Processes sensor signals and controls traffic equipment according to configured rules. |
| Learning platform | Stores course information and processes user requests. |

### 5.4 Check your understanding

1. Is a smartphone a computing device? Explain why.
2. Give two examples of computing that do not involve a laptop.
3. Why is it inaccurate to say that a computer simply “thinks like a human”?

---

## 6. What is a computer?

### 6.1 Definition

A **computer** is a programmable system that accepts data, performs operations according to instructions, and produces or stores results.

A typical computer system contains hardware and software working together. Some computers are general-purpose, while others are designed for a narrow set of tasks.

### 6.2 General-purpose and special-purpose computers

| Type | Explanation | Examples |
|---|---|---|
| General-purpose | Can run different programs for different tasks. | Laptop, desktop, smartphone. |
| Special-purpose / embedded | Designed to perform a specific function or a limited set of functions. | Digital thermostat, vehicle control unit, dedicated industrial controller. |

The distinction is about intended use, not physical size. A small device can contain a powerful computer.

### 6.3 Characteristics and limitations

Common characteristics include programmability, speed, repeatability, storage and the ability to process different types of data.

However:
- A computer can produce incorrect results if its instructions or input are incorrect.
- A computer depends on electrical power or another suitable energy source.
- A computer may fail because of hardware faults, software defects or environmental conditions.
- A computer does not guarantee that stored information is true, complete or current.

---

## 7. Data and information

### 7.1 What is data?

**Data** refers to recorded values, symbols or observations. Data may be numeric, textual, visual, audio-based or represented in another digital form.

Examples:
- `25`
- `"Amina"`
- `2026-12-07`
- A temperature sensor reading.
- A photograph or audio recording.

A value by itself may not communicate enough meaning.

### 7.2 What is information?

**Information** is data interpreted in a context. Context explains what a value represents, where it came from, when it was recorded and why it matters.

### 7.3 Worked comparison

Suppose a report contains the value `35`.

| Data alone | Context added | Possible information |
|---|---|---|
| 35 | Temperature in degrees Celsius, measured in a classroom | The classroom temperature reading is 35°C. |
| 35 | Number of registered learners in a class | The class has 35 registered learners. |
| 35 | Age measured in years | A person's recorded age is 35 years. |

The number is the same, but its meaning changes with context.

### 7.4 How data becomes information

A simplified process is:

1. **Collect:** obtain values from users, sensors, files or another system.
2. **Validate:** check whether values have an acceptable format or range.
3. **Process:** calculate, classify, sort, compare or combine values.
4. **Interpret:** apply context, units, labels and rules.
5. **Present:** display or communicate the result to someone who needs it.

Example: a shop records item prices and quantities, calculates totals, and presents a receipt. The receipt is useful because the numbers are connected to item names, quantities, currency and a transaction.

### 7.5 Data quality matters

Information can be misleading when data is:
- Inaccurate: the recorded value is wrong.
- Incomplete: important values are missing.
- Inconsistent: different records use conflicting formats or meanings.
- Outdated: the value no longer represents the current situation.
- Uncontextualized: units, dates or sources are unknown.

**Exercise:** Write three values you encounter daily. For each, state what additional context is needed before it becomes meaningful information.

---

## 8. The Input–Processing–Output–Storage model

The **IPOS model** is a simplified way to understand what a computer system does.

<escape>
[Input] → [Processing] → [Output]
                 ↕
              [Storage]
</escape>

### 8.1 Input

Input is data or a signal supplied to a computer system.

Examples:
- Typing text using a keyboard.
- Touching a button on a screen.
- Scanning a barcode.
- Reading a temperature from a sensor.
- Receiving data over a network.

Input devices convert human actions or physical signals into forms the system can process.

### 8.2 Processing

Processing is the set of operations performed on input data according to instructions.

Examples:
- Adding two numbers.
- Checking whether a password matches an authentication record.
- Sorting a list of names.
- Calculating a shopping total.
- Applying rules to determine whether a request is allowed.

Processing may involve the CPU, memory, software and other specialized hardware.

### 8.3 Output

Output is the result produced by a system.

Examples:
- Text displayed on a screen.
- A printed receipt.
- Sound from a speaker.
- A message sent to another system.
- A control signal sent to a device.

Output may be intended for a person, another computer or a physical process.

### 8.4 Storage

Storage retains data so that it can be used later. A system may store input data, program files, configuration, intermediate results or final records.

Examples:
- Saving a document to an SSD.
- Storing a transaction record in a database.
- Saving a photograph to flash storage.
- Keeping temporary working values in RAM while a program runs.

### 8.5 Worked example: a basic calculator

You enter `12 + 8`.

| Stage | What happens |
|---|---|
| Input | The values 12 and 8, plus the addition operation, are entered. |
| Processing | The calculator applies the addition operation. |
| Output | The display shows 20. |
| Storage | The calculator may keep the current expression temporarily or save history, depending on its design. |

Do not assume every calculator saves calculation history. The visible interface alone does not reveal every internal implementation detail.

### 8.6 Limitations of IPOS

IPOS is a learning model, not a complete description of every computer architecture. Real systems may process data in parallel, exchange network messages, use caches, interrupt operations, or repeatedly receive input and produce output. Storage is not always a separate final step; it can be involved throughout processing.

**Check:** Draw an IPOS diagram for a messaging application. Label what the user supplies, what the application does, what appears on screen and what might be stored. Mark internal details you cannot verify as assumptions.

---

## 9. Computer hardware

### 9.1 What is hardware?

**Hardware** means the physical parts of a computing system that can be physically manufactured, connected or handled.

Hardware provides the physical capability to receive signals, process instructions, store data and communicate results.

### 9.2 Central Processing Unit (CPU)

**Purpose:** The CPU executes instructions and performs computational operations.

Important ideas:
- **Control unit:** coordinates instruction execution and directs operations.
- **Arithmetic Logic Unit (ALU):** performs arithmetic and logical operations.
- **Registers:** very small, very fast storage locations inside the CPU used during instruction execution.
- **Clock:** provides timing signals for coordinated operations. Clock frequency is not the only measure of processor performance.

**Example:** When a program adds two values, CPU instructions perform the required operations and make the result available to the program.

**Important limitation:** Not every computation is performed only by the CPU. GPUs and other accelerators can handle specialized workloads.

### 9.3 Random Access Memory (RAM)

**Purpose:** RAM holds data and instructions that active programs need to access.

Characteristics:
- It is designed for fast working access.
- It is generally volatile: its contents are lost when power is removed.
- More RAM can help a system keep more active data available, but does not automatically make every task faster.

**Example:** When you open an application, parts of its code and working data are loaded into memory.

### 9.4 Persistent storage

Persistent storage retains data when power is off.

Examples:
- Solid State Drive (SSD).
- Hard Disk Drive (HDD).
- Flash storage in phones and USB drives.

| RAM | Persistent storage |
|---|---|
| Used for active working data. | Used for long-term files and installed software. |
| Generally volatile. | Retains data without continuous power. |
| Usually faster for direct working access. | Usually has greater capacity at lower cost per unit. |
| Contents are not normally retained after shutdown. | Files normally remain after shutdown. |

Do not confuse memory capacity with storage capacity.

### 9.5 Motherboard and interconnection

The motherboard or main circuit board provides connections among major components. Communication may use buses, point-to-point links, controllers and other interfaces. Modern systems do not all use the same physical arrangement.

### 9.6 Input devices

Examples include:
- Keyboard.
- Mouse or touchpad.
- Touchscreen.
- Microphone.
- Camera.
- Barcode scanner.
- Sensors.

Their role is to provide data or signals to the system.

### 9.7 Output devices

Examples include:
- Monitor or display.
- Printer.
- Speakers.
- Projector.
- Actuators and control interfaces.

Some devices perform both input and output. A touchscreen displays information and detects touch.

### 9.8 Graphics Processing Unit (GPU)

A GPU is designed to perform many operations in parallel and is widely used for graphics. GPUs can also accelerate suitable scientific, data-processing and machine-learning workloads.

A GPU does not replace the CPU in every task. Different processors are optimized for different kinds of work.

### 9.9 Network interface

A network interface allows a computer to communicate over a network using wired or wireless technologies. Examples include Ethernet and Wi-Fi interfaces.

A network connection does not guarantee that a remote service is available; routers, links, DNS, servers, authentication and other dependencies may fail.

### 9.10 System-on-chip (SoC)

Many phones and embedded devices integrate several computing components into one chip package. A system-on-chip may include CPU cores, graphics, memory controllers, image processing and communication components.

This means a phone does not necessarily contain separate chips for every function described in a simplified desktop-computer diagram.

---

## 10. Software and the operating system

### 10.1 Hardware needs software

Hardware provides physical capability, but software supplies instructions and rules that tell the system what operations to perform.

Examples:
- A keyboard generates input signals; software interprets them.
- A display presents output; software determines what should be displayed.
- Storage retains files; software manages file formats and access.

### 10.2 What is an operating system?

An **operating system (OS)** is system software that manages computer resources and provides common services to applications.

Examples include Microsoft Windows, Linux distributions, Android, macOS and iOS.

### 10.3 Main operating system responsibilities

| Responsibility | Explanation |
|---|---|
| Process management | Creates, schedules and manages running processes. |
| Memory management | Allocates and manages memory used by programs. |
| File management | Organizes files and directories and controls access. |
| Device management | Coordinates access to hardware devices. |
| Security and access control | Helps enforce identities, permissions and isolation. |
| User interface | Provides ways for users to interact with the system. |
| Networking | Provides common networking capabilities to applications. |

### 10.4 Device drivers

A **device driver** is software that allows an operating system to communicate with or control a particular hardware device through a defined interface.

For example, a printer driver helps the operating system send instructions in a form the printer can use.

Not every device requires a separately installed driver by the user; many drivers are included in the operating system or delivered automatically.

---

## 11. How hardware and software work together

Consider opening a saved document:

1. You select the document using a mouse, keyboard or touchscreen.
2. The operating system receives the input event.
3. The file manager or application requests access to the file.
4. The storage device supplies the required data.
5. The operating system and application use memory while processing the document.
6. The CPU executes instructions; the GPU may help render parts of the display.
7. The display presents the document to you.

This is a simplified flow. Real operating systems use caching, background processes, permissions and other mechanisms.

**Reflection:** Identify which steps are directly visible to you and which are technical explanations of what may happen internally.

---

## 12. Guided practical: analyse a familiar device

### Objective
Identify the hardware and software roles involved in one everyday computing task.

### Steps
1. Choose a phone, laptop, desktop or another digital device you can lawfully inspect.
2. Identify at least three input methods or input devices.
3. Identify at least two output methods or output devices.
4. Find the operating system name if it is visible in the device settings.
5. Identify one example of persistent storage.
6. Describe one task and trace its input, processing, output and storage.
7. Separate facts you observed from details you inferred.

### Expected deliverable
A labelled diagram or table containing:
- Device and task.
- Inputs.
- Processing (observed or inferred).
- Outputs.
- Storage.
- Hardware components.
- Operating system or software where known.
- At least one limitation or possible failure.

### Safety
Do not open a device casing or modify system settings unless you are qualified and authorized. Do not expose personal files, serial numbers, account details or private information in screenshots.

---

## 13. Common misconceptions

| Misconception | Correction |
|---|---|
| A computer is only a desktop or laptop. | Phones, servers and embedded controllers are also computers. |
| Data and information mean exactly the same thing. | Information is data interpreted in context. |
| RAM and storage are interchangeable. | RAM is working memory; persistent storage retains files. |
| The CPU performs every operation in a computer. | GPUs and other specialized components also perform computation. |
| Every computer has the same internal layout. | Architecture varies across devices and purposes. |
| The operating system is the only software on a computer. | Applications, drivers, firmware and other software also exist. |
| A visible screen reveals the whole system. | Internal processing and remote dependencies may not be visible. |

---

## 14. Exercises

### Foundation
1. Define computing in your own words.
2. Give four examples of computers that are not desktop PCs.
3. Explain the difference between data and information.
4. Name four hardware components and state one role for each.
5. Explain why RAM is different from persistent storage.

### Intermediate
1. Draw an IPOS model for an ATM balance enquiry. Use a hypothetical example; do not perform a real transaction.
2. Explain how an operating system helps an application use hardware.
3. Describe what may happen when a phone loses its network connection while an application is open.
4. Compare a general-purpose computer with an embedded computer.

### Advanced
1. Explain why IPOS is a useful but incomplete model of a modern networked application.
2. Compare the roles of CPU, GPU and RAM in a graphics-intensive application.
3. Analyse a digital service and separate at least five observable facts from five assumptions about its internal operation.

---

## 15. Self-assessment

You are ready to continue when you can do these without copying the lesson:

- [ ] Explain computing and give relevant examples.
- [ ] Distinguish data from information.
- [ ] Draw and explain IPOS.
- [ ] Explain CPU, RAM, persistent storage and input/output devices.
- [ ] Describe the role of an operating system and a device driver.
- [ ] Trace a simple task through hardware and software.
- [ ] Identify assumptions and limitations in your explanation.

If an item is difficult, revisit its section, create another example and explain it aloud or in writing.

## 16. Summary

Computing involves processing, storing, representing and communicating data. A computer follows instructions using hardware and software. Data becomes useful information when interpreted in context. The IPOS model provides a starting point for understanding system behaviour, while hardware components such as CPU, RAM, storage and input/output devices work together under software control. Operating systems manage resources and provide services to applications.

## 17. Further learning

- [ACM — Computing Curricula and curricular guidance](https://ccecc.acm.org/guidance)
- [ACM/IEEE — Computing Curricula 2020](https://www.acm.org/binaries/content/assets/education/curricula-recommendations/cc2020.pdf)
- [Operating system concepts — Linux manual pages](https://man7.org/linux/man-pages/)
- [Microsoft Learn](https://learn.microsoft.com/)

Use these resources to deepen the concepts. Documentation may describe specific operating systems or architectures; always note which platform a technical explanation applies to.

**Next:** [Session 01B — Software and Programming](session-01b-software-and-programming.md).
