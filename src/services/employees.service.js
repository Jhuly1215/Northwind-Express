// Employees service
const { query } = require("../config/db");
const { getPagination, buildPaginationMeta } = require("../utils/pagination");

async function listEmployees(qs) {
    const { page, limit, offset } = getPagination(qs);

    const totalRows = await query("SELECT COUNT(*) AS total FROM employees");
    const total = totalRows[0].total;

    const data = await query(
        `SELECT id, first_name AS firstName, last_name AS lastName, email_address AS email,
            job_title AS jobTitle, business_phone AS businessPhone, city, country_region AS country
     FROM employees
     ORDER BY id DESC
     LIMIT ? OFFSET ?`,
        [limit, offset]
    );

    return { data, pagination: buildPaginationMeta(total, page, limit) };
}

async function getEmployee(id) {
    const rows = await query(
        `SELECT id, first_name AS firstName, last_name AS lastName, email_address AS email,
            job_title AS jobTitle, business_phone AS businessPhone, home_phone AS homePhone,
            mobile_phone AS mobilePhone, city, state_province AS stateProvince,
            zip_postal_code AS zipPostalCode, country_region AS country
     FROM employees WHERE id = ?`,
        [id]
    );
    return rows[0] || null;
}

async function createEmployee(dto) {
    const result = await query(
        `INSERT INTO employees (first_name, last_name, email_address, job_title, business_phone, city, country_region)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
            dto.first_name,
            dto.last_name,
            dto.email_address || null,
            dto.job_title || null,
            dto.business_phone || null,
            dto.city || null,
            dto.country_region || null,
        ]
    );
    return getEmployee(result.insertId);
}

async function updateEmployee(id, dto) {
    await query(
        `UPDATE employees
     SET first_name=?, last_name=?, email_address=?, job_title=?, business_phone=?, city=?, country_region=?
     WHERE id=?`,
        [
            dto.first_name ?? null,
            dto.last_name ?? null,
            dto.email_address ?? null,
            dto.job_title ?? null,
            dto.business_phone ?? null,
            dto.city ?? null,
            dto.country_region ?? null,
            id,
        ]
    );
    return getEmployee(id);
}

async function deleteEmployee(id) {
    await query("DELETE FROM employees WHERE id = ?", [id]);
    return true;
}

module.exports = { listEmployees, getEmployee, createEmployee, updateEmployee, deleteEmployee };
