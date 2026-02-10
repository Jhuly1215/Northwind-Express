// Users controller
const usersService = require("../services/users.service");

async function list(req, res) {
    const result = await usersService.listUsers(req.query);
    res.json(result);
}

async function get(req, res) {
    const user = await usersService.getUser(Number(req.params.id));
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ user });
}

async function update(req, res) {
    const id = Number(req.params.id);
    const employeeId = req.body.employeeId ?? null;
    const user = await usersService.updateUser(id, { employeeId });
    res.json({ user });
}

async function remove(req, res) {
    await usersService.deleteUser(Number(req.params.id));
    res.status(204).send();
}

module.exports = { list, get, update, remove };
