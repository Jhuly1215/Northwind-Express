// Users routes
const router = require("express").Router();
const { asyncHandler } = require("../middlewares/asyncHandler");
const { validate } = require("../middlewares/validate");
const { authenticate } = require("../middlewares/authenticate");
const { userIdParam, updateUserRules } = require("../dtos/users.dto");
const usersController = require("../controllers/users.controller");

// protegemos todo con JWT
router.use(authenticate);

router.get("/", asyncHandler(usersController.list));
router.get("/:id", validate(userIdParam), asyncHandler(usersController.get));
router.put("/:id", validate(updateUserRules), asyncHandler(usersController.update));
router.delete("/:id", validate(userIdParam), asyncHandler(usersController.remove));

module.exports = router;

