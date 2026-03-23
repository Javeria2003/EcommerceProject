const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");

const ADMIN = {
  email: "javeriajolly03@gmail.com",
  password: "Al-Ghaffar#99",
  isAdmin: true
};

router.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (email === ADMIN.email && password === ADMIN.password) {
    const token = jwt.sign(
      { email: ADMIN.email, isAdmin: true },
      "secret",
      { expiresIn: "1h" }
    );
    return res.json({ token, isAdmin: true });
  }

  res.status(401).json({ message: "Invalid admin credentials" });
});

module.exports = router;