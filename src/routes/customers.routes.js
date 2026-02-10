// Customers routes
const router = require("express").Router();
const { asyncHandler } = require("../middlewares/asyncHandler");
const { validate } = require("../middlewares/validate");
const { authenticate } = require("../middlewares/authenticate");
const { customerIdParam, customerCreateRules, customerUpdateRules } = require("../dtos/customers.dto");
const customersController = require("../controllers/customers.controller");

router.use(authenticate);

router.get("/", asyncHandler(customersController.list));
router.get("/:id", validate(customerIdParam), asyncHandler(customersController.get));
router.post("/", validate(customerCreateRules), asyncHandler(customersController.create));
router.put("/:id", validate(customerUpdateRules), asyncHandler(customersController.update));
router.delete("/:id", validate(customerIdParam), asyncHandler(customersController.remove));

module.exports = router;
