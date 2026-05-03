const menuToggle = document.getElementById("menuToggle");
const navItems = document.querySelector(".nav-items");

menuToggle.addEventListener("click", () => {
    navItems.classList.toggle("active");
});