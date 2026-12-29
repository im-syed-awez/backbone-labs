import { v2 as cloudinary } from "cloudinary";
import {
    CLOUDINARY_CLOUD_NAME,
    CLOUDINARY_API_KEY,
    CLOUDINARY_API_SECRET,
} from "./env.js";

cloudinary.config({
  cloud_name: CLOUDINARY_CLOUD_NAME,
  api_key: CLOUDINARY_API_KEY,
  api_secret: CLOUDINARY_API_SECRET,
});

// cloudinary img/files Upload helper function
export const uploadToCLoudinary = async (file, folder) => {
    try {
        const result = await cloudinary.uploader.upload(file, {
            folder: folder,
            resource_type: "auto",
        });
        return {
            url: result.secure_url,
            public_id: result.public_id
        };
    } catch (e) {
        throw new Error(`Failed to upload img: ${e.message}`);
    };
};    

// cloudinary img/files delete fucntion
// we are going to delete images through their respective id's
export const deleteFile = async (public_id) => {
    try {
        await cloudinary.uploader.destroy(public_id);
    } catch (e) {
        throw new Error(`Failed to Delete Img/file on cloudinary: ${e.message}`);
    };
};
