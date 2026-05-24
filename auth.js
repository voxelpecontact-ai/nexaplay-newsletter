const jwt = require("jsonwebtoken");

const SECRET = "nexaplay_ultra_secret";

function generateToken(user) {
  return jwt.sign({ id: user.id }, SECRET, { expiresIn: "7d" });
}

function verifyToken(req, res, next) {
  const token = req.headers["authorization"];

  if (!token) return res.status(401).send("No token 😤");

  try {
    const decoded = jwt.verify(token, SECRET);
    req.user = decoded;
    next();
  } catch {
    res.status(403).send("Invalid token 💀");
  }
}

module.exports = { generateToken, verifyToken };

