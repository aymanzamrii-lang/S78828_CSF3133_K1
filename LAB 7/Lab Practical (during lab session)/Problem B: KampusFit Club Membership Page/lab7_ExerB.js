
// Get form elements
const form = document.getElementById("membershipForm");

const fields = [
    document.getElementById("name"),
    document.getElementById("email"),
    document.getElementById("phone"),
    document.getElementById("activity")
];

// Get progress bar elements
const progress = document.getElementById("progress");
const percentage = document.getElementById("percentage");
const message = document.getElementById("message");

// Update progress bar
function updateProgress() {

    let completed = 0;

    // Check how many fields are filled
    fields.forEach(function(field) {
        if (field.value.trim() !== "") {
            completed++;
        }
    });

    // Calculate percentage
    let percent = completed * 25;

    // Update progress bar width
    progress.style.width = percent + "%";

    // Display percentage
    percentage.textContent = percent + "%";

    // Display completion message
    if (percent === 100) {
        message.textContent = "Ready to submit!";
    } else {
        message.textContent = "";
    }
}

// Listen for changes in every field
fields.forEach(function(field) {
    field.addEventListener("input", updateProgress);
    field.addEventListener("change", updateProgress);
});

// Form submission
form.addEventListener("submit", function(event) {

    event.preventDefault();

    if (form.checkValidity()) {
        alert("Thank you for joining KampusFit Club!");
        form.reset();
        updateProgress();
    }
});
