// IMPORTANT: Replace this with the email address where Arch City Heroes STL
// wants to receive inquiries before publishing the site.
const CONTACT_EMAIL = "archcityheroes@gmail.com";

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".site-nav");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("contact-form").addEventListener("submit", event => {
  event.preventDefault();
  if (CONTACT_EMAIL === "archcityheroes@gmail.com") {
    alert("Before this form can prepare an email, add your group's contact email in script.js (CONTACT_EMAIL).");
    return;
  }
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent(`Arch City Heroes STL — ${data.get("reason")}`);
  const body = encodeURIComponent(
    `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nInterest: ${data.get("reason")}\n\n${data.get("message")}`
  );
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
});
