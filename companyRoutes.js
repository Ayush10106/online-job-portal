const express = require('express');
const router = express.Router();
const db = require('../config/db');

// LOGIN
router.post('/login', (req, res) => {
  const { email, password } = req.body;

  db.query(
    "SELECT * FROM companies WHERE email=? AND password=?",
    [email, password],
    (err, result) => {
      if (result.length > 0) {
        req.session.company = result[0];
        res.send("Company Dashboard");
      } else {
        res.send("Invalid Login");
      }
    }
  );
});

// POST JOB
router.post('/post-job', (req, res) => {
  const { title, description, location, salary } = req.body;

  db.query(
    "INSERT INTO jobs (title,description,location,salary,company_id) VALUES (?,?,?,?,?)",
    [title, description, location, salary, 1],
    () => res.send("Job Posted")
  );
});

module.exports = router;