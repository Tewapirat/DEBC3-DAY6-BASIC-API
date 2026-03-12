const express = require("express");
const bodyParser = require("body-parser");
const mysql = require("mysql2");
const dotenv = require('dotenv')
const app = express();

dotenv.config();
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,

});
console.log("DB Connected")



app.use(bodyParser.json());

// GET ALL
app.get('/products', (req, res) => {
  const sql = "SELECT * FROM products";
  db.query(sql, (err, result) => {
    if (err) {
      res.status(500).json({
        message: "Error occurred while retriveving products",
        error: err,
      })
    } else {
      res.status(200).json(result)
    }
  })
})

// GET ById
app.get('/products/:id', (req, res) => {
  const id = Number(req.params.id)
  const sql = "SELECT * FROM products WHERE id = ?"
  db.query(sql, [id], (err, result) => {
    if (err) {
      res.status(500).json({
        message: "Error occurred while retriveving products",
        error: err,
      })
    } else {
      if (result.length === 0) {
        res.status(404).json({
          message: "Product not found"
        })
      } else {
        res.status(200).json({
          message: `Product id ${id} retrieved successfully. `,
          data: result
        })
      }
    }
  })
})

// CREATE Product
app.post('/products', (req, res) => {
  const product = req.body
  const sql = "INSERT INTO products (name, price, discount, review_count, image_url) VALUES (?,?,?,?,?)"
  db.query(sql, [product.name, product.price, product.discount, product.review_count, product.image_url], (err, result) => {
    if (err) {
      res.status(500).json({
        message: "Error occurred while retriveving products.",
        error: err,
      })
    } else {
      res.status(201).json({
        message: "Product created successfully.",
        data: product
      })
    }

  })
})

// UPDATE Product
app.put('/products/:id', (req, res) => {
  const id = Number(req.params.id)
  const product = req.body
  const sql = "UPDATE products SET name = ?, price = ?, discount = ?, review_count = ?, image_url = ? WHERE id = ?"
  db.query(sql, [product.name, product.price, product.discount, product.review_count, product.image_url, id], (err, result) => {
    if (err) {
      res.status(500).json({
        message: "Error occurred while retriveving products",
        error: err,
      })
    } else {
      res.status(200).json({
        message: "Priduct updated successfully.",
        data: product
      })
    }
  })
})

// DELETE Prodcut
app.delete('/products/:id', (req, res) => {
  const id = Number(req.params.id)
  const sql = "DELETE FROM products WHERE id = ?"
  db.query(sql, [id], (err, result) => {
    if (err) {
      res.status(500).json({
        message: "Error occurred while retriveving products",
        error: err,
      })
    } else {
      res.status(204).json({
        message: `Priduct id ${id} is deleted successfully. `
      })
    }
  })
})

// SEARCH Product
app.get('/products/search/:keyword', (req, res) => {
  const keyword = req.params.keyword
  const sql = "SELECT * FROM products WHERE name LIKE ? "
  db.query(sql, [`%${keyword}%`], (err, result) => {
    if (err) {
      res.status(500).json({
        message: "Error occurred while retriveving products",
        error: err,
      })
    } else {
      res.status(200).json({
        data: result
      })
    }
  })
})

app.listen(4000, () => {
  console.log("App listening on port 4000!");
});
