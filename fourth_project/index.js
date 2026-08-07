const express = require("express");
const path = require("path");
const products = require("./data/product");

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "view"));

// READ
app.get("/products", (req, res) => {
    res.render("home", { products });
});

// CREATE PAGE
app.get("/products/add", (req, res) => {
    res.render("users");
});

// CREATE
app.post("/products/add", (req, res) => {
    const { name, image, price, desc } = req.body;

    products.push({
        id: products.length + 1,
        name,
        image,
        price,
        desc,
    });

    res.redirect("/products");
});

// EDIT PAGE
app.get("/products/edit/:id", (req, res) => {
    const product = products.find((p) => p.id == req.params.id);
    res.render("edit", { product });
});

// UPDATE
app.post("/products/edit/:id", (req, res) => {
    const { name, image, price, desc } = req.body;

    const product = products.find((p) => p.id == req.params.id);

    product.name = name;
    product.image = image;
    product.price = price;
    product.desc = desc;

    res.redirect("/products");
});

// DELETE
app.get("/products/delete/:id", (req, res) => {
    const index = products.findIndex((p) => p.id == req.params.id);

    if (index !== -1) {
        products.splice(index, 1);
    }

    res.redirect("/products");
});

app.listen(3000, () => {
    console.log("Server Started on http://localhost:3000");
});