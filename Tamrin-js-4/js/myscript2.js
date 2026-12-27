function ChangeScrollY() {
    if (window.scrollY >= 100) {
        document.getElementById("navbar-box").style.background = "#f16121";
    } else {
        document.getElementById("navbar-box").style.background = "transparent";
    }
}

// --------------------------------------------------------------

let params = new URLSearchParams(window.location.search);

let groupId = params.get("group_id");

// --------------------------------------------------------------

fetch("data/json-data-Mahsol.json")
.then(function(response) {
    return response.json();
})
.then(function(data) {

    for (let i = 0; i < data.product_groups.length; i++) {

        let group = data.product_groups[i];

        if (group.group_id == groupId) {

            document.getElementById("food_title1").innerHTML = group.group_title;

            document.getElementById("food_title2").innerHTML = group.group_title;

            let foodList = document.getElementById("food_list");

            foodList.innerHTML = "";

            for (let j = 0; j < group.group_products.length; j++) {

                let product = group.group_products[j];

                foodList.innerHTML += `
                    <li>

                        <div class="food-info">

                            <span class="food-title">
                                ${product.product_name}
                            </span>

                            <span class="food-price">
                                ${product.product_price} تومان
                            </span>

                        </div>

                        <div class="food-content">
                            ${product.product_content.join(" / ")}
                        </div>

                    </li>
                `;
            }
        }
    }

});