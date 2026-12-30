// 1. Menu mobile (bouton hamburger)
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
}

// 2. Filtre des références + compteur dynamique (page references.html)
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
const resultsCount = document.getElementById("results-count");

function updateCount(visible) {
  if (resultsCount) {
    resultsCount.textContent = `${visible} référence${visible > 1 ? "s" : ""} affichée${visible > 1 ? "s" : ""}`;
  }
}

if (filterButtons.length > 0 && projectCards.length > 0) {
  updateCount(projectCards.length);

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      const category = button.getAttribute("data-filter");
      let visible = 0;

      projectCards.forEach((card) => {
        const match = category === "all" || card.getAttribute("data-category") === category;
        card.style.display = match ? "flex" : "none";
        if (match) visible++;
      });

      updateCount(visible);
    });
  });
}

// 3. Confirmation du formulaire de contact (page contact.html)
const contactForm = document.getElementById("contact-form");
const feedback = document.getElementById("form-feedback");

if (contactForm && feedback) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const nom = document.getElementById("nom").value.trim();

    feedback.textContent = `Merci ${nom}. Votre message est prêt (mode démonstration). Pour un envoi direct, utilisez le bouton WhatsApp ou email ci-contre.`;
    feedback.classList.add("success");
    contactForm.reset();
  });
}