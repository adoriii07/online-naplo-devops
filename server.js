
const express = require("express");
const path = require("path");
const sqlite3 = require("sqlite3").verbose();

const app = express();
const PORT = process.env.PORT || 3000;
const DB_PATH = process.env.DB_PATH || "./notes.db";

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const db = new sqlite3.Database(DB_PATH, (err) => {
  if (err) {
    console.error(err.message);
  } else {
    console.log("SQLite adatbázis csatlakoztatva.");
  }
});

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS notes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT,
      category TEXT,
      content TEXT,
      date TEXT
    )
  `);
});

function validateNote(req, res, next) {
  const { title, category, content } = req.body || {};

  if (![title, category, content].every(
    value => typeof value === "string" && value.trim()
  )) {
    return res.status(400).json({
      error: "Minden mező kitöltése kötelező."
    });
  }

  next();
}

app.get("/health", (req, res) => {
  db.get("SELECT 1 FROM notes LIMIT 1", (err) => {
    if (err) {
      return res.status(503).json({ status: "error" });
    }
    res.json({ status: "ok" });
  });
});

app.get("/api/notes", (req, res) => {
  db.all("SELECT * FROM notes ORDER BY id DESC", [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: "Adatbázishiba." });
    }
    res.json(rows);
  });
});

app.post("/api/notes", validateNote, (req, res) => {
  const { title, category, content } = req.body;
  const date = new Date().toLocaleString();

  db.run(
    "INSERT INTO notes (title, category, content, date) VALUES (?, ?, ?, ?)",
    [title, category, content, date],
    function (err) {
      if (err) {
        return res.status(500).json({ error: "Adatbázishiba." });
      }

      res.status(201).json({
        id: this.lastID,
        title,
        category,
        content,
        date
      });
    }
  );
});

app.put("/api/notes/:id", validateNote, (req, res) => {
  const { title, category, content } = req.body;

  db.run(
    "UPDATE notes SET title = ?, category = ?, content = ? WHERE id = ?",
    [title, category, content, req.params.id],
    function (err) {
      if (err) {
        return res.status(500).json({ error: "Adatbázishiba." });
      }

      if (this.changes === 0) {
        return res.status(404).json({ error: "A jegyzet nem található." });
      }

      res.json({ success: true });
    }
  );
});

app.delete("/api/notes/:id", (req, res) => {
  db.run(
    "DELETE FROM notes WHERE id = ?",
    [req.params.id],
    function (err) {
      if (err) {
        return res.status(500).json({ error: "Adatbázishiba." });
      }

      if (this.changes === 0) {
        return res.status(404).json({ error: "A jegyzet nem található." });
      }

      res.json({ success: true });
    }
  );
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Szerver fut: http://localhost:${PORT}`);
  });
}

module.exports = { app, db };
