// Users service
const { query } = require("../config/db");
const { getPagination, buildPaginationMeta } = require("../utils/pagination");

async function listUsers(qs) {
    const { page, limit, offset } = getPagination(qs);

    const totalRows = await query("SELECT COUNT(*) AS total FROM app_users");
    const total = totalRows[0].total;

    const data = await query(
        "SELECT id, email, employee_id AS employeeId, created_at AS createdAt FROM app_users ORDER BY id DESC LIMIT ? OFFSET ?",
        [limit, offset]
    );

    return { data, pagination: buildPaginationMeta(total, page, limit) };
}

async function getUser(id) {
    const rows = await query(
        "SELECT id, email, employee_id AS employeeId, created_at AS createdAt FROM app_users WHERE id = ?",
        [id]
    );
    return rows[0] || null;
}

async function updateUser(id, { employeeId }) {
    await query("UPDATE app_users SET employee_id = ? WHERE id = ?", [employeeId ?? null, id]);
    return getUser(id);
}

async function deleteUser(id) {
    await query("DELETE FROM app_users WHERE id = ?", [id]);
    return true;
}

module.exports = { listUsers, getUser, updateUser, deleteUser };
