// Employees DTO
const { body, param } = require("express-validator");

const employeeIdParam = [param("id").isInt({ min: 1 })];

const employeeCreateRules = [
    body("first_name").isString().notEmpty(),
    body("last_name").isString().notEmpty(),
    body("email_address").optional().isEmail(),
    body("job_title").optional().isString(),
    body("business_phone").optional().isString(),
    body("city").optional().isString(),
    body("country_region").optional().isString(),
];

const employeeUpdateRules = [
    ...employeeIdParam,
    ...employeeCreateRules.map((r) => r.optional({ nullable: true })),
];

module.exports = { employeeIdParam, employeeCreateRules, employeeUpdateRules };
