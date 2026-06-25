const User = require("../models/User");
const jwt = require("jsonwebtoken");

const generateToken = (user) => {
  const payload = { userId: user._id, role: user.role };
  return jwt.sign(payload, process.env.JWT_SECRET || "secret", {
    expiresIn: "7d",
  });
};

// ── REGISTER ──────────────────────────────────────────────────────────────────
exports.register = async (req, res) => {
  try {
    const { phone, name, role, password } = req.body;

    if (!phone || !name || !role || !password)
      return res.status(400).json({ msg: "All fields are required" });

    if (password.length < 6)
      return res
        .status(400)
        .json({ msg: "Password must be at least 6 characters" });

    const existing = await User.findOne({ phone });
    if (existing)
      return res
        .status(400)
        .json({ msg: "Phone number already registered. Please login." });

    const user = await User.create({
      phone,
      name,
      role,
      password,
      is_verified: true,
    });

    const token = generateToken(user);
    res.status(201).json({ msg: "Registered successfully", token, user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

// ── LOGIN ─────────────────────────────────────────────────────────────────────
exports.login = async (req, res) => {
  try {
    const { phone, password } = req.body;

    if (!phone || !password)
      return res.status(400).json({ msg: "Phone and password are required" });

    const user = await User.findOne({ phone });
    if (!user)
      return res
        .status(400)
        .json({ msg: "No account found with this phone number" });

    const isMatch = await user.matchPassword(password);
    if (!isMatch)
      return res.status(400).json({ msg: "Incorrect password" });

    const token = generateToken(user);
    res.json({ msg: "Login successful", token, user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

// ── FORGOT PASSWORD ───────────────────────────────────────────────────────────
exports.forgotPassword = async (req, res) => {
  try {
    const { phone, newPassword } = req.body;

    if (!phone || !newPassword)
      return res
        .status(400)
        .json({ msg: "Phone number and new password are required" });

    if (newPassword.length < 6)
      return res
        .status(400)
        .json({ msg: "Password must be at least 6 characters" });

    const user = await User.findOne({ phone });
    if (!user)
      return res
        .status(400)
        .json({ msg: "No account found with this phone number" });

    // Update password (pre-save hook will hash it)
    user.password = newPassword;
    await user.save();

    res.json({ msg: "Password reset successfully. Please login." });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};
