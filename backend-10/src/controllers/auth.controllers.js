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

export const handleUserLogin = catchAsyncError(async (req, res, next) => {
    
    const { email, password } = req.body;

    if (!email || !password) {
        return next(new apiError("Email and Password is required to Login", 400));
    };

    const user = await Auth.findOne({ email });
    if (!user) {
        return next(new apiError("Invalid email or password try again", 400));
    };

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
        return next(new apiError("Invalid email or password try again", 400));
    };

    if (email !== user.email && password !== user.password) {
        return next(new apiError("User not found, You are not a registered User", 404));
    };

    const payload = { id: user._id };
    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: "1d" });

    return res.status(200).cookie("token", token, {
        httpOnly: true,
        sameSite: "lax",
        maxAge: 24 * 60 * 60 * 1000
    }).json({
        success: true,
        message: `${user.name} Welcome Back...`,
        user
    });
});

export const handleGetUserProfile = catchAsyncError(async (req, res, next) => {
    const { id } = req.user;
    const user = await Auth.findById(id);

    if (!user) {
        next(new apiError("Id is required to fetch user profile", 404));
    };

    return res.status(200).json({
        success: true,
        message: `${user.name} Welcome Back...`,
        user
    });
 
});

export const handleUserLogout = catchAsyncError(async (req, res, next) => {
    res.clearCookie("token", {
        httpOnly: true,
        sameSite: "lax"
    });

    return res.status(200).json({
        success: true,
        message: `Successfully logged out!`
    });
});