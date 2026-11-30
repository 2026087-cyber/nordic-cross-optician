//***********************
// REGISTER
//***********************
function registerUser() {
    let username = document.getElementById("username").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;
    let message = document.getElementById("message");

    // Input validation
    if (username === "") {
        message.innerText = "Please enter a username.";
        return;
    }
    if (email === "") {
        message.innerText = "Please enter your email.";
        return;
    }
    if (password.length < 8) {
        message.innerText = "Please enter a password.";
        return;
    }

    fetch("/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: username, email: email, password: password })
    })

        .then(function (response) {
            return response.json();
        })
        .then(function (data) {
            if (data.success) {
                message.innerText = "Registration successuful! Redirecting to login...";
                setTimeout(function () {
                    window.location.href = "login.html";
                }, 1500);
            } else {
                message.innerText = data.message;
            }
        })
        .catch(function (error) {
            console.log(error);
            message.innerText = "Unable to register.";
        });

    return false; //Prevents the form from reloading the page
}