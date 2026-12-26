import mongoose from "mongoose";
import { DB_URI } from "./env.js";

if (!DB_URI) {
    throw new Error(`Set Your Database string in .env variable`);
};

export const dbConnection = async () => {
    try {
        await mongoose.connect(DB_URI)
            .then(() => console.log(`Database is connected`));
    } catch (error) {
        console.error(`Failed to connnect Database: ${error.message}`);
        process.exit(1);
    };
};