// Variable for display menu
const openMenuBtn = document.getElementById("open_menu");

// Function open menu mobile and tablet
function openMenu() {
    document.getElementById("open_menu").addEventListener("click", function() {
        const menuMobile = document.querySelector(".container_menu_mobile");
        menuMobile.style.width = "60%";
        menuMobile.style.opacity = "1";
    })
}
// Function close menu mobile and tablet
function closeMenu() {
    const menuMobile = document.querySelector(".container_menu_mobile");
    document.getElementById("close_menu").addEventListener("click", function() {
        menuMobile.style.width = "0";
        menuMobile.style.opacity = "0";
    })
}

// Run code
function app() {
    openMenu();
    closeMenu();
}
app();
