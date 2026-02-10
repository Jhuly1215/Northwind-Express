// Health check routes
const router = require("express").Router();
const { ping } = require("../config/db");
const { asyncHandler } = require("../middlewares/asyncHandler");

router.get(
  "/health",
  asyncHandler(async (req, res) => {
    await ping();
    res.json({ status: "ok", db: "ok" });
  })
);

module.exports = router;
