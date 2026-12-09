
const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {
    navigation.classList.toggle("show");
});

document.querySelectorAll("nav a").forEach((link) => {
    link.addEventListener("click", () => {
        navigation.classList.remove("show");
    });
});

// Progress Bar Animation

const progressSection = document.querySelector(".progress-section");

if (progressSection) {
    const progressObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    document.querySelectorAll(".progress-fill").forEach((bar) => {
                        bar.style.width = bar.dataset.progress + "%";
                    });

                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.25 }
    );

    progressObserver.observe(progressSection);
}

// Contact Form

document.getElementById("contactForm").addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("visitorName").value.trim();

    document.getElementById("formResponse").textContent =
        `Thank you, ${name}. Your message has been received in this demo.`;

    event.target.reset();
});
