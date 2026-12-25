const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const nom = document.getElementById("nom").value.trim();
        const message = document.getElementById("formMessage");

        message.className = "alert alert-success mt-3";
        message.textContent = `Merci ${nom} ! Votre formulaire a été validé.`;

        contactForm.reset();
    });
}


// Mode sombre : le choix est conservé entre les pages et les visites.
const themeButtons = document.querySelectorAll(".theme-toggle");
const savedTheme = localStorage.getItem("klere-theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
}

function updateThemeButtons() {
    const darkModeEnabled = document.body.classList.contains("dark-mode");

    themeButtons.forEach(function (button) {
        button.setAttribute("aria-pressed", String(darkModeEnabled));
        button.innerHTML = darkModeEnabled
            ? '<i class="bi bi-sun-fill" aria-hidden="true"></i> Mode clair'
            : '<i class="bi bi-moon-stars-fill" aria-hidden="true"></i> Mode sombre';
    });
}

updateThemeButtons();

themeButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");
        localStorage.setItem(
            "klere-theme",
            document.body.classList.contains("dark-mode") ? "dark" : "light"
        );
        updateThemeButtons();
    });
});
