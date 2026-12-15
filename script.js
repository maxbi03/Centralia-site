// Menu mobile + pré-remplissage et envoi du formulaire de contact
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.querySelector(".menu-btn");
  const nav = document.getElementById("nav");
  if (btn && nav) {
    btn.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open);
    });
  }

  const form = document.getElementById("contact-form");
  if (!form) return;

  // contact.html?sujet=commune présélectionne le sujet
  const sujet = new URLSearchParams(location.search).get("sujet");
  if (sujet && form.sujet.querySelector(`option[value="${sujet}"]`)) form.sujet.value = sujet;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const label = form.sujet.options[form.sujet.selectedIndex].text;
    const subject = `[Site] ${label}${form.lieu.value ? " – " + form.lieu.value : ""}`;
    const body = `${form.message.value}\n\n—\n${form.nom.value}\n${form.email.value}`;
    location.href = `mailto:contact@centralia.ch?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
});
