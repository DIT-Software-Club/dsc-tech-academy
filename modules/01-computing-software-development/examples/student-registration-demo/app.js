"use strict";

const STORAGE_KEY = "dsc-module-01-student-demo";
const form = document.querySelector("#registration-form");
const message = document.querySelector("#form-message");
const recordsBody = document.querySelector("#records-body");
const recordCount = document.querySelector("#record-count");
const clearButton = document.querySelector("#clear-records");

function loadRecords() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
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
    student.registrationNumber.toLowerCase() === registrationNumber.toLowerCase()
  );
  if (duplicate) {
    showMessage("That registration number already exists in this browser.", "error");
    return;
  }

  const student = { fullName, registrationNumber, programme };
  students.push(student);

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  } catch {
    students.pop();
    showMessage("The browser could not save this record. Check storage settings.", "error");
    return;
  }

  renderRecords();
  form.reset();
  showMessage("Registered " + fullName + " successfully.", "success");
});

clearButton.addEventListener("click", () => {
  students = [];
  localStorage.removeItem(STORAGE_KEY);
  renderRecords();
  showMessage("Saved demonstration records cleared from this browser.", "success");
});

renderRecords();
