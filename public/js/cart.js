//***********************
// CART FUNCTIONS
//***********************
function getCart() {
    let data = localStorage.getItem("cart");

    if (data === null) {
        return [];
    }
    return JSON.parse(data);  // 'text' -> 'object/array'
}

function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));  //Stores text on navegator; 'object/array' -> 'text'
}

//Display the products in the shopping cart
function showCart() {
    let cart = getCart();
    let div = document.getElementById("cart-list");
    let html = "";
    let total = 0;

    if (cart.length == 0) {
        html = "<p>Your cart is empty.</p>";
    }

    for (let i = 0; i < cart.length; i++) {
        html = html + "<div class = 'item'>";
        html = html + "<div class = 'item-info'>";
        html = html + "<h4>" + cart[i].name + "</h4>";
        html = html + "<img width='90%' src='" + cart[i].image + "' alt='Product Picture'>";
        html = html + "<span class = 'item-price'>€" + cart[i].price + "</span>";
        html = html + "</div>";
        html = html + "<button class = 'btn-remove' onclick = 'removeItem(" + i + ")'>Remove</button>";
        html = html + "</div>";

        total = total + Number(cart[i].price);
    }

    div.innerHTML = html;
    document.getElementById("subtotal").innerText = "€" + total;
    document.getElementById("total").innerText = "€" + total;
}

showCart(); //Display the cart when the page loads

//Remove one item from the shopping cart
function removeItem(index) {
    let cart = getCart();
    cart.splice(index, 1);  //SPLICE (method to modify array)
    //'index' which element; '1' How many elements
    saveCart(cart);
    showCart();
}

// ======== CHECKOUT =========
function checkout() {
    let userId = localStorage.getItem("userId");

    if (userId == null) {
        alert("Please log in first.");
        window.location.href = "login.html";
        return;
    }

    let cart = getCart();

    if (cart.length == 0) {
        alert("Your cart is empty.");
        return;
    }

    fetch("/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: userId, items: cart })
    })
        .then(function (response) {
            return response.json();
        })
        .then(function (data) {
            let box = document.getElementById("confirmation");
            box.style.display = "block";
            box.innerText = data.message + "\nThank you for shopping with Nordic Cross Optician!";

            saveCart([]); //Empty the shopping cart
            showCart();  //Refresh the cart display
        })
        .catch(function (error) {
            console.log(error);
            alert("Checkout failed.");
        });
}

