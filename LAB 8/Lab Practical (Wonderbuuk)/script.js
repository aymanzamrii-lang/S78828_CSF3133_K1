
document.addEventListener('DOMContentLoaded', function () {

    // Display current year
    document.querySelectorAll('.current-year').forEach(function (element) {
        element.textContent = new Date().getFullYear();
    });

    // Contact Form
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {

        contactForm.addEventListener('submit', function (event) {

            event.preventDefault();

            if (!contactForm.checkValidity()) {
                event.stopPropagation();
                contactForm.classList.add('was-validated');
                return;
            }

            document.getElementById('formAlert').classList.remove('d-none');

            contactForm.reset();
            contactForm.classList.remove('was-validated');

        });
    }

});
