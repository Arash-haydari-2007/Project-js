//--------------------------------------------------------------------------------
document.addEventListener("DOMContentLoaded", function() {

    const urlParams = new URLSearchParams(window.location.search);

    const group = urlParams.get('group');
    const product = urlParams.get('product');

    var selectedGroup = null;

    for (const group_index in data.product_groups) {

        if (data.product_groups[group_index].group_id == group) {
            selectedGroup = data.product_groups[group_index];
            break;
        }

    }

    if (selectedGroup == null) {
        alert("گروه غذایی پیدا نشد");
        return;
    }

    var selectedProduct = null;

    for (const product_index in selectedGroup.group_products) {

        if (selectedGroup.group_products[product_index].product_id == product) {
            selectedProduct = selectedGroup.group_products[product_index];
            break;
        }

    }

    if (selectedProduct == null) {
        alert("محصول موردنظر پیدا نشد");
        return;
    }

    document.getElementById("food-title1").innerText = selectedProduct.product_name;
    document.getElementById("food-title2").innerText = selectedProduct.product_name;
    document.getElementById("food-title3").innerText = selectedProduct.product_name;

    document.getElementById("food-content").innerText =
        selectedProduct.product_content.join("، ");

    var large_image = document.getElementById("large-image");
    var small_image = document.getElementById("small-image");

    large_image.innerHTML = "";
    small_image.innerHTML = "";

    for (const image_index in selectedProduct.product_image) {

        console.log(selectedProduct.product_image[image_index]);

        var img1 = document.createElement("img");
        img1.setAttribute("src", selectedProduct.product_image[image_index]);
        img1.setAttribute("alt", selectedProduct.product_name);

        var img2 = document.createElement("img");
        img2.setAttribute("src", selectedProduct.product_image[image_index]);
        img2.setAttribute("alt", selectedProduct.product_name);

        large_image.appendChild(img1);
        small_image.appendChild(img2);

    }

    var price_list = document.getElementById("price-list");
    price_list.innerHTML = "";

    var discount = 0;

    for (const discount_index in data.discount_data.Discounts) {

        if (data.discount_data.Discounts[discount_index].group_title == selectedGroup.group_title) {

            discount = data.discount_data.Discounts[discount_index].discount;
            break;

        }

    }

    for (const price_index in selectedProduct.product_price) {

        var original_price = selectedProduct.product_price[price_index];

        var discounted_price = original_price - (original_price * discount / 100);

        var li = document.createElement("li");

        var span_price = document.createElement("span");
        span_price.classList.add("price");

        var del_price = document.createElement("del");
        del_price.appendChild(document.createTextNode(
            original_price.toLocaleString("en-US") + " تومان"
        ));

        var final_price = document.createElement("span");
        final_price.appendChild(document.createTextNode(
            discounted_price.toLocaleString("en-US") + " تومان"
        ));

        span_price.appendChild(del_price);
        span_price.appendChild(final_price);

        var span_size = document.createElement("span");
        span_size.classList.add("size");

        span_size.appendChild(document.createTextNode(
            selectedProduct.product_type[price_index]
        ));

        li.appendChild(span_price);
        li.appendChild(span_size);

        price_list.appendChild(li);

    }
// ----------------------------------------------------------------------------------------
        var energy = document.getElementById("energy");

        energy.setAttribute("data-to", selectedProduct.product_energy);

        energy.parentElement.querySelector(".progress-text").innerText =
            selectedProduct.product_energy + " کیلو کالری";

        var energy_bar = energy.parentElement.querySelector(".progress-bar-fill");

        energy_bar.style.width = selectedProduct.product_energy + "%";
        energy_bar.style.transition = "width 1s ease";

        var protein = document.getElementById("protein");

        protein.setAttribute("data-to", selectedProduct.product_protein);

        protein.parentElement.querySelector(".progress-text").innerText =
            selectedProduct.product_protein + " گرم";

        var protein_bar = protein.parentElement.querySelector(".progress-bar-fill");

        protein_bar.style.width = selectedProduct.product_protein + "%";
        protein_bar.style.transition = "width 1s ease";
 });
// ----------------------------------------------------------------------------------
        var plus = document.getElementById("plus");
        var minus = document.getElementById("minus");
        var number = document.getElementById("number");

        plus.addEventListener("click", function() {

            var count = parseInt(number.value);

            if (count < 20) {
                number.value = count + 1;
            }

        });

        minus.addEventListener("click", function() {

            var count = parseInt(number.value);

            if (count > 1) {
                number.value = count - 1;
            }

        });