const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("show");

    if (navLinks.classList.contains("show")) {
        menuToggle.innerHTML =
            '<span class="material-symbols-rounded">close</span>';
    } else {
        menuToggle.innerHTML =
            '<span class="material-symbols-rounded">menu</span>';
    }

});

navLinks.querySelectorAll("a").forEach(function (link) {

    link.addEventListener("click", function () {
        navLinks.classList.remove("show");

        menuToggle.innerHTML =
            '<span class="material-symbols-rounded">menu</span>';
    });

});