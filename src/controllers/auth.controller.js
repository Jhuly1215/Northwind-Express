// Auth controller
const authService = require("../services/auth.service");
const { toRegisterDTO, toLoginDTO } = require("../dtos/auth.dto");

async function register(req, res) {
    const dto = toRegisterDTO(req.body);
    const user = await authService.register(dto);
    res.status(201).json({ user });
}

async function login(req, res) {
    const dto = toLoginDTO(req.body);
    const result = await authService.login(dto);
    res.json(result);
}

module.exports = { register, login };
