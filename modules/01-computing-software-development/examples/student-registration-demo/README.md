# Practical Example — Student Registration System

This guided example connects directly to Module 01 sessions 01A, 01B and 01C. It demonstrates how computing concepts become a small working software solution.

## Scenario
A department currently records student details on paper. Staff need a simple way to enter a student's name, registration number and programme, then view records entered in the current browser.

## Connection to Module 01
| Module concept | Where to observe it |
|---|---|
| Input | Registration form fields |
| Processing | JavaScript validation and record creation |
| Output | Confirmation message and records table |
| Storage | Browser local storage |
| Hardware and software | Browser, device, operating system and web application |
| Programming | Variables, functions, conditions, objects, arrays and events |
| Software engineering | Scenario, requirements, implementation, testing and limitations |

This is a **front-end learning demonstration**, not a production student information system. It has no server, authentication, shared database, access control or institutional integration. Records are stored only in the current browser on the current device. Use fictional data only.

## Requirements
- A modern web browser.
- A text editor.
- No installation, package manager, server or internet connection is required after the files are available.

## Run the example
1. Download or clone the learning repository.
2. Open this folder: **modules/01-computing-software-development/examples/student-registration-demo/**
3. Open **index.html** in a web browser.
4. Enter fictional details and select **Register student**.
5. Observe the confirmation message and table.
6. Refresh the page. Records remain in the same browser because this example uses local storage.
7. Select **Clear saved records** to remove the demonstration data from that browser.

## Verify the example

Use fictional details only. Check each behaviour and record what actually happens:

| Test | Action | Expected result |
|---|---|---|
| V-01 | Open the page with no saved records | The table shows the empty state and a count of zero. |
| V-02 | Register a new fictional student | One row appears and the count becomes one. |
| V-03 | Refresh the page | The saved demonstration record remains in the same browser. |
| V-04 | Submit the same registration number with different letter casing | The duplicate is rejected and no second row is added. |
| V-05 | Leave a required field empty | The browser prevents normal submission; the application also checks values. |
| V-06 | Enter text that resembles HTML, such as `<b>Test</b>`, as a name | It is displayed as text, not interpreted as page markup. |
| V-07 | Select **Clear saved records** and refresh | The table returns to the empty state and remains empty. |

If a result differs, record the browser, steps and observed message. Do not mark a test as passed without performing it. Browser storage restrictions or private-browsing settings may affect persistence.

## Understand the files
- **index.html** defines the page structure and form.
- **styles.css** controls presentation.
- **app.js** validates input, creates records, updates the page and uses local storage.

Read the HTML first, then follow the form submission event into the JavaScript. Identify where input is read, where processing happens and where output is rendered.

## Requirements exercise (Session 01C)

### Functional requirements
1. A user can enter a student's full name, registration number and programme.
2. The application rejects empty fields.
3. The application rejects a registration number already present in saved records.
4. A valid record appears in the records table.
5. A user can clear the locally saved demonstration records.

### Non-functional requirements and limitations
- The page should be understandable and usable on a small screen.
- Validation should provide a clear message.
- Data must not be treated as secure or shared institutional data.
- This demo does not provide multi-user access, server-side validation, backups or audit history.

## Experiment
1. Change the page heading and observe the effect of editing HTML.
2. Add a field such as study year. Decide what validation it needs.
3. Change the success message in JavaScript.
4. Change the table headings and update JavaScript rendering to match.
5. Inspect the browser developer tools and observe any errors.

For each change, explain whether you edited structure, presentation or behaviour.

## Check your understanding
- Identify the input, processing, output and storage in this application.
- Which parts are HTML, CSS and JavaScript responsible for?
- Why does refreshing the page not remove the records?
- Why are the records not available on another device?
- What additional components would be required for a real multi-user registration system?
- Which tests would you perform before releasing a system used by a university?

## Expected result
A simple registration page that accepts valid sample details, displays each record in a table and retains demonstration records in the same browser using local storage.

## Important
The example is a learning aid, not an assignment solution. Complete the module's practical lab and assignment independently, using the concepts rather than copying this example as your submission.
