const express = require("express");
const router = express.Router();
const db = require("../db");

/* ADD SALARY (ADMIN) */
router.post("/add", (req, res) => {
  const { employee_name, month, amount } = req.body;

  const sql = "INSERT INTO salary (employee_name, month, amount) VALUES (?,?,?)";
  db.query(sql, [employee_name, month, amount], err => {
    if (err) {
      console.log(err);
      return res.status(500).send("DB Error");
    }
    res.send("Salary Added Successfully");
  });
});

/* VIEW SALARY (USER) */
router.get("/:name", (req, res) => {
  db.query(
    "SELECT * FROM salary WHERE employee_name=?",
    [req.params.name],
    (err, result) => {
      if (err) throw err;
      res.json(result);
    }
  );
});

module.exports = router;
