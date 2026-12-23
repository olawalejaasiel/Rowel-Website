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
});
