const express = require('express');
const router = express.Router();
const db = require('../config/db');

// HOME
router.get('/', (req, res) => {
  res.render('index');
});

// REGISTER
router.post('/register', (req, res) => {
  const { name, email, password } = req.body;

  db.query(
    "INSERT INTO users (name,email,password) VALUES (?,?,?)",
    [name, email, password],
    (err) => {
      if (err) return res.send(err);
      res.send("Registered Successfully ✅");
    }
  );
});

// LOGIN
router.post('/login', (req, res) => {
  const { email, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE email=? AND password=?",
    [email, password],
    (err, result) => {
      if (result.length > 0) {
        res.send("Login Successful ✅");
      } else {
        res.send("Invalid Login ❌");
      }
    }
  );
});

module.exports = router;