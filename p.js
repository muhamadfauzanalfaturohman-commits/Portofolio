// Menu Navigasi
function toggleMenu() {
    const navLinks = document.getElementById("navLinks");

    navLinks.classList.toggle("active");
}

// Menutup menu setelah diklik
const links = document.querySelectorAll(".nav-links a");

links.forEach(function(link) {
    link.addEventListener("click", function() {
        document.getElementById("navLinks")
            .classList.remove("active");
    });
});

// Animasi saat halaman dimuat
window.addEventListener("load", function() {
    console.log("Website Portfolio Berhasil Dibuka!");
});