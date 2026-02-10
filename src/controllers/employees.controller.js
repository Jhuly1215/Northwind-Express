// Employees controller
const employeesService = require("../services/employees.service");

async function list(req, res) {
    res.json(await employeesService.listEmployees(req.query));
}

async function get(req, res) {
    const emp = await employeesService.getEmployee(Number(req.params.id));
    if (!emp) return res.status(404).json({ message: "Employee not found" });
    res.json({ employee: emp });
}

async function create(req, res) {
    const emp = await employeesService.createEmployee(req.body);
    res.status(201).json({ employee: emp });
}

async function update(req, res) {
    const emp = await employeesService.updateEmployee(Number(req.params.id), req.body);
    res.json({ employee: emp });
}

async function remove(req, res) {
    await employeesService.deleteEmployee(Number(req.params.id));
    res.status(204).send();
}

module.exports = { list, get, create, update, remove };
