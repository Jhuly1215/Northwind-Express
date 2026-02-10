// Auth service
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { query } = require("../config/db");
const { env } = require("../config/env");

async function register({ email, password, employeeId }) {
    const existing = await query("SELECT id FROM app_users WHERE email = ?", [email]);
    if (existing.length) {
        const err = new Error("Email already registered");
        err.statusCode = 409;
        throw err;
    }

    const hash = await bcrypt.hash(password, env.bcrypt.saltRounds);
    const result = await query(
        "INSERT INTO app_users (email, password_hash, employee_id) VALUES (?, ?, ?)",
        [email, hash, employeeId]
    );

    const userId = result.insertId;
    return { id: userId, email, employeeId };
}

async function login({ email, password }) {
    const rows = await query(
        "SELECT id, email, password_hash, employee_id FROM app_users WHERE email = ?",
        [email]
    );
    if (!rows.length) {
        const err = new Error("Invalid credentials");
        err.statusCode = 401;
        throw err;
    }

    const user = rows[0];
    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) {
        const err = new Error("Invalid credentials");
        err.statusCode = 401;
        throw err;
    }

    const token = jwt.sign(
        { userId: user.id, email: user.email, employeeId: user.employee_id || null },
        env.jwt.secret,
        { expiresIn: env.jwt.expiresIn }
    );

    return { token };
}

module.exports = { register, login };
