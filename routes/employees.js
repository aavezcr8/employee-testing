const express = require("express");
const router = express.Router();
const db = require("../db");

/* Add Employee */
router.post("/add", (req, res) => {
  const { name, department, salary } = req.body;
  const sql = "INSERT INTO employees VALUES (NULL,?,?,?)";

  db.query(sql, [name, department, salary], err => {
    if (err) throw err;
    res.send("Employee Added");
  });
});

/* View Employees */
router.get("/", (req, res) => {
  db.query("SELECT * FROM employees", (err, result) => {
    if (err) throw err;
    res.send(result);
  });
});
/* UPDATE Employee */
router.put("/update/:id", (req, res) => {
  const { name, department, salary } = req.body;
  const sql = "UPDATE employees SET name=?, department=?, salary=? WHERE id=?";

  db.query(sql, [name, department, salary, req.params.id], err => {
    if (err) throw err;
    res.send("Employee Updated");
  });
});

/* DELETE Employee */
router.delete("/delete/:id", (req, res) => {
  const sql = "DELETE FROM employees WHERE id=?";
  db.query(sql, [req.params.id], err => {
    if (err) throw err;
    res.send("Employee Deleted");
  });
});

module.exports = router;
