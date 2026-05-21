let currentSlide = 0;

function setTheme(theme) {
  const nextTheme = theme === "dark" ? "theme-dark" : "theme-light";
  document.documentElement.classList.remove("theme-light", "theme-dark");
  document.documentElement.classList.add(nextTheme);
  localStorage.setItem("personalPageTheme", theme === "dark" ? "dark" : "light");

  document.querySelectorAll(".theme-button").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.theme === theme));
  });
}

function showSlide(index) {
  const slides = document.querySelectorAll(".slide");

  if (!slides.length) {
    return;
  }

  currentSlide = (index + slides.length) % slides.length;

  slides.forEach((slide, slideIndex) => {
    slide.classList.toggle("active", slideIndex === currentSlide);
  });
}

function nextSlide() {
  showSlide(currentSlide + 1);
}

function prevSlide() {
  showSlide(currentSlide - 1);
}

document.addEventListener("DOMContentLoaded", () => {
  const savedTheme = localStorage.getItem("personalPageTheme");
  setTheme(savedTheme === "dark" ? "dark" : "light");
  showSlide(0);
});
