/*
    Student Name: Connor Bates
    File Name: script.js
    Date: December 13, 2026
*/

/* ==========================================
   Website Interactivity
   ========================================== */

// 1. Hamburger Menu Function
function hamburger() {
    var menu = document.getElementById("menu-links");
    var button = document.getElementById("menu-toggle");

    if (menu.classList.contains("menu-open")) {
        menu.classList.remove("menu-open");
        button.setAttribute("aria-expanded", "false");
    } else {
        menu.classList.add("menu-open");
        button.setAttribute("aria-expanded", "true");
    }
}

// 2. Function to Display Project Details
function projectDetails() {
    var details = document.getElementById("project-details");
    var button = document.getElementById("details-toggle");

    if (details.hidden) {
        details.hidden = false;
        button.textContent = "Hide Project Details";
        button.setAttribute("aria-expanded", "true");
    } else {
        details.hidden = true;
        button.textContent = "Show Project Details";
        button.setAttribute("aria-expanded", "false");
    }
}