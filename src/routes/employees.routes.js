// Employees routes
const router = require("express").Router();
const { asyncHandler } = require("../middlewares/asyncHandler");
const { validate } = require("../middlewares/validate");
const { authenticate } = require("../middlewares/authenticate");
// opcional: autorización basada en privileges northwind
// const { authorize } = require("../middlewares/authorize");
const { employeeIdParam, employeeCreateRules, employeeUpdateRules } = require("../dtos/employees.dto");
const employeesController = require("../controllers/employees.controller");

router.use(authenticate);

router.get("/", asyncHandler(employeesController.list));
router.get("/:id", validate(employeeIdParam), asyncHandler(employeesController.get));
router.post("/", validate(employeeCreateRules), asyncHandler(employeesController.create));
router.put("/:id", validate(employeeUpdateRules), asyncHandler(employeesController.update));
router.delete("/:id", validate(employeeIdParam), asyncHandler(employeesController.remove));

module.exports = router;
