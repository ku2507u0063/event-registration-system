const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Server is working ✅");
});

app.post("/register", (req, res) => {
    console.log("Received:", req.body);

    res.json({
        message: "✅ Registration Successful!"
    });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});