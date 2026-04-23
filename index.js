const express = require("express");
const db = require("./db");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors({
  origin: "*"
}));

// ===== ROUTES =====

app.get("/lessons", (req, res) => {
  db.all("SELECT * FROM lessons", (err, rows) => {
    res.json(rows);
  });
});

app.get("/today", (req, res) => {
  db.get("SELECT * FROM lessons LIMIT 1", (err, row) => {
    res.json(row);
  });
});

app.get("/next/:id", (req, res) => {
  const id = req.params.id;

  db.get(
    "SELECT * FROM lessons WHERE id > ? LIMIT 1",
    [id],
    (err, row) => {
      res.json(row);
    }
  );
});

// 👉 FIX BACK
app.get("/lesson/:id", (req, res) => {
  const id = req.params.id;

  db.get("SELECT * FROM lessons WHERE id = ?", [id], (err, row) => {
    res.json(row);
  });
});

// 👉 HIỂN THỊ HTML
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// ===== LISTEN CUỐI =====
app.listen(3000, () => {
  console.log("Server chạy tại http://localhost:3000");
});