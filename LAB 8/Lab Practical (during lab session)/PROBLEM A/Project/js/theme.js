
// =====================================
// 1. FOOTER YEAR
// =====================================

document.getElementById("currentYear").textContent =
    new Date().getFullYear();


// =====================================
// 2. BOOKING FORM VALIDATION
// =====================================

const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (!bookingForm.checkValidity()) {

        event.stopPropagation();

        bookingForm.classList.add("was-validated");

    } else {

        // Show success message
        const successMessage =
            document.getElementById("successMessage");

        successMessage.classList.remove("d-none");

        // Show toast notification
        const toastElement =
            document.getElementById("bookingToast");

        const toast = new bootstrap.Toast(toastElement);

        toast.show();

        // Reset form
        bookingForm.reset();

        bookingForm.classList.remove("was-validated");
    }

});


// =====================================
// 3. SMOOTH SCROLLING
// =====================================

document.querySelectorAll('a[href^="#"]').forEach(function(link) {

    link.addEventListener("click", function(event) {

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


// =====================================
// 4. CLOSE MOBILE NAVBAR AFTER CLICK
// =====================================

const navLinks = document.querySelectorAll(
    ".navbar-nav .nav-link"
);

const navbarMenu = document.getElementById("navbarMenu");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        if (navbarMenu.classList.contains("show")) {

            const navbarCollapse =
                bootstrap.Collapse.getOrCreateInstance(navbarMenu);

            navbarCollapse.hide();

        }

    });

});


// =====================================
// 5. HIGHLIGHT ACTIVE NAVIGATION LINK
// =====================================

const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", function() {

    let currentSection = "";

    sections.forEach(function(section) {

        const sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop - 150) {

            currentSection = section.getAttribute("id");

        }

    });

    navLinks.forEach(function(link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {

            link.classList.add("active");

        }

    });

});
