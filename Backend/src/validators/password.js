/*
    Validate incoming password data
    backend/src/validators/password.js
*/

const PASSWORD_RULES = {
    minLength: 8,
};

/**
 * Validate a password against the application password policy.
 * @param {unknown} password
 * @returns {boolean}
 */
function validatePassword(password) {
    return typeof password === "string" &&
        password.length >= PASSWORD_RULES.minLength &&
        /[a-z]/.test(password) &&
        /[A-Z]/.test(password) &&
        /\d/.test(password) &&
        /[^A-Za-z0-9\s]/.test(password);
}

/**
 * Express-style middleware for validating req.body.password.
 */
function passwordValidator(req, res, next) {
    if (validatePassword(req?.body?.password)) {
        return next();
    }

    return res.status(400).json({
        message:
            "Password must be at least 8 characters and include uppercase, lowercase, number, and special character",
    });
}

export default validatePassword;
export { validatePassword, passwordValidator, PASSWORD_RULES };