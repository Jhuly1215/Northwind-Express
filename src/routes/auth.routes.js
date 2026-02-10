// Auth routes
const router = require("express").Router();
const { asyncHandler } = require("../middlewares/asyncHandler");
const { validate } = require("../middlewares/validate");
const { registerRules, loginRules } = require("../dtos/auth.dto");
const authController = require("../controllers/auth.controller");

router.post("/register", validate(registerRules), asyncHandler(authController.register));
router.post("/login", validate(loginRules), asyncHandler(authController.login));

module.exports = router;

