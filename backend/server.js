require("dotenv").config();
const express = require("express");
const cors = require("cors");
const sqlite3 = require("sqlite3").verbose();
const chatRoutes = require("./routes/chat.routes.js");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/chat", chatRoutes);

const db = new sqlite3.Database("./appointments.db");

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS appointments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      patientName TEXT,
      doctorName TEXT,
      appointmentDate TEXT,
      appointmentTime TEXT,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
});

app.get("/", (req, res) => {
  res.send("LAN Appointment Server Running");
});

app.get("/appointments", (req, res) => {
  db.all(
    "SELECT * FROM appointments ORDER BY id DESC",
    [],
    (err, rows) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json(rows);
    }
  );
});

app.post("/appointments", (req, res) => {
  const { patientName, doctorName, appointmentDate, appointmentTime } = req.body;

  db.get(
    "SELECT id FROM appointments WHERE doctorName = ? AND appointmentDate = ? AND appointmentTime = ?",
    [doctorName, appointmentDate, appointmentTime],
    (err, row) => {
      if (err) {
        return res.status(500).json(err);
      }
      if (row) {
        return res.status(400).json({ error: "Slot already booked for this doctor, date and time." });
      }

      db.run(
        `
          INSERT INTO appointments
          (patientName, doctorName, appointmentDate, appointmentTime)
          VALUES (?, ?, ?, ?)
        `,
        [patientName, doctorName, appointmentDate, appointmentTime],
        function (err) {
          if (err) {
            return res.status(500).json(err);
          }

          res.json({
            success: true,
            id: this.lastID
          });
        }
      );
    }
  );
});

app.put("/appointments/:id", (req, res) => {
  const { id } = req.params;
  const { patientName, doctorName, appointmentDate, appointmentTime } = req.body;

  db.run(
    `
      UPDATE appointments
      SET patientName = ?, doctorName = ?, appointmentDate = ?, appointmentTime = ?
      WHERE id = ?
    `,
    [patientName, doctorName, appointmentDate, appointmentTime, id],
    function (err) {
      if (err) {
        return res.status(500).json(err);
      }
      res.json({ success: true, changes: this.changes });
    }
  );
});

app.delete("/appointments/:id", (req, res) => {
  const { id } = req.params;

  db.run(
    "DELETE FROM appointments WHERE id = ?",
    [id],
    function (err) {
      if (err) {
        return res.status(500).json(err);
      }
      res.json({ success: true, changes: this.changes });
    }
  );
});

app.listen(5000, "0.0.0.0", () => {
  console.log("Server running on port 5000");
});