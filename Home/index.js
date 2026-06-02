const hamburgerIcon = document.getElementById("hamburgerIcon");
const closeIcon = document.getElementById("closeIcon");
const navLinks = document.getElementById("links");

function toggleMenu() {
  const isOpen = navLinks.style.display === "flex";

  if (isOpen) {
    navLinks.style.display = "none";
    hamburgerIcon.style.display = "inline";
    closeIcon.style.display = "none";
  } else {
    navLinks.style.display = "flex";
    hamburgerIcon.style.display = "none";
    closeIcon.style.display = "inline";
  }
}

hamburgerIcon.addEventListener("click", toggleMenu);
closeIcon.addEventListener("click", toggleMenu);