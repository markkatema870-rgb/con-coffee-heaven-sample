const button = document.getElementById("coffeeBtn");

button.addEventListener("click", () => {
  button.innerText = "Brewing... ☕";
  button.disabled = false;

  setTimeout(() => {
    button.innerText = "Enjoy Your Coffee ❤️";
    button.style.background = "#8b5a2b";
    button.style.color = "#fff";
  }, 2000);
});
// Button interaction

button.addEventListener("click", () => {
  button.innerText = "Brewing... ☕";
  button.disabled = true;

  setTimeout(() => {
    button.innerText = "Enjoy Your Coffee ❤️";
    button.style.background = "#8b5a2b";
    button.style.color = "#fff";
  }, 2000);
});

// Scroll reveal
const revealElements = document.querySelectorAll(".info");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "4";
        entry.target.style.transform = "translateY(0)";
      }
    });
  },
  { threshold: 0.2 }
);

revealElements.forEach(el => {
  el.style.opacity = "0";
  el.style.transform = "translateY(60px)";
  el.style.transition = "all 1s ease";
  observer.observe(el);
});
const video = document.querySelector(".bg-video");

button.addEventListener("click", () => {
  button.innerText = "Pouring... ☕";
  video.playbackRate = 0.6;

  setTimeout(() => {
    button.innerText = "Perfect Brew ❤️";
    video.playbackRate = 1;
  }, 2000);
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

hamburger.addEventListener("click", () => {
  
});