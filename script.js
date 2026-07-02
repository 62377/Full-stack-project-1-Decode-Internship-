const scrollBtn = document.getElementById("scrollTopBtn");

console.log(scrollBtn);

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {
        scrollBtn.style.display = "block";
    } else {
        scrollBtn.style.display = "none";
    }

});

scrollBtn.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
// ==========================
// Animated Statistics Counter
// ==========================

const counters = document.querySelectorAll(".counter");

const startCounters = () => {
    counters.forEach(counter => {

        const target = +counter.getAttribute("data-target");
        let count = 0;

        const updateCounter = () => {

            const increment = Math.ceil(target / 100);

            if (count < target) {

                count += increment;

                if (count > target) {
                    count = target;
                }

                counter.innerText = count + "+";

                setTimeout(updateCounter, 20);

            } else {

                counter.innerText = target + "+";

            }

        };

        updateCounter();

    });
};

let counterStarted = false;

window.addEventListener("scroll", () => {

    const statsSection = document.querySelector(".stats");

    const sectionTop = statsSection.offsetTop - 400;

    if (!counterStarted && window.scrollY >= sectionTop) {

        startCounters();

        counterStarted = true;

    }

});
// ==========================
// Dark Mode Toggle
// ==========================

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){

        themeToggle.textContent = "☀️";

    }else{

        themeToggle.textContent = "🌙";

    }

});
// ==========================
// Mobile Menu
// ==========================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});