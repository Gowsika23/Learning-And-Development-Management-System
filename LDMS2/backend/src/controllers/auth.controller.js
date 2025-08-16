const User = require("../models/user.model");

exports.signup = (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }

  // Check if email already exists
  User.findByEmail(email, (err, results) => {
    if (err) return res.status(500).json({ message: "Database error" });

    if (results.length > 0) {
      return res.status(400).json({ message: "Email already registered" });
    }

    // Insert new user
    User.create(name, email, password, (err, result) => {
      if (err) return res.status(500).json({ message: "Database error" });

      res.status(201).json({
        message: "User registered successfully",
        user: { id: result.insertId, name, email },
      });
    });
  });
};
