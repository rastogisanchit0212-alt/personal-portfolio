
// 1. WELCOME MESSAGE
window.addEventListener("load", function () {
    console.log("Welcome to Sanchit's Portfolio!");
});


// 2. EXPLORE BUTTON
function showMessage() {
    alert("Welcome to Sanchit's Portfolio! Thanks for visiting.");
}


// 3. NAVIGATION INTERACTION
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        console.log("You opened: " + link.textContent);
    });
});


// 4. PROJECT CARD INTERACTION
const projectCards = document.querySelectorAll(".project-card");

projectCards.forEach(function (card) {
    card.addEventListener("click", function () {
        const projectName = card.querySelector("h3").textContent;
        alert("Project selected: " + projectName);
    });
});


// 5. AUTOMATIC FOOTER YEAR
const footerText = document.querySelector("footer p");

if (footerText) {
    footerText.textContent =
        "© " + new Date().getFullYear() +
        " Sanchit. All Rights Reserved.";
}
