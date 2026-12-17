// ----------------------------------------scrollnavbar--------------------------------------------

function changeScrolly() {
    var navbarS = document.getElementById("navbar-box");
    var navbar = document.getElementById("navbar");

    if (window.scrollY > 50) {
        navbar.style.width = "100%";
        navbar.style.borderRadius = "0";
    } else {
        navbar.style.width = "";
        navbar.style.borderRadius = "";
    }
}

window.addEventListener("scroll", changeScrolly);
// -----------------------------------end-scrollnavbar---------------------------------------------

// --------------------------------------titleMahsole----------------------------------------------

window.onload = function() {

    var foodBoxes = window.document.querySelectorAll(".food-box");

    foodBoxes.forEach(function(food) {

        var caption = food.querySelector(".caption");

        food.addEventListener("mouseenter", function() {

            caption.style.clipPath =
                "polygon(0 25%, 100% 0, 100% 100%, 0 100%)";

        });

        food.addEventListener("mouseleave", function() {

            caption.style.clipPath =
                "polygon(0 0, 100% 0, 100% 100%, 0 100%)";

        });

    });

};
// ------------------------------------end-titleMahsole--------------------------------------------