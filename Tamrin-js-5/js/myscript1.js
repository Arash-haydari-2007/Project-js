
var data = {
    "product_groups": [
        {
            "group_id": 1,
            "group_title": "ساندویچ",
            "group_image": "images/burger-7-310x260.png",
            "group_products": [
                {
                    "product_id": 1,
                    "product_name": "ژامبون مرغ تنوری",
                    "product_type": ["normal"],
                    "product_price": [95000],
                    "product_image": [
                        "images/product-01-542x448.png",
                        "images/product-02-542x448.png",
                        "images/product-05-542x448.png"
                    ],
                    "product_content": ["ژامبون مرغ", "قارچ", "پنیر", "سس مخصوص"],
                    "product_energy": 45,
                    "product_protein": 83
                },
                {
                    "product_id": 2,
                    "product_name": "هات داگ مخصوص",
                    "product_type": ["normal"],
                    "product_price": [100000],
                    "product_image": [
                        "images/product-01-542x448.png",
                        "images/product-02-542x448.png",
                        "images/product-05-542x448.png"
                    ],
                    "product_content": ["هات داگ", "قارچ", "پنیر", "کاهو", "خیارشور", "گوجه"],
                    "product_energy": 45,
                    "product_protein": 83
                },
                {
                    "product_id": 3,
                    "product_name": "چیز برگر",
                    "product_type": ["normal", "double"],
                    "product_price": [110000, 155000],
                    "product_image": [
                        "images/burgers-1-310x260.png",
                        "images/gallery-grid-8-370x278.jpg",
                        "images/burger-7-310x260.png"
                    ],
                    "product_content": ["همبرگر90 درصد", "پنیر گودا", "سس مخصوص", "گوجه"],
                    "product_energy": 45,
                    "product_protein": 83
                },
                {
                    "product_id": 4,
                    "product_name": "رویال برگر",
                    "product_type": ["normal"],
                    "product_price": [193000],
                    "product_image": [
                        "images/product-01-542x448.png",
                        "images/product-02-542x448.png",
                        "images/product-05-542x448.png"
                    ],
                    "product_content": ["همبرگر 90 درصد", "ژامبون گوشت", "قارچ", "پنیر"],
                    "product_energy": 45,
                    "product_protein": 83
                }
            ]
        },
        {
            "group_id": 2,
            "group_title": "پیتزا",
            "group_image": "images/pizza-7-310x260.png",
            "group_products": [
                {
                    "product_id": 5,
                    "product_name": "پیتزا فیله مرغ",
                    "product_type": ["mini", "normal", "large"],
                    "product_price": [110000, 145000, 210000],
                    "product_image": [
                        "images/product-01-542x448.png",
                        "images/product-02-542x448.png",
                        "images/product-05-542x448.png"
                    ],
                    "product_content": ["فیله مرغ", "قارچ", "فلفل دلمه", "پنیر", "گوجه", "ذرت"],
                    "product_energy": 32,
                    "product_protein": 79
                },
                {
                    "product_id": 6,
                    "product_name": "پیتزا پنجره ای مخصوص",
                    "product_type": ["mini", "normal", "large"],
                    "product_price": [125000, 185000, 230000],
                    "product_image": [
                        "images/product-01-542x448.png",
                        "images/product-02-542x448.png",
                        "images/product-05-542x448.png"
                    ],
                    "product_content": ["ژامبون بره", "قارچ", "پنیر", "گوشت چرخ کرده", "فلفل دلمه"],
                    "product_energy": 45,
                    "product_protein": 83
                },
                {
                    "product_id": 7,
                    "product_name": "پیتزا پپرونی",
                    "product_type": ["mini", "normal", "large"],
                    "product_price": [105000, 135000, 190000],
                    "product_image": [
                        "images/product-01-542x448.png",
                        "images/product-02-542x448.png",
                        "images/product-05-542x448.png"
                    ],
                    "product_content": ["کالباس پپرونی", "قارچ", "پنیر", "فلفل دلمه"],
                    "product_energy": 51,
                    "product_protein": 56
                }
            ]
        },
        {
            "group_id": 3,
            "group_title": "کباب",
            "group_image": "images/barbecue-7-310x260.png",
            "group_products": [
                {
                    "product_id": 8,
                    "product_name": "کوبیده",
                    "product_type": ["single", "double"],
                    "product_price": [45000, 85000],
                    "product_image": [
                        "images/product-01-542x448.png",
                        "images/product-02-542x448.png",
                        "images/product-05-542x448.png"
                    ],
                    "product_content": ["گوشت چرخ کرده", "پیاز", "نمک", "جوش شیرین"],
                    "product_energy": 45,
                    "product_protein": 83
                },
                {
                    "product_id": 9,
                    "product_name": "برگ",
                    "product_type": ["normal"],
                    "product_price": [130000],
                    "product_image": [
                        "images/product-01-542x448.png",
                        "images/product-02-542x448.png",
                        "images/product-05-542x448.png"
                    ],
                    "product_content": ["گوشت گوسفندی", "نمک", "آبلیمو"],
                    "product_energy": 45,
                    "product_protein": 83
                }
            ]
        }
    ],

    "discount_data": {
        "Discounts": [
            { "group_id": 0, "group_title": "ساندویچ", "discount": 20 },
            { "group_id": 1, "group_title": "پیتزا", "discount": 35 },
            { "group_id": 2, "group_title": "کباب", "discount": 50 },
            { "group_id": 3, "group_title": "نوشیدنی", "discount": 25 },
            { "group_id": 4, "group_title": "سالاد", "discount": 65 },
            { "group_id": 5, "group_title": "سوپ", "discount": 40 },
            { "group_id": 6, "group_title": "دسر", "discount": 35 }
        ]
    }
};

// ------------------------------------------------------------------------------------
function createGroupBox(group_id, title, img_url) {

    var food_box = document.createElement("div");
    food_box.classList.add("food-box");

    var food_img = document.createElement("img");
    food_img.setAttribute("src", img_url);

    var food_caption = document.createElement("div");
    food_caption.classList.add("caption");

    var food_title = document.createElement("h5");
    food_title.classList.add("title");

    var food_link = document.createElement("a");
    var food_link_text = document.createTextNode(title);
    food_link.appendChild(food_link_text);
    food_link.setAttribute("href", "menu.html?group=" + group_id);

    food_title.appendChild(food_link);

    food_caption.appendChild(food_title);

    food_box.appendChild(food_img);
    food_box.appendChild(food_caption);

    return food_box;
}

// ------------------------------------------------------------------------------------
function createMainFoods(mydata) {
    var main_foods = document.getElementById("main-foods");
    for (const group_index in mydata.product_groups) {
        var food_box_element = createGroupBox(
            mydata.product_groups[group_index].group_id,
            mydata.product_groups[group_index].group_title,
            mydata.product_groups[group_index].group_image)
        main_foods.appendChild(food_box_element);
    }
}

// ------------------------------------------------------------------------------------
document.addEventListener("DOMContentLoaded", function() {
    createMainFoods(data);
});

// ------------------------------------------------------------------------------------


// function readJsonFileFoods(fileUrl) {
//     var mydata = {};
//     var xhttp = new XMLHttpRequest();
//     xhttp.open("GET", fileUrl);
//     xhttp.onreadystatechange = function() {
//         if (xhttp.readyState == 4 && xhttp.status == 200) {
//             mydata = JSON.parse(xhttp.responseText);
//             createMainFoods(mydata);
//         }
//     };
//     xhttp.send();
// }
