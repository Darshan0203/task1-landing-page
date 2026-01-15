const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const dropdown = document.querySelector(".dropdown");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

// Mobile dropdown open/close
dropdown.addEventListener("click", (e) => {
  if (window.innerWidth <= 600) {
    e.preventDefault();
    dropdown.classList.toggle("active");
  }
});
