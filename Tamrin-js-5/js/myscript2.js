
//--------------------------------------------------------------------------------
function createProductBox(name, price, content, group_id, product_id) {
    var li = document.createElement('li');

    var div1 = document.createElement('div');
    div1.classList.add('food-info');

    var span1 = document.createElement('span');
    span1.classList.add('food-title');

    var product_link = document.createElement('a');
    product_link.appendChild(document.createTextNode(name));
    product_link.setAttribute('href', 'food_details.html?group=' + group_id + '&product=' + product_id);

    span1.appendChild(product_link);

    console.log("لینک ساخته شد:", product_link.href);

    product_link.style.cursor = "pointer";




    var span3 = document.createElement('span');
    span3.classList.add('food-price');
    span3.appendChild(document.createTextNode(price));

    div1.appendChild(span1);
    div1.appendChild(span3);

    var div2 = document.createElement('div');
    div2.classList.add('food-content');
    div2.appendChild(document.createTextNode(content));

    li.appendChild(div1);
    li.appendChild(div2);

    document.getElementById("food_list").appendChild(li);
}

//--------------------------------------------------------------------------------
document.addEventListener("DOMContentLoaded", function() {

    const urlParams = new URLSearchParams(window.location.search);
    const group = urlParams.get('group');
    console.log(group);

    mydata = data;
    console.log(mydata);

    for (const group_index in mydata.product_groups) {

        if (group == mydata.product_groups[group_index].group_id) {

            document.getElementById("food_title1").innerText = mydata.product_groups[group_index].group_title;
            document.getElementById("food_title2").innerText = mydata.product_groups[group_index].group_title;

            var products = mydata.product_groups[group_index].group_products;

            for (const product_index in products) {
                createProductBox(
                    products[product_index].product_name,
                    products[product_index].product_price + " تومان",
                    products[product_index].product_content,
                    mydata.product_groups[group_index].group_id,
                    products[product_index].product_id

                );
            }
        }

    }
});
