/*
 * PART 1: IDENTIFIED ERRORS IN GIVEN CODE
 * Error 1 (grade.html, Line 9): onsubmit="checkMark()" was missing "return" ("return checkMark()"), causing the form to submit/reload and erase the result.
 * Error 2 (grade.html, Line 17): onclick="showtable()" had wrong lowercase capitalization; function is named showTable().
 * Error 3 (grade.html, Line 19): <script src="grades.js"></script> pointed to wrong filename; file is named grade.js.
 * Error 4 (grade.js, Line 2): Missing assignment operator "=" in let name = document.forms...
 * Error 5 (grade.js, Line 3): Missing assignment operator "=" and mismatched bracket ")" instead of "]" in ["mark"].
 * Error 6 (grade.js, Line 4): Used assignment "=" instead of comparison "===" in if (name === "").
 * Error 7 (grade.js, Line 8): Misspelled function isNan(mark) instead of isNaN(mark).
 * Error 8 (grade.js, Line 9 & 14): Validation alerts were swapped (non-numeric input showed out-of-range alert and vice versa).
 * Error 9 (grade.js, Line 13): Used logical AND "&&" instead of OR "||" in (mark < 0 || mark > 100) — a number cannot be both < 0 and > 100.
 * Error 10 (grade.js, Line 16): Missing assignment operator "=" in mark = parseInt(mark).
 * Error 11 (grade.js, Line 24): Grade "c" was lowercase instead of uppercase "C", and missing semicolon.
 * Error 12 (grade.js, Line 26): Missing assignment operator "=" in grade = "F".
 * Error 13 (grade.js, Line 28): Misspelled getElementByID instead of getElementById, and missing quotes around " got grade ".
 * Error 14 (grade.js, Line 30): British spelling style.colour instead of valid CSS DOM property style.color.
 * Error 15 (grade.js, Line 38 & 42): Loop started at i = 1 (skipping grade "A" at index 0), </table> was placed inside the loop, and innerHtml had wrong capitalization (should be innerHTML).
 */

// Part 1 & Part 2: Validate inputs, determine grade, set color, and display timestamp
function checkMark() {
    let name = document.forms["gradeForm"]["name"].value.trim();
    let markInput = document.forms["gradeForm"]["mark"].value.trim();

    // Check for empty name
    if (name === "") {
        alert("Name must be filled out.");
        return false;
    }

    // Part 2 Extension: Check for empty mark field
    if (markInput === "") {
        alert("Mark field cannot be empty.");
        return false;
    }

    // Check for non-numeric mark
    if (isNaN(markInput)) {
        alert("Please enter a valid numeric value.");
        return false;
    }

    let mark = parseInt(markInput);

    // Check for out-of-range mark (0-100)
    if (mark < 0 || mark > 100) {
        alert("Mark must be between 0 and 100.");
        return false;
    }

    // Determine grade and color based on mark
    let grade;
    let resultElement = document.getElementById("result");

    if (mark >= 80) {
        grade = "A";
        resultElement.style.color = "green";
    } else if (mark >= 65) {
        grade = "B";
        resultElement.style.color = "green";
    } else if (mark >= 50) {
        grade = "C";
        resultElement.style.color = "orange";
    } else {
        grade = "F";
        resultElement.style.color = "red";
    }

    // Display grade result and timestamp
    resultElement.innerHTML = name + " got grade " + grade;
    document.getElementById("checkedTime").innerHTML = "Checked on: " + new Date();

    // Return false so the form does not refresh the page
    return false;
}

// Part 2 Extension: Generate a random whole number from 0 to 100
function generateRandomMark() {
    let randomNum = Math.floor(Math.random() * 101);
    document.getElementById("mark").value = randomNum;
}

// Part 1 & Part 2: Build and display the complete grade reference table
function showTable() {
    let grades = ["A", "B", "C", "F"];
    let ranges = ["80-100", "65-79", "50-64", "0-49"];

    let tableHTML = "<table>";
    tableHTML += "<tr><th>Grade</th><th>Mark Range</th></tr>";

    for (let i = 0; i < grades.length; i++) {
        tableHTML += "<tr><td>" + grades[i] + "</td><td>" + ranges[i] + "</td></tr>";
    }

    tableHTML += "</table>";
    document.getElementById("tableContainer").innerHTML = tableHTML;
}