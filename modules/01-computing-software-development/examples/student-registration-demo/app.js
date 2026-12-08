"use strict";

const STORAGE_KEY = "dsc-module-01-student-demo";
const form = document.querySelector("#registration-form");
const message = document.querySelector("#form-message");
const recordsBody = document.querySelector("#records-body");
const recordCount = document.querySelector("#record-count");
const clearButton = document.querySelector("#clear-records");

function isValidStudentRecord(value) {
  return value !== null
    && typeof value === "object"
    && !Array.isArray(value)
    && typeof value.fullName === "string"
    && typeof value.registrationNumber === "string"
    && typeof value.programme === "string";
}

function loadRecords() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved.filter(isValidStudentRecord) : [];
  } catch {
    // Malformed or unavailable browser storage must not prevent the page loading.
    return [];
  }
}

let students = loadRecords();

function showMessage(text, type) {
  message.textContent = text;
  message.className = "message " + type;
}

function renderRecords() {
  recordsBody.replaceChildren();
  recordCount.textContent = students.length + (students.length === 1 ? " record" : " records");

  if (students.length === 0) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");
    cell.colSpan = 4;
    cell.className = "empty-state";
    cell.textContent = "No records yet. Add a fictional student above.";
    row.append(cell);
    recordsBody.append(row);
    return;
  }

  students.forEach((student, index) => {
    const row = document.createElement("tr");
    [String(index + 1), student.fullName, student.registrationNumber, student.programme]
      .forEach((value) => {
        const cell = document.createElement("td");
        // textContent treats user input as text rather than executable HTML.
        cell.textContent = value;
        row.append(cell);
      });
    recordsBody.append(row);
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(form);
  const fullName = String(formData.get("fullName") || "").trim();
  const registrationNumber = String(formData.get("registrationNumber") || "").trim();
  const programme = String(formData.get("programme") || "").trim();

  if (!fullName || !registrationNumber || !programme) {
    showMessage("Complete all fields before registering.", "error");
    return;
  }

  const duplicate = students.some((student) =>
    student.registrationNumber.trim().toLowerCase() === registrationNumber.toLowerCase()
  );
  if (duplicate) {
    showMessage("That registration number already exists in this browser.", "error");
    return;
  }

  const student = { fullName, registrationNumber, programme };
  const updatedStudents = [...students, student];

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedStudents));
  } catch {
    showMessage("The browser could not save this record. Check storage settings.", "error");
    return;
  }

  students = updatedStudents;
  renderRecords();
  form.reset();
  showMessage("Registered " + fullName + " successfully.", "success");
});

clearButton.addEventListener("click", () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    showMessage("The browser could not clear saved records. Check storage settings.", "error");
    return;
  }

  students = [];
  renderRecords();
  showMessage("Saved demonstration records cleared from this browser.", "success");
});

renderRecords();
