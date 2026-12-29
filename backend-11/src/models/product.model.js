import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        require: [true, "Product Name is require"]
    },
    price: {
        type: String,
        require: [true, "Product Name is require"]
    },
    details: {
        type: String,
        require: [true, "Product Name is require"]
    },
    images: [{
        url: { type: String },
        public_id: { type: String },
    }]
}, { timestamps: true });

export const Product = mongoose.model("product", productSchema);