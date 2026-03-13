const express = require("express");
const router = express.Router();
const db = require("../db");

/* Mark Attendance */
router.post("/mark", (req, res) => {
  const { employee_name, status } = req.body;
  db.query(
    "INSERT INTO attendance (employee_name, date, status) VALUES (?,CURDATE(),?)",
    [employee_name, status],
    err => {
      if (err) throw err;
      res.send("Attendance Marked");
    }
  );
});

/* View Attendance */
router.get("/:name", (req, res) => {
  db.query(
    "SELECT * FROM attendance WHERE employee_name=?",
    [req.params.name],
    (err, result) => {
      if (err) throw err;
      res.json(result);
    }
  );
});

module.exports = router;
