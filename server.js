const express = require("express");
const fs = require("fs");

const app = express();
app.use(express.json());
app.use(express.static("public"));

const FILE = "data.json";

// ambil data
app.get("/data/:user", (req, res) => {
    let db = JSON.parse(fs.readFileSync(FILE));
    res.json(db[req.params.user] || []);
});

// tambah data
app.post("/data/:user", (req, res) => {
    let db = JSON.parse(fs.readFileSync(FILE));

    if (!db[req.params.user]) {
        db[req.params.user] = [];
    }

    db[req.params.user].push(req.body);

    fs.writeFileSync(FILE, JSON.stringify(db, null, 2));
    res.json({ status: "ok" });
});

// hapus 1 data
app.delete("/data/:user/:index", (req, res) => {
    let db = JSON.parse(fs.readFileSync(FILE));
    db[req.params.user].splice(req.params.index, 1);

    fs.writeFileSync(FILE, JSON.stringify(db, null, 2));
    res.json({ status: "deleted" });
});

// hapus semua
app.delete("/data/:user", (req, res) => {
    let db = JSON.parse(fs.readFileSync(FILE));
    db[req.params.user] = [];

    fs.writeFileSync(FILE, JSON.stringify(db, null, 2));
    res.json({ status: "cleared" });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
    console.log("Server jalan di port " + PORT);
});