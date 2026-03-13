const express = require("express");
const router = express.Router();
const db = require("../db");

/* REGISTER */
router.post("/register", (req, res) => {
  const { username, password, role, email, contact } = req.body;

  // validations
  if (!username || username.trim() === "") {
    return res.status(400).send("Username cannot be empty");
  }

  if (!password || password.trim() === "") {
    return res.status(400).send("Password cannot be empty");
  }

  if (!email || email.trim() === "") {
    return res.status(400).send("Email cannot be empty");
  }

  if (!contact || contact.trim() === "") {
    return res.status(400).send("Contact number cannot be empty");
  }

  // insert query
  const sql =
    "INSERT INTO users (username, password, role, email, contact) VALUES (?,?,?,?,?)";

  db.query(sql, [username, password, role, email, contact], err => {
    if (err) {
      console.log(err);
      return res.status(500).send("Registration Failed");
    }
    res.send("Registration Successful");
  });
});

/* LOGIN */
router.post("/login", (req, res) => {
  const { username, password } = req.body;

  // validations
  if (!username || username.trim() === "") {
    return res.status(400).send("Username cannot be empty");
  }

  if (!password || password.trim() === "") {
    return res.status(400).send("Password cannot be empty");
  }

  const sql = "SELECT * FROM users WHERE username=? AND password=?";
  db.query(sql, [username, password], (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).send("DB Error");
    }

    if (result.length > 0) {
      res.json({
        message: "Login Successful",
        role: result[0].role
      });
    } else {
      return res.status(401).send("Invalid username or password");
    }
  });
});

module.exports = router;
