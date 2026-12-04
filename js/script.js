/* ==========================================================
   ÉLÉGANCE BEAUTY STUDIO — paramètres faciles à personnaliser
   Modifiez le numéro ci-dessous au format international sans +.
   Exemple Sénégal : 221771234567
   ========================================================== */
const WHATSAPP_NUMBER = "221777777777";
const BUSINESS_NAME = "ÉLÉGANCE BEAUTY STUDIO";

const whatsappUrl = (message) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

// Menu mobile : ouverture, fermeture et fermeture après sélection d'un lien.
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

function closeMenu() {
  if (!menuToggle || !mainNav) return;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Ouvrir le menu");
  mainNav.classList.remove("open");
}

menuToggle?.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Ouvrir le menu" : "Fermer le menu");
  mainNav.classList.toggle("open", !isOpen);
});

mainNav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

// Effet discret sur le header au défilement.
const header = document.querySelector(".site-header");
const updateHeader = () => header?.classList.toggle("scrolled", window.scrollY > 20);
window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

// Liens WhatsApp : bouton de contact, bouton flottant et boutons de prestations.
const defaultMessage = `Bonjour ${BUSINESS_NAME}, je souhaite obtenir des renseignements et prendre rendez-vous.`;
["contact-whatsapp", "floating-whatsapp"].forEach((id) => {
  const link = document.getElementById(id);
  if (link) link.href = whatsappUrl(defaultMessage);
});

document.querySelectorAll(".reserve-link").forEach((button) => {
  button.addEventListener("click", () => {
    const service = button.dataset.service || "un soin";
    const message = `Bonjour ${BUSINESS_NAME}, je souhaite réserver : ${service}. Pouvez-vous m'indiquer vos disponibilités ?`;
    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
  });
});

// Apparition douce des éléments lors du défilement.
const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("visible"));
}

// Galerie : visionneuse avec fermeture par bouton, clic extérieur ou touche Échap.
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxClose = document.querySelector(".lightbox-close");

function closeLightbox() {
  lightbox?.classList.remove("open");
  lightbox?.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
  if (lightboxImage) lightboxImage.src = "";
}

document.querySelectorAll(".gallery-item").forEach((item) => {
  item.addEventListener("click", () => {
    const imagePath = item.dataset.full;
    if (!imagePath || !lightbox || !lightboxImage) return;
    lightboxImage.src = imagePath;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
    lightboxClose?.focus();
  });
});
lightboxClose?.addEventListener("click", closeLightbox);
lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeLightbox();
});

// Formulaire : validation côté navigateur puis préparation du message WhatsApp.
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

function showFieldError(field, message) {
  const errorElement = field.parentElement.querySelector(".field-error");
  if (errorElement) errorElement.textContent = message;
  field.setAttribute("aria-invalid", message ? "true" : "false");
}

contactForm?.querySelectorAll("input, select, textarea").forEach((field) => {
  field.addEventListener("input", () => showFieldError(field, ""));
  field.addEventListener("change", () => showFieldError(field, ""));
});

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = contactForm.elements.name;
  const phone = contactForm.elements.phone;
  const subject = contactForm.elements.subject;
  const message = contactForm.elements.message;
  let isValid = true;

  const checks = [
    [name, name.value.trim().length >= 2, "Veuillez saisir votre nom (2 caractères minimum)."],
    [phone, /^[+\d\s().-]{8,}$/.test(phone.value.trim()), "Veuillez saisir un numéro de téléphone valide."],
    [subject, subject.value.trim() !== "", "Veuillez choisir le sujet de votre demande."],
    [message, message.value.trim().length >= 10, "Votre message doit contenir au moins 10 caractères."]
  ];

  checks.forEach(([field, valid, errorMessage]) => {
    showFieldError(field, valid ? "" : errorMessage);
    if (!valid) isValid = false;
  });

  if (!isValid) {
    formStatus.textContent = "Vérifiez les champs indiqués avant de continuer.";
    formStatus.style.color = "#a34e43";
    contactForm.querySelector('[aria-invalid="true"]')?.focus();
    return;
  }

  const text = `Bonjour ${BUSINESS_NAME},\n\nNom : ${name.value.trim()}\nTéléphone : ${phone.value.trim()}\nObjet : ${subject.value}\nMessage : ${message.value.trim()}`;
  formStatus.textContent = "Votre message est prêt. WhatsApp va s'ouvrir dans un nouvel onglet.";
  formStatus.style.color = "#55745a";
  window.open(whatsappUrl(text), "_blank", "noopener,noreferrer");
  contactForm.reset();
});

// Année automatique dans le pied de page.
const yearElement = document.getElementById("current-year");
if (yearElement) yearElement.textContent = new Date().getFullYear();
