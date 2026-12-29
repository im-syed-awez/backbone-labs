import { catchAsyncError } from "../utils/catchAsyncError";
import { apiError } from "../utils/apiError.js";
import { uploadToCLoudinary } from "../config/cloudinary.js";
import { Product } from "../models/product.model.js";

export const handleProductRegister = catchAsyncError(async (req, res, next) => {

    const { name, price, details } = req.body;
    if (!name || !price || details) {
        return next(new apiError("All Fields are required", 400))
    };

    let imageData = [];

    if (req.files?.images) {
        const files = Array.isArray(req.files.images) ? req.files.images : [req.files.images];

        const uploadedImages = await Promise.all(
            files.map((file) => uploadToCLoudinary(file.tempFilePath, "YOUR_CLOUDINARY_FOLDER_NAME"))
        );
        // now the url and public_id will be save in model's url and public_id object in product doc in mongoDB. 
        imageData = uploadedImages.map(({ url, public_id }) => ({ url, public_id }));
    };

    const product = await Product.create({
        name,
        price,
        details,
        images: imageData
    });

    return res.status(201).json({
        success: true,
        message: `${product.name} is created successfully..`,
        product
    });

});