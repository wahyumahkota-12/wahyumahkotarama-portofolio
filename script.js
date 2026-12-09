const pageName = document.body.dataset.page;

const intro = document.getElementById("intro");

if (intro) {
    document.body.classList.add("intro-active");
    const starsContainer = document.getElementById("intro-stars");
    const countElement = document.getElementById("intro-count");

    for (let i = 0; i < 34; i += 1) {
        const star = document.createElement("span");
        star.className = "falling-star";
        star.style.left = `${Math.random() * 100}%`;
        star.style.animationDuration = `${2.8 + Math.random() * 3.8}s`;
        star.style.animationDelay = `${Math.random() * 7}s`;
        star.style.setProperty("--star-length", `${18 + Math.random() * 46}px`);
        star.style.setProperty("--star-opacity", `${0.35 + Math.random() * 0.65}`);
        starsContainer.appendChild(star);
    }

    let remainingSeconds = 3;
    const countdown = window.setInterval(() => {
        remainingSeconds -= 1;
        countElement.textContent = String(Math.max(remainingSeconds, 0));
    }, 1000);

    window.setTimeout(() => {
        window.clearInterval(countdown);
        intro.classList.add("intro-finished");
        document.body.classList.remove("intro-active");

        window.setTimeout(() => {
            intro.remove();
        }, 300);
    }, 3000);
}

document.querySelectorAll("[data-nav]").forEach((link) => {
    if (link.dataset.nav === pageName) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
    }
});

const revealItems = document.querySelectorAll(".reveal, .scroll-reveal");

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.14 }
    );

    revealItems.forEach((item) => {
        if (item.dataset.delay) {
            item.style.setProperty("--reveal-delay", `${item.dataset.delay}ms`);
        }
        observer.observe(item);
    });
} else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
}

const hero = document.querySelector(".hero");
const parallaxItems = document.querySelectorAll("[data-parallax]");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (hero && parallaxItems.length && !prefersReducedMotion) {
    let pointerX = 0;
    let pointerY = 0;
    let animationFrame = 0;

    const updateParallax = () => {
        animationFrame = 0;

        parallaxItems.forEach((item) => {
            const depth = Number(item.dataset.parallax);
            const scrollOffset = Math.min(window.scrollY, window.innerHeight) * depth / 1000;

            item.style.setProperty("--parallax-x", `${pointerX * depth}px`);
            item.style.setProperty("--parallax-y", `${pointerY * depth + scrollOffset}px`);
        });
    };

    const scheduleParallaxUpdate = () => {
        if (!animationFrame) {
            animationFrame = window.requestAnimationFrame(updateParallax);
        }
    };

    if (window.matchMedia("(pointer: fine)").matches) {
        hero.addEventListener("pointermove", (event) => {
            const bounds = hero.getBoundingClientRect();
            pointerX = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
            pointerY = ((event.clientY - bounds.top) / bounds.height) * 2 - 1;
            scheduleParallaxUpdate();
        });

        hero.addEventListener("pointerleave", () => {
            pointerX = 0;
            pointerY = 0;
            scheduleParallaxUpdate();
        });
    }

    window.addEventListener("scroll", scheduleParallaxUpdate, { passive: true });
    window.addEventListener("resize", scheduleParallaxUpdate);
    scheduleParallaxUpdate();
}