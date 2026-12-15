import mongoose from "mongoose";

const authSchema = new mongoose.Schema({
    name:{
        type: String,
        required: [true, "Name is required"],
        trim: true,
        minLength: 2,
        maxLength: 50
    },
    email:{
        type: String,
        required: [true, "Email is required"],
        trim: true,
        unique: true,
        lowercase: true,
        match: [/\S+@\S+\.\S+/, "Please fill a valid email address"]
    },
    phone:{
        type: Number,
        trim: true,
        minLength: 10
    },
    password:{
        type: String,
        required: [true, "User password is required"],
        minLength: 6
    }
}, {timestamps: true});

export const User = mongoose.model("User", authSchema);