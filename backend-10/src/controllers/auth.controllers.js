import { Auth } from "../models/auth.model.js";
import { catchAsyncError } from "../utils/catchAsyncError.js";
import { apiError } from "../utils/apiError.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../configs/env.js";

export const handleCreateUser = catchAsyncError(async (req, res, next) => {
    
    const { name, email, phone, password } = req.body;
    if (!name || !email || !phone || !password) {
        return next(new apiError("All Fields are required", 400));
    };

    const existingUser = await Auth.findOne({ email });
    if (existingUser) {
        return next(new apiError("User already exists with this email", 400));
    };

    const hashedPassword = await bcrypt.hash(password, 5);

    const user = await Auth.create({
        name,
        email,
        phone,
        password: hashedPassword
    });

    const payload = { id: user._id };
    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: "1d" });

    return res.status(201).cookie("token", token, {
        httpOnly: true,
        sameSite: "lax",
        maxAge: 24 * 60 * 60 * 1000
    }).json({
        success: true,
        message: `${user.name} is created successfully..`,
        user
    });

});