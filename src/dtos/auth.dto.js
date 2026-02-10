// Auth DTO
const { body } = require("express-validator");

const registerRules = [
    body("email").isEmail().normalizeEmail(),
    body("password").isString().isLength({ min: 6 }),
    body("employeeId").optional().isInt({ min: 1 }),
];

const loginRules = [
    body("email").isEmail().normalizeEmail(),
    body("password").isString().notEmpty(),
];

function toRegisterDTO(body) {
    return {
        email: body.email,
        password: body.password,
        employeeId: body.employeeId ? Number(body.employeeId) : null,
    };
}

function toLoginDTO(body) {
    return { email: body.email, password: body.password };
}

module.exports = { registerRules, loginRules, toRegisterDTO, toLoginDTO };
