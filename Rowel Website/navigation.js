document.addEventListener("DOMContentLoaded", function () {
    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.querySelector(".nav");

    if (menuToggle && navMenu) {
        function setNavMenuHeight() {
            const styles = window.getComputedStyle(navMenu);
            const verticalPadding =
                parseFloat(styles.paddingTop) + parseFloat(styles.paddingBottom);

            navMenu.style.setProperty(
                "--nav-height",
                `${navMenu.scrollHeight - verticalPadding}px`
            );
        }

        menuToggle.addEventListener("click", function () {
            const isVisible = navMenu.classList.toggle("visible");

            if (isVisible) {
                setNavMenuHeight();
            } else {
                navMenu.style.removeProperty("--nav-height");
            }
        });

        window.addEventListener("resize", function () {
            if (navMenu.classList.contains("visible")) {
                setNavMenuHeight();
            }
        });
    }

    const revealTargets = document.querySelectorAll(
        ".third .sub, .third .iconInfo > a, .contact > div, .copyright"
    );

    if (
        !("IntersectionObserver" in window) ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
        return;
    }

    const revealObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    revealTargets.forEach(function (target, index) {
        target.classList.add("scroll-reveal");
        target.style.setProperty("--reveal-delay", `${(index % 3) * 120}ms`);
        revealObserver.observe(target);
    });
});
