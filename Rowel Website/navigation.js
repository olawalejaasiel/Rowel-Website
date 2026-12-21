document.addEventListener("DOMContentLoaded", function () {
    const siteTop = document.querySelector(".top");
    const menuToggle = document.getElementById("menu-toggle");

    if (siteTop && menuToggle) {
        const icon = menuToggle.querySelector("i");

        function setMenu(open) {
            siteTop.classList.toggle("menu-open", open);
            menuToggle.setAttribute("aria-expanded", open);
            menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");

            if (icon) {
                icon.classList.toggle("fa-bars", !open);
                icon.classList.toggle("fa-xmark", open);
            }
        }

        menuToggle.addEventListener("click", function () {
            setMenu(!siteTop.classList.contains("menu-open"));
        });

        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape") setMenu(false);
        });

        window.matchMedia("(min-width: 1131px)").addEventListener("change", function (event) {
            if (event.matches) setMenu(false);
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
