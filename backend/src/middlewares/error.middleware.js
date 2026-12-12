const errorHandler = (err, req, res, next) => {

    // MongoDB duplicate key error

    if (err.code === 11000) {
        return res.status(409).json({
            success: false,
            message: 'Email is already registered'
        });
    }

    const statusCode = err.statusCode || 500;

    return res.status(statusCode).json({
        success: false,
        message: statusCode === 500
            ? 'Internal server error'
            : err.message
    });
};

module.exports = errorHandler;