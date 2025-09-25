// Smooth scroll
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

const text = "Lidoz";
let index = 0;
function typeEffect() {
  const typingElement = document.getElementById("typing-text");
  if (index < text.length) {
    typingElement.innerHTML = text.substring(0, index + 1).replace("\n", "<br>");
    index++;
    setTimeout(typeEffect, 150);
  }
}
window.onload = typeEffect;

function revealOnScroll() {
  const reveals = document.querySelectorAll(".reveal");
  for (let i = 0; i < reveals.length; i++) {
    let windowHeight = window.innerHeight;
    let elementTop = reveals[i].getBoundingClientRect().top;
    let elementVisible = 150;

    if (elementTop < windowHeight - elementVisible) {
      reveals[i].classList.add("active");
    }
  }
}
window.addEventListener("scroll", revealOnScroll);

window.addEventListener("scroll", function () {
  const scrolled = window.pageYOffset;
  document.querySelectorAll(".parallax").forEach((el, i) => {
    let speed = 0.4 + i * 0.1;
    el.style.backgroundPositionY = -(scrolled * speed) + "px";
  });
});
