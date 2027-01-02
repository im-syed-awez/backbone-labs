import { catchAsyncError } from "../utils/catchAsyncError";
import { apiError } from "../utils/apiError.js";
import { deleteFile, uploadToCLoudinary } from "../config/cloudinary.js";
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

export const handleGetAllProducts = catchAsyncError(async (req, res, next) => {
    const products = await Product.find();
    return res.status(200).json({
        success: true,
        count: products.length,
        message: products.length === 0 ? "Product Not Found: 404 " : "Products Fetched Successfully",
        products
    });
});

export const handleGetProduct = catchAsyncError(async (req, res, next) => {
    const { id } = req.params;
    const product = await Product.findById(id);
    
    if (!product) {
        return next(new apiError("Product Not Found", 404));
    };

    return res.status(200).json({
        success: true,
        product
    });
});

export const handleProductUpdate = catchAsyncError(async (req, res, next) => {
    const { id } = req.params;
    const product = await Product.findById(id);
    if (!product) {
        return next(new apiError("Product Not Found", 404));
    };

    const { name, price, details } = req.body;
    if (!name || !price || !details) {
        return next(new apiError("All Fields are require to update a product", 400));
    };
    // save new input values in existing fields
    product.name = name;
    product.price = price;
    product.details = details;

    if (req.files?.images) {

        // Runs all those image deletion tasks at the same time (concurrently) instead of one by one, and pauses the code until every single image has finished deleting before moving on.
        await Promise.all(

            // Loops through every existing image attached to the product and calls a custom deletImages function using that image's public_id
            product.images.map(img => deleteFile(img.public_id))
        );
        const files = Array.isArray(req.files.images) ? req.files.images : [req.files.images];

        const updatedImages = await Promise.all(
            files.map(file => uploadToCLoudinary(file.tempFilePath, "YOUR_CLOUDINARY_FOLDER_NAME"))
        );
        // Store updated images in product
        product.images = updatedImages;
    };
    // Save new imgaes in database with url and public_id
    await product.save();

    return res.status(200).json({
        success: true,
        message: `${product.name} is successfully updated.`,
        product
    });
});