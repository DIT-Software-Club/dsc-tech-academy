# Content Publication Standards — Maintainer Reference

This is an internal reference for people who prepare, review or maintain DSC Tech Academy learning materials. It is not a learner lesson and is not part of the learner study sequence. Published lessons must remain written directly to the learner.

## 1. Write directly to the learner
The main repository is for learners. Write lesson explanations, instructions, practical activities and self-assessments in a clear learner-facing voice. Use direct wording such as “you will learn”, “follow these steps”, “try this exercise” and “check your understanding”.

Do not address learners as if a teacher is speaking about them. Avoid phrases such as “the instructor should explain”, “ask learners to identify” or “the facilitator must demonstrate” in published lesson content. Teaching procedures belong in a separate facilitator-only guide.

## 2. Start from the learner's actual prerequisites
Do not assume prior knowledge of specialist vocabulary, tools or workflows. Introduce a term before relying on it. Expand abbreviations on first use. Explain prerequisites and provide a short recap or reference when a prerequisite may be unfamiliar.

## 3. Explain concepts completely within the stated scope
For every important concept, explain:
- **Meaning:** what it is, using accurate and accessible language.
- **Purpose:** why it exists and which problem it addresses.
- **Mechanism:** how it works, including relevant components or steps.
- **Context:** where and when it is used, with realistic examples.
- **Boundaries:** limitations, assumptions, alternatives and common misconceptions.
- **Verification:** how you can check whether you understood or implemented it correctly.

Do not mention a technical term and move on without explaining it. Use diagrams, analogies and examples where they improve understanding, but state where an analogy is limited.

## 4. Teach in a progressive sequence
Move from familiar examples to formal concepts, then demonstrations and independent application. Explain the simplest useful model first, then identify what it leaves out. Do not introduce advanced tools before explaining the problem those tools solve.

## 5. Code and command examples
Every code example should state its language, purpose, prerequisites, how to run it, expected output and important limitations. Explain unfamiliar syntax. Include at least one normal case and relevant edge or failure cases. Never include real credentials, private keys or personal data. Commands that modify or delete data must be clearly identified and explained before use.

## 5.1 Guided practical examples and demonstrations

Every module should include at least one guided example that directly demonstrates its learning outcomes and helps learners understand the expected quality and approach before attempting an independent lab or assignment. Examples must be part of the learner-facing module path, not restricted to facilitator-only materials.

Each example should:
- identify the module and the specific sessions or learning outcomes it demonstrates;
- introduce a realistic scenario, objective and scope;
- explain required tools, prerequisites and how to run or inspect the example;
- provide complete source files or reproducible steps where appropriate;
- explain important implementation decisions and connect them to concepts taught in the module;
- describe expected results and include verification or testing steps;
- include guided experiments, reflection questions and common troubleshooting;
- state limitations, assumptions, security implications and whether the implementation is a prototype, simulation or production-ready system;
- help learners understand the approach without giving them a ready-made answer to copy for an assignment.

Choose technologies according to the module's subject and learner prerequisites. Examples may be runnable applications, command-line workflows, configuration exercises, SQL scripts, diagrams or other reproducible demonstrations. Do not force a programming-language project into a module where it does not improve learning. Test code and instructions before publication, and never claim that an example works unless it has been verified.

## 6. Practical labs
Each lab must contain:
1. Objective and expected learning outcome.
2. Prerequisites and environment.
3. Required files, tools or sample data.
4. Ordered instructions.
5. Expected result or screenshot/output description.
6. Verification steps and common troubleshooting.
7. Cleanup and safety notes.
8. Optional extension challenge.

Use legal, authorized environments. Security labs must never direct learners to test third-party systems without explicit permission.

## 7. Exercises for mixed experience
Where appropriate, provide three levels:
- **Foundation:** identify, define, explain or follow a guided example.
- **Intermediate:** solve a related task independently and test it.
- **Advanced:** evaluate trade-offs, investigate internals or solve a less-defined problem.

These are challenge levels, not labels for people. Learners may choose different levels for different subjects.

## 8. Assessment and evidence
Assess observable outcomes rather than attendance or memorization alone. Rubrics should explain what acceptable work looks like. Evidence may include explanations, diagrams, code, test results, demonstrations, reports and peer review. Never invent marks, test results or completion status.

## 9. References and accuracy
Prefer official documentation, recognized standards, reputable textbooks and trusted educational institutions. Check that links work and match the subject. State the version or date when instructions are version-sensitive. Distinguish facts from assumptions and opinions. Do not fabricate references.

## 10. Separate learner resources from facilitator resources
Learner notes, labs, assignments and self-assessments must be understandable without access to a facilitator. Facilitator guides may contain teaching sequences, discussion prompts, misconception handling and delivery notes, but must be clearly labelled and kept separate from the learner's main study path.

## 11. Completion checklist for content maintainers
Before publishing a learning artifact, confirm:
- The intended learner and prerequisites are clear.
- Objectives are observable and match the content.
- The writing addresses the learner directly.
- Terms are defined and explanations are logically ordered.
- Examples are accurate and reproducible.
- Practical tasks include expected results and verification.
- Exercises offer an appropriate level of challenge.
- Common mistakes and safety/security concerns are covered.
- Assessment criteria are clear and learner-readable.
- Relative links and external references are checked.
- The content distinguishes what is taught now from future topics.
