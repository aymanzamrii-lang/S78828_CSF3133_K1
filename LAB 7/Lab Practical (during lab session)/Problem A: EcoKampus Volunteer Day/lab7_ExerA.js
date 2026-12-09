
// Part 1: Slideshow function
let slideIndex = 0;

function showSlides() {
    let slides = document.getElementsByClassName("slide");

    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    slideIndex++;

    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    slides[slideIndex - 1].style.display = "block";

    setTimeout(showSlides, 3000);
}

showSlides();


// Part 2: Registration Progress Bar
let progress = 0;

const joinButton = document.getElementById("join");
const resetButton = document.getElementById("reset");
const bar = document.getElementById("bar");
const percentage = document.getElementById("percentage");
const message = document.getElementById("message");

// Update the progress bar and percentage
function updateProgress() {
    bar.style.width = progress + "%";
    percentage.textContent = progress + "%";
}

// Increase progress when Join button is clicked
joinButton.addEventListener("click", function() {

    if (progress < 100) {
        progress += 10;

        if (progress >= 100) {
            progress = 100;
            message.textContent = "Registration full!";
            joinButton.disabled = true;
        }

        updateProgress();
    }

});


// Reset progress bar
resetButton.addEventListener("click", function() {

    progress = 0;

    updateProgress();

    message.textContent = "";
    joinButton.disabled = false;

});


// Part 3: FAQ Collapsible
const questions = document.querySelectorAll(".collapsible");

// Each FAQ question opens and closes independently
questions.forEach(function(button) {

    button.addEventListener("click", function() {

        const panel = this.nextElementSibling;

        if (panel.style.display === "block") {
            panel.style.display = "none";
        } else {
            panel.style.display = "block";
        }

    });

});
