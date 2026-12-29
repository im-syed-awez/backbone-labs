import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        require: [true, "Product Name is require"]
    },
    price: {
        type: String,
        require: [true, "Product Price is require"]
    },
    details: {
        type: String
    },
    images: [{
        url: { type: String },
        public_id: { type: String },
    }]
}, { timestamps: true });

export const Product = mongoose.model("product", productSchema);