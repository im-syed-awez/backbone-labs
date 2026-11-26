export const errorHandler = (err, req, res, next) => {
    const { status = 500, message = "Internal Server Error" } = err;
    return res.status(status).json({
        success: false,
        message: message
    });
};