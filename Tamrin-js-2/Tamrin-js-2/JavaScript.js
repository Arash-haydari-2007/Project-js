
var changForms = document.querySelectorAll(".div-chang-form");

// --------------------------------- showvorod ------------------------------

function showvorod() {

    document.querySelector(".vorod").style.display = "flex";
    document.querySelector(".sabt").style.display = "none";

    var activeForm = document.querySelector(".vorod .div-chang-form");

    activeForm.classList.add("register-active");
    void activeForm.offsetWidth;
    activeForm.classList.remove("register-active");

    changForms.forEach(function (item) {
        item.querySelector(".Btn-chang-vorod").classList.add("active");
        item.querySelector(".Btn-chang-sabt").classList.remove("active");
    });
}

// ------------------------------ showsabt --------------------------------

function showsabt() {

    document.querySelector(".vorod").style.display = "none";
    document.querySelector(".sabt").style.display = "block";

    var activeForm = document.querySelector(".sabt .div-chang-form");
    
    activeForm.classList.remove("register-active");
    void activeForm.offsetWidth;
    activeForm.classList.add("register-active");

    changForms.forEach(function (item) {
        item.querySelector(".Btn-chang-vorod").classList.remove("active");
        item.querySelector(".Btn-chang-sabt").classList.add("active");
    });
}

showvorod();
