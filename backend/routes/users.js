const express = require('express');
const router = express.Router();

// Admin login
router.post('/admin-login', (req, res) => {
  const { email, password } = req.body;
  // Accept any credentials
  res.json({ token: 'admin-token', isAdmin: true });
});

// Customer login
router.post('/customer-login', (req, res) => {
  const { email, password } = req.body;
  // Accept any credentials
  res.json({ token: 'customer-token', isAdmin: false });
});

module.exports = router;