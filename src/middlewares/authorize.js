// Authorization middleware
const { query } = require("../config/db");

function authorize(requiredPrivilegeName) {
    return async (req, res, next) => {
        const employeeId = req.user?.employeeId;
        if (!employeeId) return res.status(403).json({ message: "No employee privileges assigned" });

        const rows = await query(
            `SELECT p.privilege_name
       FROM employee_privileges ep
       JOIN privileges p ON p.id = ep.privilege_id
       WHERE ep.employee_id = ?`,
            [employeeId]
        );

        const set = new Set(rows.map((r) => r.privilege_name));
        if (!set.has(requiredPrivilegeName)) {
            return res.status(403).json({ message: "Forbidden" });
        }
        next();
    };
}

module.exports = { authorize };
