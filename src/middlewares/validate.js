// Validation middleware
const { validationResult } = require("express-validator");

function validate(rules) {
    return async (req, res, next) => {
        await Promise.all(rules.map((r) => r.run(req)));
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ message: "Validation error", errors: errors.array() });
        }
        next();
    };
}

module.exports = { validate };
