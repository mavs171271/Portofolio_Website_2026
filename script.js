// Reveal animation on load
window.addEventListener("load", () => {
  document.querySelector(".animate").classList.add("show");
});

// Simple form submit animation
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const button = document.querySelector(".submit-btn");
  button.innerText = "Sending...";
  button.disabled = true;

  setTimeout(() => {
    button.innerText = "Sent ✔";
    button.style.background = "#d4f7dc";
    button.style.color = "#2e7d32";
  }, 1500);
});


const words = ["Developer", "Tester", "Analyst"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typeElement = document.getElementById("typewriter");

function typeEffect() {
  const currentWord = words[wordIndex];

  if (!isDeleting) {
    typeElement.textContent = currentWord.substring(0, charIndex + 1);
    charIndex++;

    if (charIndex === currentWord.length) {
      setTimeout(() => isDeleting = true, 1200);
    }
  } else {
    typeElement.textContent = currentWord.substring(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
    }
  }

  setTimeout(typeEffect, isDeleting ? 80 : 120);
}

typeEffect();



document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault(); // stop default form submit

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const message = document.getElementById("message").value;

  const subject = encodeURIComponent("New Message from Portfolio");
  const body = encodeURIComponent(
    `Name: ${name}\n` +
    `Email: ${email}\n` +
    `Phone: ${phone}\n\n` +
    `Message:\n${message}`
  );

  window.location.href =
    `mailto:judemaverickjm@gmail.com?subject=${subject}&body=${body}`;
});
