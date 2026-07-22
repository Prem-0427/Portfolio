/* ==========================================
   PORTFOLIO SCRIPT
   Mannaru Prem Kumar
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ==========================
       LOADER
    ========================== */

    const loader = document.getElementById("loader");

    window.addEventListener("load", () => {

        setTimeout(() => {

            loader.style.opacity = "0";

            loader.style.visibility = "hidden";

            loader.style.transition = "0.8s";

        }, 1200);

    });

    /* ==========================
       DYNAMIC YEAR
    ========================== */

    const year = document.getElementById("year");

    if (year) {

        year.textContent = new Date().getFullYear();

    }

    /* ==========================
       MOBILE MENU
    ========================== */

    const menuBtn = document.querySelector(".menu-btn");

    const navLinks = document.querySelector(".nav-links");

    if (menuBtn && navLinks) {

        menuBtn.addEventListener("click", () => {

            navLinks.classList.toggle("active");

            const icon = menuBtn.querySelector("i");

            if (icon) {

                icon.classList.toggle("fa-bars");

                icon.classList.toggle("fa-xmark");

            }

        });

        document.querySelectorAll(".nav-links a").forEach(link => {

            link.addEventListener("click", () => {

                navLinks.classList.remove("active");

                const icon = menuBtn.querySelector("i");

                if (icon) {

                    icon.classList.remove("fa-xmark");

                    icon.classList.add("fa-bars");

                }

            });

        });

    }

    /* ==========================
       TYPING EFFECT
    ========================== */
if (
    typeof Typed !== "undefined" &&
    document.getElementById("typing")
){

    new Typed("#typing",{

        strings:[
            "Java Full Stack Developer",
            "Web Developer",
            "MERN Stack Developer",
            "Spring Boot Developer",
            "Software Engineer"
        ],

        typeSpeed:70,
        backSpeed:45,
        loop:true

    });

}

    /* ==========================
       AOS
    ========================== */

    if (typeof AOS !== "undefined") {

    AOS.init({

        duration:1000,

        once:true,

        offset:100

    });

}

    /* ==========================
       GSAP HERO
    ========================== */

    window.addEventListener("load",()=>{

const left=document.querySelector(".hero-left");

const right=document.querySelector(".hero-right");

if(left){

left.style.opacity="1";

left.style.transform="translateX(0)";

}

if(right){

right.style.opacity="1";

right.style.transform="translateX(0)";

}

if(typeof gsap!=="undefined"){

gsap.from(".hero-left",{

x:-80,

opacity:0,

duration:1,

clearProps:"all"

});

gsap.from(".hero-right",{

x:80,

opacity:0,

duration:1,

clearProps:"all"

});

}

});

    /* ==========================
       COUNTERS
    ========================== */

    const counters = document.querySelectorAll("[data-target]");

    const counterObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            const counter = entry.target;

            const target = +counter.dataset.target;

            let current = 0;

            const increment = Math.max(1, target / 80);

            const update = () => {

                current += increment;

                if (current < target) {

                    counter.textContent = Math.floor(current);

                    requestAnimationFrame(update);

                } else {

                    counter.textContent = target;

                }

            };

            update();

            counterObserver.unobserve(counter);

        });

    }, { threshold: 0.5 });

    counters.forEach(counter => counterObserver.observe(counter));

    /* ==========================
       BACK TO TOP
    ========================== */

    const backToTop = document.getElementById("backToTop");

    window.addEventListener("scroll", () => {

        if (!backToTop) return;

        if (window.scrollY > 400) {

            backToTop.style.display = "flex";

        } else {

            backToTop.style.display = "none";

        }

    });

    if (backToTop) {

        backToTop.addEventListener("click", () => {

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        });

    }

});
/* ==========================================
   SCROLL PROGRESS BAR
========================================== */

const progressBar = document.getElementById("progress-bar");

window.addEventListener("scroll", () => {

    const scrollTop = document.documentElement.scrollTop;

    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress = (scrollTop / scrollHeight) * 100;

    if (progressBar) {
        progressBar.style.width = progress + "%";
    }

});

/* ==========================================
   STICKY NAVBAR
========================================== */

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (!header) return;

    if (window.scrollY > 60) {

        header.style.background = "rgba(10,15,30,.92)";

        header.style.boxShadow =
            "0 10px 30px rgba(0,0,0,.30)";

    } else {

        header.style.background =
            "rgba(15,23,42,.55)";

        header.style.boxShadow = "none";

    }

});

/* ==========================================
   DARK / LIGHT MODE
========================================== */

const themeToggle = document.getElementById("theme-toggle");

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {

    document.body.classList.add("light");

    if (themeToggle) {

        themeToggle.innerHTML =
            '<i class="fa-solid fa-sun"></i>';

    }

}

if (themeToggle) {

    themeToggle.addEventListener("click", () => {

        document.body.classList.toggle("light");

        const isLight =
            document.body.classList.contains("light");

        localStorage.setItem(
            "theme",
            isLight ? "light" : "dark"
        );

        themeToggle.innerHTML = isLight
            ? '<i class="fa-solid fa-sun"></i>'
            : '<i class="fa-solid fa-moon"></i>';

    });

}

/* ==========================================
   ACTIVE NAVIGATION
========================================== */

const sections = document.querySelectorAll("section");

const navItems =
    document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {

            current = section.getAttribute("id");

        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") === "#" + current
        ) {

            link.classList.add("active");

        }

    });

});

/* ==========================================
   PROJECT FILTER
========================================== */

const filterButtons =
    document.querySelectorAll(".filter-btn");

const projectCards =
    document.querySelectorAll(".project-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        const filter =
            button.getAttribute("data-filter");

        projectCards.forEach(card => {

            if (
                filter === "all" ||
                card.classList.contains(filter)
            ) {

                card.style.display = "block";

                setTimeout(() => {

                    card.style.opacity = "1";

                    card.style.transform =
                        "scale(1)";

                }, 100);

            } else {

                card.style.opacity = "0";

                card.style.transform =
                    "scale(.9)";

                setTimeout(() => {

                    card.style.display = "none";

                }, 250);

            }

        });

    });

});

/* ==========================================
   ANIMATE SKILL BARS
========================================== */

const bars =
    document.querySelectorAll(".bar span");

const skillObserver =
new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        const bar = entry.target;

        const width = bar.style.width;

        bar.style.width = "0";

        setTimeout(() => {

            bar.style.transition =
                "width 1.8s ease";

            bar.style.width = width;

        }, 200);

        skillObserver.unobserve(bar);

    });

}, {

    threshold: .5

});

bars.forEach(bar => {

    skillObserver.observe(bar);

});

/* ==========================================
   SMOOTH SCROLL
========================================== */

document
.querySelectorAll('a[href^="#"]')
.forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        const target =
            document.querySelector(
                this.getAttribute("href")
            );

        if (!target) return;

        e.preventDefault();

        window.scrollTo({

            top:
                target.offsetTop - 70,

            behavior: "smooth"

        });

    });

});
/* ==========================================
   PARTICLES.JS
========================================== */

if (typeof particlesJS !== "undefined") {

    particlesJS("particles-js", {

        particles: {

            number: {
                value: 80,
                density: {
                    enable: true,
                    value_area: 800
                }
            },

            color: {
                value: "#00d4ff"
            },

            shape: {
                type: "circle"
            },

            opacity: {
                value: 0.5
            },

            size: {
                value: 3,
                random: true
            },

            line_linked: {
                enable: true,
                distance: 150,
                color: "#00d4ff",
                opacity: 0.3,
                width: 1
            },

            move: {
                enable: true,
                speed: 2,
                direction: "none",
                out_mode: "out"
            }

        },

        interactivity: {

            detect_on: "canvas",

            events: {

                onhover: {
                    enable: true,
                    mode: "grab"
                },

                onclick: {
                    enable: true,
                    mode: "push"
                }

            },

            modes: {

                grab: {
                    distance: 180,
                    line_linked: {
                        opacity: 1
                    }
                },

                push: {
                    particles_nb: 4
                }

            }

        },

        retina_detect: true

    });

}

/* ==========================================
   VANILLA TILT
========================================== */

if (typeof VanillaTilt !== "undefined") {

    VanillaTilt.init(

        document.querySelectorAll(
            ".project-card, .service-card, .certificate-card"
        ),

        {

            max: 12,

            speed: 400,

            glare: true,

            "max-glare": 0.25,

            scale: 1.03

        }

    );

}

/* ==========================================
   RIPPLE BUTTON EFFECT
========================================== */

document.querySelectorAll(".btn").forEach(button => {

    button.addEventListener("click", function (e) {

        const ripple = document.createElement("span");

        const rect = this.getBoundingClientRect();

        const size = Math.max(rect.width, rect.height);

        ripple.style.width = ripple.style.height = size + "px";

        ripple.style.left = e.clientX - rect.left - size / 2 + "px";

        ripple.style.top = e.clientY - rect.top - size / 2 + "px";

        ripple.className = "ripple";

        this.appendChild(ripple);

        setTimeout(() => {

            ripple.remove();

        }, 600);

    });

});

/* ==========================================
   CONTACT FORM
========================================== */

const contactForm =
    document.querySelector(".contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", e => {

        e.preventDefault();

        alert(
            "Thank you! Your message has been received."
        );

        contactForm.reset();

    });

}

/* ==========================================
   REVEAL ON SCROLL
========================================== */

const revealElements =
    document.querySelectorAll(
        ".project-card, .service-card, .certificate-card, .timeline-content, .skill, .counter"
    );

const revealObserver =
new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("fade-in");

            revealObserver.unobserve(entry.target);

        }

    });

}, {

    threshold: 0.15

});

revealElements.forEach(item => {

    revealObserver.observe(item);

});

/* ==========================================
   IMAGE LAZY LOADING
========================================== */

const images =
    document.querySelectorAll("img");

const imageObserver =
new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        const img = entry.target;

        img.classList.add("fade-in");

        imageObserver.unobserve(img);

    });

});

images.forEach(img => {

    imageObserver.observe(img);

});

/* ==========================================
   KEYBOARD ACCESSIBILITY
========================================== */

document.addEventListener("keydown", e => {

    if (e.key === "Escape") {

        const nav =
            document.querySelector(".nav-links");

        if (nav) {

            nav.classList.remove("active");

        }

    }

});

/* ==========================================
   CONSOLE MESSAGE
========================================== */

console.log(
`==========================================
Mannaru Prem Kumar Portfolio
Java Full Stack Developer
GitHub : https://github.com/Prem-0427
==========================================`
);