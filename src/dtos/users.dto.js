// Users DTO
const { body, param } = require("express-validator");

const userIdParam = [param("id").isInt({ min: 1 })];

const updateUserRules = [
    ...userIdParam,
    body("employeeId").optional({ nullable: true }).isInt({ min: 1 }),
];

module.exports = { userIdParam, updateUserRules };
