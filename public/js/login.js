//***********************
// LOGIN
//***********************
function signIn() {

    var username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value;

    // ===== USERNAME =====
    // must not be empty
    if (username === "") {
        alert("You must type your 'Username'.");
        return false;
    }

    // ===== PASSWORD =====
    // must not be empty
    if (password === "") {
        alert("You must enter your 'password'.");
        return false;
    }

    //Send the login request to the Server
    fetch("/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: username, password: password })
    })

        .then(function (response) {
            return response.json();
        })
        .then(function (data) {
            if (data.success) {
                //Store the user's session information, so the cart knows who is buying
                localStorage.setItem("userId", data.userId);
                localStorage.setItem("username", data.username);
                window.location.href = "index.html";
            } else {
                document.getElementById("message").innerText = data.message;
            }
        })
        .catch(function (error) {
            console.log(error);
            document.getElementById("message").innerText = "Unable to log in.";
        });

    return false; //Prevents the form from reloading the page
}