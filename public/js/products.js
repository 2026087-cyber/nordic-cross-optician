//******************
// PRODUCT CATALOGUE
//******************
// To store all products coming from the server
let allProducts = [];

//Request products from the server
fetch("/products")

    .then(function (response) {
        return response.json(); //Parse the raw HTTP response into a usable JSON array
    })
    .then(function (products) {
        allProducts = products; //Store the fetched products globally so they can be accessed later
        //Get the HTML container where the product cards will be displayed
        let div = document.getElementById("products");
        let html = "";
        //Generate the HTML for each product 
        for (let i = 0; i < products.length; i++) {
            html = html + "<div class = 'card'>";
            html = html + "<img src = '" + products[i].image + "' alt='Product Picture'>";
            html = html + "<h3>" + products[i].name + "</h3>";
            html = html + "<p>" + products[i].description + "</p>";
            html = html + "<span class = 'price'>€" + products[i].price + "</span>";
            html = html + "<button class = 'btn-add' onclick = 'addToCart(" + i + ")'> Add to Cart</button>";
            html = html + "</div>";
        }
        div.innerHTML = html; //Insert all generated product cards into the page at once 
    });

//******************
// SHOPPING CART
//******************
function getCart() {
    let data = localStorage.getItem("cart");
    if (data == null) {
        return [];
    }
    return JSON.parse(data);
}

function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}

//Add a product to the shopping cart
function addToCart(index) {
    let userId = localStorage.getItem("userId");
    //if the user is not logged in, redirect them to the login page 
    if (userId === null) {
        alert("Please log in to add products to your cart.");
        window.location.href = "login.html";
        return;
    }

    let product = allProducts[index];
    let cart = getCart();

    cart.push(product);
    saveCart(cart);

    updateCartCount(); //Update the cart counter in the navigation bar
    alert(product.name + " was added to your cart.");
}

//***********************
// NAVIGATION BAR
//***********************
function updateNav() {
    let userId = localStorage.getItem("userId");

    let cartLink = document.getElementById("nav-cart");
    let loginLink = document.getElementById("nav-login");
    let registerLink = document.getElementById("nav-register");
    let logoutLink = document.getElementById("nav-logout");

    if (userId === null) {  //NO ACTIVE SESSION, hide the cart and logout button 
        cartLink.style.display = "none";
        loginLink.style.display = "inline";
        registerLink.style.display = "inline";
        logoutLink.style.display = "none";
    } else {  //ACTIVE SESSION, hide the login and register button
        cartLink.style.display = "inline";
        loginLink.style.display = "none";
        registerLink.style.display = "none";
        logoutLink.style.display = "inline";
    }
}
updateNav();
//Update the shopping cart counter
function updateCartCount() {
    let cart = getCart();
    let count = document.getElementById("cart-count");

    if (cart.length > 0) {
        count.innerText = "[" + cart.length + "]";
        count.style.display = "inline";
    } else {
        count.innerText = "";
        count.style.display = "none";
    }

}
updateCartCount();

//******************
// LOG OUT
//******************
function logout() {
    localStorage.clear();
    window.location.href = "index.html";
}


