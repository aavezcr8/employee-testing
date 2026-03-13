const express = require("express");
const router = express.Router();
const db = require("../db");

/* Assign Task (Admin) */
router.post("/assign", (req, res) => {
  const { employee_name, task } = req.body;
  db.query(
    "INSERT INTO tasks (employee_name, task) VALUES (?,?)",
    [employee_name, task],
    err => {
      if (err) throw err;
      res.send("Task Assigned");
    }
  );
});

/* View Tasks (User/Admin) */
router.get("/:name", (req, res) => {
  db.query(
    "SELECT * FROM tasks WHERE employee_name=?",
    [req.params.name],
    (err, result) => {
      if (err) throw err;
      res.json(result);
    }
  );
});
/* Mark Task as Completed */
router.put("/complete/:id", (req, res) => {
  const sql = "UPDATE tasks SET status='Completed' WHERE id=?";
  db.query(sql, [req.params.id], err => {
    if (err) throw err;
    res.send("Task Completed");
  });
});

module.exports = router;
