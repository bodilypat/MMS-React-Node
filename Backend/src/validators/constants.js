/*
 * Shared constraints for validating incoming API data.
 */

const VALIDATION_LIMITS = Object.freeze({
    NAME_MIN_LENGTH: 2,
    NAME_MAX_LENGTH: 100,
    EMAIL_MAX_LENGTH: 254,
    PASSWORD_MIN_LENGTH: 8,
    PASSWORD_MAX_LENGTH: 128,
    PHONE_MIN_LENGTH: 7,
    PHONE_MAX_LENGTH: 20,
    ID_MAX_LENGTH: 64,
    PAGE_MIN: 1,
    PAGE_SIZE_MIN: 1,
    PAGE_SIZE_MAX: 100,
});

const VALIDATION_PATTERNS = Object.freeze({
    // Deliberately basic email shape check; address verification belongs elsewhere.
    EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    // Accept international prefixes, spaces, parentheses, and common separators.
    PHONE: /^\+?[0-9().\s-]+$/,
    // IDs are opaque identifiers; reject whitespace and control characters.
    ID: /^[^\s\u0000-\u001f\u007f]+$/,
    ISO_DATE: /^\d{4}-\d{2}-\d{2}$/,
});

module.exports = { VALIDATION_LIMITS, VALIDATION_PATTERNS };