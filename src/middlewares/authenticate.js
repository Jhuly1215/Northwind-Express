// Authentication middleware
const jwt = require("jsonwebtoken");
const { env } = require("../config/env");

function authenticate(req, res, next) {
    const header = req.headers.authorization || "";
    const [type, token] = header.split(" ");

    if (type !== "Bearer" || !token) {
        return res.status(401).json({ message: "Missing or invalid Authorization header" });
    }

    try {
        const payload = jwt.verify(token, env.jwt.secret);
        req.user = payload; // { userId, email, employeeId }
        next();
    } catch {
        return res.status(401).json({ message: "Invalid or expired token" });
    }
}

module.exports = { authenticate };
