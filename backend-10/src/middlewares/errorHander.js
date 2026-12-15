export const errorHander = (err, req, res, next) => {
    const { status = 500, message = "Internal Server error" } = err;
    return res.status(status).json({
        success: true,
        message: message
    });
};