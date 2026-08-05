// ==============================
// Smooth Scrolling
// ==============================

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

// ==============================
// Sticky Navbar
// ==============================

window.addEventListener("scroll", function () {

    const header = document.querySelector("header");

    if (window.scrollY > 50) {

        header.style.background = "#0F172A";
        header.style.boxShadow = "0 5px 15px rgba(0,0,0,0.3)";

    } else {

        header.style.background = "#111827";
        header.style.boxShadow = "none";

    }

});

// ==============================
// Hero Fade Animation
// ==============================

const hero = document.querySelector(".hero");

window.addEventListener("load", () => {

    if (hero) {
        hero.style.opacity = "1";
        hero.style.transform = "translateY(0)";
    }

});

// ==============================
// Back To Top Button
// ==============================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function () {

    if (topBtn) {

        if (window.scrollY > 200) {

            topBtn.style.display = "block";

        } else {

            topBtn.style.display = "none";

        }

    }

});

function topFunction() {

    window.scrollTo({

        top: 0,
        behavior: "smooth"

    });

}

// ==============================
// Typing Animation
// ==============================

const typingElement = document.getElementById("typing");

if (typingElement) {

    const words = [

        "Information Technology Student",
        "Java Developer",
        "Python Developer",
        "Web Developer",
        "Cloud Enthusiast",
        "Full Stack Learner"

    ];

    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {

        const currentWord = words[wordIndex];

        if (!isDeleting) {

            typingElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;

            if (charIndex === currentWord.length) {

                isDeleting = true;
                setTimeout(typeEffect, 1500);
                return;

            }

        } else {

            typingElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;

            if (charIndex === 0) {

                isDeleting = false;
                wordIndex++;

                if (wordIndex === words.length) {

                    wordIndex = 0;

                }

            }

        }

        setTimeout(typeEffect, isDeleting ? 50 : 100);

    }

    typeEffect();

}