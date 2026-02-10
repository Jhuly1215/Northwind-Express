// Customers service
const { query } = require("../config/db");
const { getPagination, buildPaginationMeta } = require("../utils/pagination");

async function listCustomers(qs) {
    const { page, limit, offset } = getPagination(qs);

    const totalRows = await query("SELECT COUNT(*) AS total FROM customers");
    const total = totalRows[0].total;

    const data = await query(
        `SELECT id, first_name AS firstName, last_name AS lastName, company, email_address AS email,
            business_phone AS businessPhone, city, country_region AS country
     FROM customers
     ORDER BY id DESC
     LIMIT ? OFFSET ?`,
        [limit, offset]
    );

    return { data, pagination: buildPaginationMeta(total, page, limit) };
}

async function getCustomer(id) {
    const rows = await query(
        `SELECT id, first_name AS firstName, last_name AS lastName, company, email_address AS email,
            business_phone AS businessPhone, home_phone AS homePhone, mobile_phone AS mobilePhone,
            city, state_province AS stateProvince, zip_postal_code AS zipPostalCode,
            country_region AS country
     FROM customers WHERE id = ?`,
        [id]
    );
    return rows[0] || null;
}

async function createCustomer(dto) {
    const result = await query(
        `INSERT INTO customers (first_name, last_name, company, email_address, business_phone, city, country_region)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
            dto.first_name,
            dto.last_name,
            dto.company || null,
            dto.email_address || null,
            dto.business_phone || null,
            dto.city || null,
            dto.country_region || null,
        ]
    );
    return getCustomer(result.insertId);
}

async function updateCustomer(id, dto) {
    await query(
        `UPDATE customers
     SET first_name=?, last_name=?, company=?, email_address=?, business_phone=?, city=?, country_region=?
     WHERE id=?`,
        [
            dto.first_name ?? null,
            dto.last_name ?? null,
            dto.company ?? null,
            dto.email_address ?? null,
            dto.business_phone ?? null,
            dto.city ?? null,
            dto.country_region ?? null,
            id,
        ]
    );
    return getCustomer(id);
}

async function deleteCustomer(id) {
    await query("DELETE FROM customers WHERE id = ?", [id]);
    return true;
}

module.exports = { listCustomers, getCustomer, createCustomer, updateCustomer, deleteCustomer };
