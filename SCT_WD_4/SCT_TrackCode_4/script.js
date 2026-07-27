// Smooth welcome message
window.onload = function () {
    console.log("Welcome to My Portfolio!");
};

// Highlight active navigation link
const navLinks = document.querySelectorAll("nav ul li a");

navLinks.forEach(link => {
    link.addEventListener("click", function () {
        navLinks.forEach(item => item.classList.remove("active"));
        this.classList.add("active");
    });
});

// Contact button click
const contactBtn = document.querySelector(".btn");

contactBtn.addEventListener("click", function () {
    alert("Thank you for visiting my portfolio!");
});