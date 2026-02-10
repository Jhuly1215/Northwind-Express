// Customers controller
const customersService = require("../services/customers.service");

async function list(req, res) {
    res.json(await customersService.listCustomers(req.query));
}

async function get(req, res) {
    const c = await customersService.getCustomer(Number(req.params.id));
    if (!c) return res.status(404).json({ message: "Customer not found" });
    res.json({ customer: c });
}

async function create(req, res) {
    const c = await customersService.createCustomer(req.body);
    res.status(201).json({ customer: c });
}

async function update(req, res) {
    const c = await customersService.updateCustomer(Number(req.params.id), req.body);
    res.json({ customer: c });
}

async function remove(req, res) {
    await customersService.deleteCustomer(Number(req.params.id));
    res.status(204).send();
}

module.exports = { list, get, create, update, remove };
