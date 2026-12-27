function ChangeScrollY() {
    if (window.scrollY >= 100) {
        document.getElementById("navbar-box").style.background = "#f16121";
    } else {
        document.getElementById("navbar-box").style.background = "transparent";
    }
}

// -------------------------------------------------------------

fetch("data/json-data-Mahsol.json")
.then(function(response) {
    return response.json();
})
.then(function(data) {

    let products = document.getElementById("main-foods");

    for (let i = 0; i < data.product_groups.length; i++) {

        let group = data.product_groups[i];

        products.innerHTML += `
            <div class="food-box" onclick="openGroup(${group.group_id})">

                <img src="${group.group_image}">

                <div class="caption">
                    <h5 class="title">${group.group_title}</h5>
                </div>

            </div>
        `;
    }

    addFoodEffects();

});

// ----------------------------------------------------------

function openGroup(groupId) {
    window.location.href = "menu.html?group_id=" + groupId;
}

// ----------------------------------------------------------

function addFoodEffects() {

    var elements = document.getElementsByClassName("food-box");

    for (var i = 0; i < elements.length; i++) {

        elements[i].addEventListener("mouseenter", function() {

            let caption_element = this.querySelector(".caption");

            caption_element.style.transform = "rotate(0deg) scale(1.1)";

            let title_element = caption_element.querySelector(".title");

            title_element.style.transform = "rotate(0deg) scale(1.1)";
            title_element.style.transform = "translate(-120px, 0px)";

        });

        elements[i].addEventListener("mouseleave", function() {

            let caption_element = this.querySelector(".caption");

            caption_element.style.transform = "rotate(-5deg) scale(1.1)";

            let title_element = caption_element.querySelector(".title");

            title_element.style.transform = "rotate(5deg) scale(1.1)";

        });

    }
}