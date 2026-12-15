import mongoose from "mongoose";
import { DB_URI } from "./env.js";

if (!DB_URI) {
    throw new Error(`Set database connection string in .env`);
};
export const db_Connection = async () => {
    try {
        await mongoose.connect(DB_URI)
            .then(() => console.log(`Connected to Database`))
        
    } catch (err) {
        console.error(`Failed to connet Database: ${err}`);
        process.exit(1);
    }
}