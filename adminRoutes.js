const express = require('express');
const router = express.Router();
const db = require('../config/db');

// DASHBOARD
router.get('/dashboard', (req, res) => {

  db.query("SELECT COUNT(*) AS users FROM users", (err, users) => {
    db.query("SELECT COUNT(*) AS jobs FROM jobs", (err, jobs) => {
      db.query("SELECT COUNT(*) AS applications FROM applications", (err, apps) => {

        res.render('dashboard', {
          user: { name: "Admin" },
          users: users[0].users,
          jobs: jobs[0].jobs,
          applications: apps[0].applications
        });

      });
    });
  });

});

module.exports = router;