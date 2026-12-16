/* 
    * This file contains the base controller for handling common API responses.
    * src/controllers/BaseController.js
*/

class BaseController {

    success(res, data, message = "Request successful", statusCode = 200) {

        return res.status(statusCode).json({
            success: true,
            message,
            data
        });

    }

    created(res, data, message = "Record created successfully") {

        return this.success(res, data, message, 201);

    }

    noContent(res) {

        return res.status(204).end();

    }

    notFound(res, message = "Record not found") {

        return res.status(404).json({
            success: false,
            message
        });

    }

}

module.exports = BaseController;
