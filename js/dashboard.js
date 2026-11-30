/* jshint esversion: 6 */
// MyRecovery Dashboard - Version 1.0

function initialiseDashboard() {
    "use strict";

    const buttons = document.querySelectorAll(".task-toggle");

    buttons.forEach(function(button) {
        button.addEventListener("click", toggleTask);
    });
}

function toggleTask(event) {
    "use strict";

    const button = event.currentTarget;
    const completed = button.getAttribute("aria-pressed") === "true";

    if (completed) {
        button.setAttribute("aria-pressed", "false");
        button.textContent = "Mark Complete";
    } else {
        button.setAttribute("aria-pressed", "true");
        button.textContent = "Completed";
    }

    updateTaskSummary();
}

function updateTaskSummary() {
    "use strict";

    const total = document.querySelectorAll(".task-toggle").length;
    const completed = document.querySelectorAll(
        '.task-toggle[aria-pressed="true"]'
    ).length;

    document.getElementById("taskSummary").textContent =
        completed + " of " + total + " tasks completed";
}

window.onload = initialiseDashboard;