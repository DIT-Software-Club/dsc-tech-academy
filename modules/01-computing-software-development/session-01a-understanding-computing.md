# Session 01A — Understanding Computing

## Overview and objectives
This session introduces computing, computers, data, information and the physical components of a computing system. By the end, learners should define the key terms, trace data through a simplified system model and identify the roles of major hardware components.

## Key terminology
**Computing** is the study and practice of representing, processing, storing and communicating information through computational systems. A **computer** is a programmable electronic system that accepts data, performs operations according to instructions, stores data and produces results. **Data** are recorded symbols or observations; **information** is data interpreted in context. **Hardware** is the physical equipment; **software** is the instructions and associated data that direct it. **Input** is data supplied to a system; **processing** transforms data; **output** communicates results; **storage** retains data for later use.

## What computing includes
Computing is broader than using a laptop. It includes algorithm design, information representation, software construction, networking, data management and the study of how systems solve problems. It supports banking, transport, education, agriculture, communication, science and public services. A sound solution begins by understanding a problem, identifying available information and constraints, designing a process, implementing it and evaluating its result.

## What is a computer?
A computer executes operations encoded in software and hardware. General-purpose computers can run different programs. Examples include desktops, laptops, servers and smartphones. Embedded controllers in appliances and vehicles are computers designed for particular roles. A computer does not understand a task as a human does; its behaviour depends on instructions, input, configuration and operating environment.

## Data versus information
The values 18, 22, 20 and 24 have unclear meaning alone. If they are daily temperatures in degrees Celsius for a known location and dates, context makes them interpretable. An average may provide useful information. Accuracy, relevance and timeliness affect its usefulness.

## Input–processing–output–storage model
A useful introductory model is **Input → Processing → Output**, with **Storage** supporting the stages. For example, a mobile-money transaction receives user details, validates and processes a request, returns a result and stores a transaction record. This is only a simplified model: a real service may involve authentication, networks, multiple backend services, external providers and failure handling.

## Hardware components
- **CPU:** executes machine instructions. Performance depends on architecture, cores, cache, clock behaviour and workload, not clock speed alone.
- **RAM:** fast working memory used by active programs. It is generally volatile, meaning contents are lost when power is removed.
- **Persistent storage:** SSDs, hard drives and flash storage retain data without continuous power. It differs from RAM in speed, cost and purpose.
- **Motherboard:** connects components and provides communication pathways.
- **GPU:** accelerates graphics and some parallel workloads.
- **Input devices:** keyboard, mouse, camera, microphone, touch screen and sensors.
- **Output devices:** display, speakers, printer and actuators.
- **Network interface:** supports wired or wireless communication.
- **Power and cooling:** supply energy and keep components within safe operating conditions.

## Guided application analysis
Choose a calculator, browser, messaging app or school portal. Identify users and purpose; inputs; likely processing; visible outputs; possible stored data; hardware/software involved; and possible failures. Clearly separate what you observe from what you infer.

## Practical lab
Draw a labelled input–process–output–storage diagram for the chosen application. Add devices, users and network links. Show one normal flow and one failure case, such as invalid input or loss of connectivity.

## Exercises
**Foundation:** define computing, computer, data and information; list input and output devices.

**Intermediate:** explain RAM versus persistent storage and analyse a ticket-booking application with the system model.

**Advanced:** identify where this simplified model hides complexity in a networked service and explain why security and privacy require additional analysis.

## Common misconceptions
A computer is not only a laptop; RAM is not persistent storage; raw data needs context; a model is not a complete description; and a fast CPU cannot remove every network or software bottleneck.

## Assignment and assessment
Submit a one-page analysis and diagram. Mark observations and assumptions, inputs, processing, outputs, storage and at least two failure conditions. Learners should explain concepts in their own words and trace a realistic flow.

## Summary and references
Computing studies computational systems; computers execute instructions to process data; hardware provides physical capability and software supplies instructions. Next: [Session 01B — Software and Programming](session-01b-software-and-programming.md).

Further learning: [ACM Curricula](https://www.acm.org/education/curricula-recommendations), [GCFGlobal Computer Basics](https://edu.gcfglobal.org/en/computerbasics/), [Britannica — Computer](https://www.britannica.com/technology/computer).

## Deeper concepts: bits, bytes and data representation
A **bit** is the smallest basic unit of digital information and has a value of 0 or 1. A **byte** is commonly eight bits. Computers represent numbers, text, images, sound and video as encoded bit patterns. An encoding or file format defines how those patterns should be interpreted. The same pattern can mean different things under different formats, so context and agreed encoding rules matter. A file extension is a clue about a file's format, not proof that its contents are valid or safe.

## CPU and memory hierarchy
A simplified explanation of CPU work is the **fetch–decode–execute cycle**: the processor fetches an instruction, decodes the operation and executes it. Modern processors use pipelines, caches, multiple cores and other optimizations, so this is an introductory model rather than a complete account of modern processor design.

The CPU has very fast small storage locations called **registers**. **Cache** keeps copies of frequently needed data close to the processor. **RAM** holds active instructions and data. **Persistent storage** retains files and applications when power is removed. This is a memory hierarchy: capacity, cost and speed differ at each level. Virtual memory can use storage to extend the address space available to programs, but it is not equivalent in speed to physical RAM.

## Operating system, drivers and applications
An **operating system (OS)** manages resources such as processor time, memory, files, devices and network access. It provides services that applications can request through system interfaces and libraries. A **device driver** helps the OS communicate with a hardware device. Applications normally do not need to control every hardware detail themselves. Exact designs vary between operating systems and device types.

## Example: a networked student portal
When a learner opens a portal, a browser may resolve a domain name, establish a network connection, send an HTTP request and receive a response. The browser renders the returned content. The wider service may involve a network interface, routers, servers, application code, identity services and databases. A network outage can stop the portal loading even if the learner's laptop is functioning normally. The visible interface does not reveal every internal component; mark internal explanations as hypotheses unless independently verified.

## Guided practical procedure
1. Identify the device and its input/output methods.
2. Inspect the operating system's system-information screen; record general device capabilities without exposing serial numbers or personal identifiers.
3. Open a familiar application and list visible inputs and outputs.
4. Save a harmless test file and locate it using the file manager.
5. If safe, compare an offline feature with an online feature; reconnect afterward.
6. Record what you observed, what you inferred and what evidence would verify each inference.

## Additional questions
- Why does a bit pattern need an encoding or context?
- Why is RAM not a substitute for persistent storage?
- What services does the operating system provide to applications?
- Why might an online portal fail while an offline calculator continues to work?
- Which parts of your system diagram are observations and which are assumptions?
