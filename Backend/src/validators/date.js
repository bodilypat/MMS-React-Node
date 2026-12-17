/*
    Validate incoming data
    backend/src/validators/date.js
*/

/**
 * Validate a date value in YYYY-MM-DD format.
 * @param {*} value
 * @returns {boolean}
 */
function isValidDate(value) {
    if (typeof value !== "string") return false;

    const match = /^([0-9]{4})-([0-9]{2})-([0-9]{2})$/.exec(value);
    if (!match) return false;

    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    const date = new Date(Date.UTC(year, month - 1, day));

    return date.getUTCFullYear() === year &&
        date.getUTCMonth() === month - 1 &&
        date.getUTCDate() === day;
}

export default isValidDate;
export { isValidDate, isValidDate as validateDate };