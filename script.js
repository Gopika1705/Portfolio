// ===============================
// Typing Animation
// ===============================

const text ='Aspiring Software Developer with interests in Full Stack Development, Data Structures & Algorithms, Cloud Computing, and modern web technologies.';
let i = 0;

function typeWriter() {
  if (i < text.length) {
    document.getElementById("typing").textContent += text.charAt(i);
    i++;
    setTimeout(typeWriter, 35);
  }
}

window.onload = () => {
  typeWriter();
};

// ===============================
// Smooth Scroll Effect
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const target = document.querySelector(this.getAttribute("href"));

    if (target) {
      target.scrollIntoView({
        behavior: "smooth"
      });
    }
  });
});

// ===============================
// Fade-in Animation on Scroll
// ===============================

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  {
    threshold: 0.15
  }
);

sections.forEach(section => {
  section.classList.add("hidden");
  observer.observe(section);
});