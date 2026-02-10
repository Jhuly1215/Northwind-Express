// Customers DTO
const { body, param } = require("express-validator");

const customerIdParam = [param("id").isInt({ min: 1 })];

const customerCreateRules = [
    body("first_name").isString().notEmpty(),
    body("last_name").isString().notEmpty(),
    body("company").optional().isString(),
    body("email_address").optional().isEmail(),
    body("business_phone").optional().isString(),
    body("city").optional().isString(),
    body("country_region").optional().isString(),
];

const customerUpdateRules = [
    ...customerIdParam,
    ...customerCreateRules.map((r) => r.optional({ nullable: true })),
];

module.exports = { customerIdParam, customerCreateRules, customerUpdateRules };
