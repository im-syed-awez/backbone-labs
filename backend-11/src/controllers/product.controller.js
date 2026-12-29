import { catchAsyncError } from "../utils/catchAsyncError";

export const handleProductRegister = catchAsyncError(async (req, res, next) => {

    const { name, price, details } = req.body;
    if (!name || !price || details) {
        return next(new apiError("All Fields are required", 400))
    };

    let imageData = [];

    if (req.files?.images) {
        const files = Array.isArray(req.files.images) ? req.files.images : [req.files.images];
        
    }

})