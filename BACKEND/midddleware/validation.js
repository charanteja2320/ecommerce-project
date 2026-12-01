const { body, validationResult } = require("express-validator");

const registervalidation = [
    body("name")
        .isString().withMessage("Name must be a string")
        .trim()
        .notEmpty().withMessage("Name is required"),

    body("email")
        .isString().withMessage("Email must be a string")
        .trim()
        .normalizeEmail()
        .isEmail().withMessage("Invalid email"),

    body("password")
        .isString().withMessage("Password must be a string")
        .isLength({ min: 8 }).withMessage("Password must be at least 8 characters"),

    (req, res, next) => {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                errors: errors.array()
            });
        }

        next();
    }
];

module.exports = { registervalidation };