
function changeColor(color) {

    // Get all screen elements
    let screens = document.querySelectorAll(".screen");

    // Remove active class from all screens
    screens.forEach(function(screen) {
        screen.classList.remove("active");
    });

    // Get selected screen using ID
    let selectedScreen = document.getElementById(color);

    // Add active class to selected screen
    selectedScreen.classList.add("active");

}
