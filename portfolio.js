// Mobile menu
const menuBtn = document.getElementById("menu-btn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

// Typing effect
const words = ["Graphic Designer", "Video Editor", "Content Creator"];
const typing = document.getElementById("typing");
let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function type() {
  const word = words[wordIndex];
  charIndex += deleting ? -1 : 1;
  typing.textContent = word.slice(0, charIndex);

  let delay = deleting ? 60 : 120;

  if (!deleting && charIndex === word.length) {
    deleting = true;
    delay = 1200;
  } else if (deleting && charIndex === 0) {
    deleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    delay = 300;
  }
  setTimeout(type, delay);
}
type();

// Show sections while scrolling
document.documentElement.classList.add("js");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("show");
  });
}, { threshold: 0.1 });

document.querySelectorAll(".reveal").forEach(section => observer.observe(section));

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Color themes
const themeButtons = document.querySelectorAll(".themes button");

function setTheme(name) {
  document.documentElement.dataset.theme = name;
  themeButtons.forEach(btn => btn.classList.toggle("active", btn.dataset.theme === name));
  try { localStorage.setItem("theme", name); } catch (e) {}
}

themeButtons.forEach(btn => btn.addEventListener("click", () => setTheme(btn.dataset.theme)));

let saved = "blue";
try { saved = localStorage.getItem("theme") || "blue"; } catch (e) {}
setTheme(saved);

// Click a design to view it full size
const lightbox = document.getElementById("lightbox");
const bigImage = lightbox.querySelector("img");

document.querySelectorAll(".zoom").forEach(button => {
  button.addEventListener("click", () => {
    const img = button.querySelector("img");
    bigImage.src = img.src;
    bigImage.alt = img.alt;
    lightbox.showModal();
  });
});

document.getElementById("close-box").addEventListener("click", () => lightbox.close());
lightbox.addEventListener("click", e => { if (e.target === lightbox) lightbox.close(); });