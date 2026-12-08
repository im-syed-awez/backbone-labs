import mongoose from "mongoose";
import { DB_URI } from "./env.js";

export const db_Connection = async () => {
    try {
        await mongoose.connect(DB_URI)
        console.log("Database is connected");
        
    } catch (error) {
        console.error(`Failed to connect Database: ${error}`);
    }
 };