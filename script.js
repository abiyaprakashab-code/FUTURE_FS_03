
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("open");
  menuToggle.textContent = nav.classList.contains("open") ? "×" : "☰";
});

nav.querySelectorAll("a").forEach(link =>
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.textContent = "☰";
  })
);

document.getElementById("year").textContent =
  new Date().getFullYear();

// Contact form
document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();

  const name = document.getElementById("visitorName").value.trim();
  const email = document.getElementById("visitorEmail").value.trim();
  const message = document.getElementById("visitorMessage").value.trim();

  if (!name || !email || !message) {
    document.getElementById("formMessage").textContent =
      "Please fill in all fields.";
    return;
  }

  document.getElementById("formMessage").textContent =
    "Thank you, " + name +
    "! Your enquiry has been prepared successfully. This is a demo confirmation.";

  document.getElementById("contactForm").reset();
});
