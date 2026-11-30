
//********************************
//1. IMPORT REQUIRED MODULES
//********************************
const express = require("express");   //IMPORT EXPRESS, Framework for "the server"
const mysql = require("mysql2");     //IMPORT MySQL, MySQL connector
const crypto = require("crypto");   //Import the module crypto from NODE.js for password hashing
//********************************
//2. CREATE EXPRESS APPLICATION
//********************************
const app = express();

//ALLOWS the server (express) TO RECEIVE JSON in req.body
app.use(express.json());
//ALLOWS EXPRESS TO DISPLAY HTML, JAVASCRIPT AND CSS
app.use(express.static("public"));

//********************************
//3. CONNECT TO MySQL
//********************************
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "HDipCompF2026!"
});

//CHECK DATABASE CONNECTION
db.connect(function (error) {
    if (error) {
        console.log("Database connection failed: ", error.message);
        return;
    }
    console.log("Database Connected Successfully...");
});

//*****************************
//QUERIES DATABASE (MYSQL)    
//*****************************
//3.1 CREATE THE DATABASE IF IT DOESN'T EXIST
db.query("CREATE DATABASE IF NOT EXISTS nordic_optician;", function (error, result) {
    if (error) {
        console.log("Error creating the database: ");
        console.log(error);
        return;
    }
    console.log("Database created correctly...")
});

//3.2 SELECT THE DATABASE
db.query("USE nordic_optician;", function (error, result) {
    if (error) {
        console.log("Error selecting the database: ");
        console.log(error);
        return;
    }
    console.log("Database 'nordic_optician' selected correctly...")
    createTables();
});

//4. CREATE TABLES
function createTables() {
    //4.1 CREATE THE 'users' TABLE
    const createUsersTable = `CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY, 
        username VARCHAR(225) UNIQUE NOT NULL, 
        email VARCHAR(225) UNIQUE NOT NULL, 
        password VARCHAR(255) NOT NULL);`;

    db.query(createUsersTable, function (error, result) {
        if (error) {
            console.log("Error creating the 'users' table: ", error)
            return;
        }
        console.log("'Users' table created...")
    });

    //4.2 CREATE THE 'products' TABLE
    const createProductsTable = `CREATE TABLE IF NOT EXISTS products (
        id INT AUTO_INCREMENT PRIMARY KEY, 
        name VARCHAR(225) UNIQUE NOT NULL, 
        description text, 
        price DECIMAL (10,2) NOT NULL, 
        image VARCHAR(255));`;
    db.query(createProductsTable, function (error, result) {
        if (error) {
            console.log("Error creating the 'products' table: ", error)
            return;
        }
        console.log("'Products' table created...")
    });

    //4.3 CREATE THE 'orders' TABLE TO STORE PURCHASES
    //'user_id' is a Foreign Key linking to the users table
    const createOrdersTable = `CREATE TABLE IF NOT EXISTS orders (
        id INT AUTO_INCREMENT PRIMARY KEY, 
        user_id INT, 
        product_id INT, 
        product_name VARCHAR(255), 
        price DECIMAL (10,2),
        order_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id));`;
    db.query(createOrdersTable, function (error, result) {
        if (error) {
            console.log("Error creating the 'orders' table: ", error)
            return;
        }
        console.log("'Orders' table created...")

        //Only seed the products once the tables exist
        seedProducts();
    });
}

// HASHING PASSWORD
function hashPassword(password) {
    //Creates the hash with 'sha256' (standard algorithm 'text' -> 'encrypted-code'), load the password, and return an hexadecimal code
    return crypto.createHash("sha256").update(password).digest("hex");
}

//5. SEED THE DATABASE WITH 20 PRODUCTS
function seedProducts() {
    //First check if the table is empty to avoid duplicating data
    db.query("SELECT COUNT(*) AS count FROM products", function (error, result) {
        if (error) {
            console.log("Error counting products: ", error);
            return;
        }
        if (result[0].count > 0) {
            console.log("Products already in the database...");
            return;
        }
        //Array containing products data
        const products = [
            ['Rio Havana Turtle', 'Sunglasses with a Havana turtle-inspired design.', 70, 'images/RioHavanaTurtle.jpg'],
            ['BF Kiss Prins', 'BF Kiss sunglasses with a distinctive design.', 40, 'images/BF-KissPrins.jpg'],
            ['BF Sir Green', 'BF Sir sunglasses featuring a green colour design.', 60, 'images/BF-SirGreen.jpg'],
            ['BF Oslo Brown', 'BF Oslo sunglasses featuring a brown colour design.', 60, 'images/BF-OsloBrown.jpg'],
            ['BF Key Burdung', 'BF Key sunglasses with a burgundy-inspired design.', 40, 'images/BF-KeyBurdung.jpg'],
            ['BF Kiss Maxim', 'BF Kiss sunglasses with a distinctive design.', 40, 'images/BF-KissMaxim.jpg'],
            ['BF Key Green', 'BF Key sunglasses featuring a green colour design.', 50, 'images/BF-KeyGreen.jpg'],
            ['BF Single Blue', 'BF Single sunglasses featuring a blue colour design.', 50, 'images/BF-SingleBlue.jpg'],
            ['BF Kiss Print', 'BF Kiss sunglasses featuring a printed design.', 40, 'images/BF-KissPrint.jpg'],
            ['BF Sir Brown', 'BF Sir sunglasses featuring a brown colour design.', 60, 'images/BF-SirBrown.jpg'],
            ['BF Oslo Blue', 'BF Oslo sunglasses featuring a blue colour design.', 40, 'images/BF-OsloBlue.jpg'],
            ['BF Kiss Sun', 'BF Kiss sunglasses with a distinctive design.', 40, 'images/BF-KissSun.jpg'],
            ['BF Oslo White', 'BF Oslo sunglasses featuring a white colour design.', 40, 'images/BF-OsloWhite.jpg'],
            ['BF Key Black', 'BF Key sunglasses featuring a black colour design.', 80, 'images/BF-KeyBlack.jpg'],
            ['BF Sir Black', 'BF Sir sunglasses featuring a black colour design.', 80, 'images/BF-SirBlack.jpg'],
            ['BF Key', 'BF Key sunglasses with a classic design.', 40, 'images/BF-Key.jpg'],
            ['BF Single Print', 'BF Single sunglasses featuring a printed design.', 40, 'images/BF-SinglePrint.jpg'],
            ['BF Oslo Print', 'BF Oslo sunglasses featuring a printed design.', 30, 'images/BF-OsloPrint.jpg'],
            ['BF Kiss Brown', 'BF Kiss sunglasses featuring a brown colour design.', 40, 'images/BF-KissBrown.jpg'],
            ['BF Oslo', 'BF Oslo sunglasses with a classic design.', 20, 'images/BF-Oslo.jpg']
        ];

        const insertQuery = "INSERT INTO products (name, description, price, image) VALUES ?";
        db.query(insertQuery, [products], function (error) {
            if (error) {
                console.log("Error inserting products: ", error)
                return;
            }
            console.log("Products inserted successfully...")
        });
    });
}



//********************************
//6. ROUTES
//********************************
//----- REGISTER A NEW USER ------
app.post("/register", function (req, res) {
    let username = req.body.username;
    let email = req.body.email;
    let password = req.body.password;

    if (username == null || username.trim() === "") {
        return res.status(400).json({ success: false, message: "Please enter a username." });
    }
    if (email == null || email.trim() === "") {
        return res.status(400).json({ success: false, message: "Please enter your email." });
    }
    if (password == null || password.trim() === "") {
        return res.status(400).json({ success: false, message: "Please enter a password." });
    }
    //Hash the password before storing it
    let hashedPassword = hashPassword(password);
    //Check whether the email already exists
    db.query("SELECT id FROM users WHERE email = ?", [email], function (error, result) {
        if (error) {
            console.log(error);
            return res.status(500).json({ success: false, message: "Registration failed." });
        }

        if (result.length > 0) {
            return res.status(400).json({ success: false, message: "That email is already registered." });
        }

        //Insert the new user
        let sql = "INSERT INTO users (username, email, password) VALUES (?, ?, ?)";
        db.query(sql, [username, email, hashedPassword], function (error, result) {
            if (error) {
                console.log(error);

                //Checks for duplicated username
                if (error.code === "ER_DUP_ENTRY") {
                    return res.status(400).json({ success: false, message: "That username is already taken." });
                }
                return res.status(500).json({ success: false, message: "Registration failed." });
            }
            res.json({ success: true, message: "Registration successful. Please log in." });
        });
    });
});

//---- LOGIN -----
app.post("/login", function (req, res) {
    let username = req.body.username;
    let password = req.body.password;

    if (username == null || username.trim() === "") {
        return res.status(400).json({ success: false, message: "Please enter your username." })
    }

    if (password == null || password.trim() === "") {
        return res.status(400).json({ success: false, message: "Please enter your password." })
    }
    let hashedPassword = hashPassword(password);

    let sql = "SELECT id, username FROM users WHERE username = ? AND password = ?";
    db.query(sql, [username, hashedPassword], function (error, result) {
        if (error) {
            console.log(error);
            return res.status(500).json({ success: false, message: "Login failed." });
        }
        if (result.length === 0) {
            return res.json({ success: false, message: "Wrong username or password." })
        }
        res.json({
            success: true,
            userId: result[0].id,
            username: result[0].username,
            message: "Login successful."
        });
    });
});

//----- GET ALL PRODUCTS ------
app.get("/products", function (req, res) {

    db.query("SELECT * FROM products", function (error, result) {
        if (error) {
            console.log(error);
            return res.status(500).json({ message: "Could not load the products." });
        }
        res.json(result);
    });
});

//----- CHECKOUT ----- 
// SAVE ORDER
app.post("/orders", function (req, res) {

    let userId = req.body.userId;
    let items = req.body.items;

    if (userId == null) {
        return res.status(400).json({ message: "Please log in first." });
    }
    if (items == null) {
        return res.status(400).json({ message: "You cart is empty." });
    }

    //Build an array of values
    let values = [];
    //One row per product in the cart
    for (let i = 0; i < items.length; i++) {
        values.push([userId, items[i].id, items[i].name, items[i].price]);
    }
    let sql = "INSERT INTO orders (user_id, product_id, product_name, price) VALUES ?"
    db.query(sql, [values], function (error, result) {

        if (error) {
            console.log(error);
            return res.status(500).json({ message: "Checkout failed." });
        }
        res.json({ message: "Order placed successfully!" });
    });
});

//*******************
//7. START THE SERVER
//******************* 
app.listen(3000, function () {
    console.log("Server running at http://localhost:3000");
});