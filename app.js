const express = require("express");
const axios = require("axios");

const app = express();
app.set("view engine", "ejs");

// halaman utama
app.get("/", async (req, res) => {
    try {
        const response = await axios.get("https://official-joke-api.appspot.com/random_joke");
        const joke = response.data;

        res.render("index", { joke });
    } catch (error) {
        res.send("Error mengambil joke");
    }
});

app.listen(3000, () => {
    console.log("Server jalan di http://localhost:3000");
});