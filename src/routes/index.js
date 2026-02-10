// Main router
const router = require("express").Router();

router.use("/api", require("./health.routes"));
router.use("/api/auth", require("./auth.routes"));
router.use("/api/users", require("./users.routes"));
router.use("/api/employees", require("./employees.routes"));
router.use("/api/customers", require("./customers.routes"));

module.exports = router;
