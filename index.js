const express = require("express");
const app = express();

// Root route handler
function rootHandler(req, res) {
    res.send("Hello world");
}

// Hello with name handler
function helloWithName(req, res) {
    const name = req.params.name;
    res.send(`Hello ${name}`);
}

// Add numbers handler
function add(req, res) {
    const num1 = parseInt(req.params.num1);
    const num2 = parseInt(req.params.num2);
    res.send((num1 + num2).toString());
}

// Routes
app.get("/", rootHandler);
app.get("/hello/:name", helloWithName);
app.get("/add/:num1/:num2", add);

// Start server
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
