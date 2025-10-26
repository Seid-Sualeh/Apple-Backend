// const express = require("express");
// const app = express();
// const mysql = require("mysql2");
// const cors = require("cors");
// require("dotenv").config();

// // Middleware

// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));
// app.use(cors()); // Enable CORS for all routes

// const connection = mysql.createConnection({
//   host: process.env.dbHost,
//   user: process.env.dbUser,
//   password: process.env.dbUserPassword,
//   database: process.env.dbDatabase,
// });

// //connect to mysql database
// connection.connect((err) => {
//   if (err) {
//     console.log("Error connecting to the database:", err);
//     return;
//   }
//   console.log("Connected to the MySQL database.");
// });


// // //create a table
// // app.get("/install", (req, res) => {
// //   //products table
// //   let createProducts = `CREATE TABLE IF NOT EXISTS products (
// //     product_id INT AUTO_INCREMENT PRIMARY KEY,
// //     product_url VARCHAR(255) NOT NULL,
// //     product_name VARCHAR(100) NOT NULL
// //   )`;

// //   //product description table
// //   let createProductDescription = `CREATE TABLE IF NOT EXISTS productDescription (
// //     description_id INT auto_increment PRIMARY KEY,
// //     product_id INT NOT NULL,
// //     product_brief_description TEXT NOT NULL,
// //     product_description TEXT NOT NULL,
// //     product_img VARCHAR(255) NOT NULL,
// //     product_link VARCHAR(255) NOT NULL,
// //     FOREIGN KEY (product_id) REFERENCES products(product_id)
// //   )`;

// //   //product price table
// //   let createProductPrice = `CREATE TABLE IF NOT EXISTS ProductPrice (
// //     price_id INT AUTO_INCREMENT PRIMARY KEY,
// //     product_id INT NOT NULL,
// //     starting_price varchar(255) NOT NULL,
// //     price_range varchar(255) NOT NULL,
// //     FOREIGN KEY (product_id) REFERENCES products(product_id)
// //   )`;

// //   //user table
// //   let createUser = `CREATE TABLE IF NOT EXISTS User (
// //     user_id INT AUTO_INCREMENT PRIMARY KEY,
// //      product_id INT NOT NULL,
// //     user_name VARCHAR(100) NOT NULL,
// //     user_email VARCHAR(100) NOT NULL,
// //     user_password VARCHAR(100) NOT NULL

// //   )`;

// //   //product_order table
// //   let createProductOrder = `CREATE TABLE IF NOT EXISTS ProductOrder (
// //   order_id INT AUTO_INCREMENT PRIMARY KEY,
// //   product_id INT NOT NULL,
// //   user_id INT NOT NULL,
// //   FOREIGN KEY (product_id) REFERENCES products(product_id),
// //   FOREIGN KEY (user_id) REFERENCES User(user_id)

// // )`;

// //   connection.query(createProducts, (err, results) => {
// //     if (err) console.log("Error creating products table:", err);
// //     else console.log("Products table created successfully.");

// //     connection.query(createProductDescription, (err, results) => {
// //       if (err) console.log("Error creating products table:", err);
// //       else console.log("product description table created successfully.");
// //     });
// //     connection.query(createProductPrice, (err, results) => {
// //       if (err) console.log("Error creating products table:", err);
// //       else console.log("Product Price table created successfully.");
// //     });
// //     connection.query(createUser, (err, results) => {
// //       if (err) console.log("Error creating products table:", err);
// //       else console.log("User table created successfully.");
// //       connection.query(createProductOrder, (err, results) => {
// //         if (err) console.log("Error creating products table:", err);
// //         else console.log("Product Order table created successfully.");
// //       });
// //     });
// //   });

// //   res.send(
// //     "<h1>✅ Tables created successfully. Check your database for details.</h1>"
// //   );
// // });

// // app.post("/addiphone",  (req, res) => {
// //   const {
// //     product_url,
// //     product_name,
// //     product_brief_description,
// //     product_description,
// //     product_img,
// //     product_link,
// //     starting_price,
// //     price_range,
// //     user_name,
// //     user_email,
// //     user_password,
// //   } = req.body;

// //   // 1. Insert Product
// //   const insertproduct = "INSERT INTO products (product_url, product_name) VALUES (?, ?)";
// //   connection.query(insertproduct,

// //     [product_url, product_name],
// //     (err, productResult) => {
// //       if (err) res.status(500).send("Error inserting product");

// //       const product_id = productResult.insertId;

// //       // 2. Insert Product Description
// //       const insertDescripition = "INSERT INTO productDescription (product_id, product_brief_description, product_description, product_img, product_link) VALUES (?, ?, ?, ?, ?)";
// //       connection.query( insertDescripition,

// //         [
// //           product_id,
// //           product_brief_description,
// //           product_description,
// //           product_img,
// //           product_link,
// //         ],
// //         (err) => {
// //           if (err) res.status(500).send("Error inserting description");

// //           // 3. Insert Product Price
// //           connection.query(
// //             "INSERT INTO ProductPrice (product_id, starting_price, price_range) VALUES (?, ?, ?)",
// //             [product_id, starting_price, price_range],
// //             (err) => {
// //               if (err) res.status(500).send("Error inserting price");

// //               // 4. Insert User
// //               connection.query(
// //                 "INSERT INTO User (product_id, user_name, user_email, user_password) VALUES (?, ?, ?, ?)",
// //                 [product_id, user_name, user_email, user_password],

// //                 (err, userResult) => {
// //                   if (err) res.status(500).send("Error inserting user");

// //                   const user_id = userResult.insertId;

// //                   // 5. Insert Product Order
// //                   connection.query(
// //                     "INSERT INTO ProductOrder (product_id, user_id) VALUES (?, ?)",
// //                     [product_id, user_id],
// //                     (err) => {
// //                       if (err) res.status(500).send("Error inserting order");
// //                     }
// //                   );
// //                 }
// //               );
// //             }
// //           );
// //         }
// //       );
// //     }
// //   );
// //   res.send("<h1>✅Product and related data added successfully!</h1");
// // });

// app.get("/iphones", (req, res) => {
//   connection.query(
//     "SELECT * FROM Products JOIN ProductDescription JOIN ProductPrice ON Products.product_id = ProductDescription.product_id AND Products.product_id = ProductPrice.product_id",
//     (err, rows, fields) => {
//       // console.log(rows);
//       let iphones = { products: rows };
//       // iphones.products = rows;
//       // console.log(iphones);
//       var stringIphones = JSON.stringify(iphones);
//       // console.log(stringIphones);
//       if (!err) res.end(stringIphones);
//       else console.log(err);
//     }
//   );
// });

// // Single Iphone product
// app.get("/iphones/:id", (req, res) => {
//   const phoneId = req.params.id;
//   const query = `
//     SELECT * FROM Products
//     JOIN ProductDescription ON Products.product_id = ProductDescription.product_id
//     JOIN ProductPrice ON Products.product_id = ProductPrice.product_id
//     WHERE Products.product_id = ?
//   `;

//   connection.query(query, [phoneId], (err, rows) => {
//     if (err) {
//       console.error("Database error:", err);
//       res.status(500).send("Internal Server Error");
//     } else if (rows.length === 0) {
//       res.status(404).send("Product not found");
//     } else {
//       const phone = rows[0];
//       res.json(phone);
//     }
//   });
// });


// // Start the server
// app.listen(5555, () => {
//   console.log("Server is running on port 5555");
// });








const express = require("express");
const app = express();
const cors = require("cors");
const iphones = require("./mockData"); // import mock data

// Middleware
app.use(express.json());
app.use(cors());

// ✅ Get all iPhones
app.get("/iphones", (req, res) => {
  res.json({ products: iphones });
});

// ✅ Get a single iPhone by ID
app.get("/iphones/:id", (req, res) => {
  const phoneId = parseInt(req.params.id);
  const phone = iphones.find((p) => p.product_id === phoneId);

  if (!phone) {
    return res.status(404).send("Product not found");
  }

  res.json(phone);
});

// ✅ Start the server
app.listen(5555, () => {
  console.log("Mock API server running on port 5555");
});

