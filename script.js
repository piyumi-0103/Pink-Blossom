
// =====================================
// PINK BLOSSOM - SCRIPT.JS
// Women's Casual Clothing Store
// =====================================


// 1. SHOPPING CART

let cart = [];


// 2. ADD TO CART BUTTONS

const addButtons = document.querySelectorAll(".add-btn");

addButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const product = button.closest(".product-card");

        const productName = product.querySelector("h3").textContent;

        const priceText = product.querySelector("p").textContent;

        const productPrice = Number(
            priceText.replace(/[^\d.]/g, "")
        );

        const existingProduct = cart.find(function(item) {
            return item.name === productName;
        });

        if (existingProduct) {

            existingProduct.quantity++;

        } else {

            cart.push({
                name: productName,
                price: productPrice,
                quantity: 1
            });

        }

        updateCart();

        alert(productName + " added to your cart! 🌸");

    });

});


// 3. UPDATE CART COUNT

function updateCart() {

    const cartCount = document.getElementById("cart-count");

    const totalItems = cart.reduce(function(total, item) {
        return total + item.quantity;
    }, 0);

    if (cartCount) {
        cartCount.textContent = totalItems;
    }

    displayCart();

}


// 4. DISPLAY CART PRODUCTS

function displayCart() {

    const cartItems = document.getElementById("cart-items");

    const cartTotal = document.getElementById("cart-total");

    if (!cartItems || !cartTotal) return;

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach(function(item, index) {

        total += item.price * item.quantity;

        const div = document.createElement("div");

        div.className = "cart-item";

        const name = document.createElement("h3");
        name.textContent = item.name;

        const price = document.createElement("p");
        price.textContent = "Rs. " + item.price.toLocaleString();

        const quantity = document.createElement("p");
        quantity.textContent = "Quantity: " + item.quantity;

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";

        removeButton.addEventListener("click", function() {
            removeProduct(index);
        });

        div.appendChild(name);
        div.appendChild(price);
        div.appendChild(quantity);
        div.appendChild(removeButton);

        cartItems.appendChild(div);

    });

    cartTotal.textContent = "Rs. " + total.toLocaleString();

}


// 5. REMOVE PRODUCTS

function removeProduct(index) {

    cart.splice(index, 1);

    updateCart();

}


// 6. WELCOME MESSAGE

window.addEventListener("load", function() {

    console.log("Welcome to Pink Blossom! 🌸");

});


// =====================================
// END OF PINK BLOSSOM JAVASCRIPT
// =====================================
