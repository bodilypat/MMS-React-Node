/* 
    Shared functions and responses.
    backend/src/helpers/ApiResponse.js
*/

class ApiResponse {
    constructor(statusCode, data = null, message = "Success") {
        this.statusCode = statusCode;
        this.data = data;
        this.message = message;
        this.success = statusCode >= 200 && statusCode < 400;
    }
}

module.exports = ApiResponse;