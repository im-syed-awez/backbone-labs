import { User } from "../models/user.model.js";
import { catchAsyncError } from "../utils/catchAsyncError.js";
import { apiError } from "../utils/apiError.js";

export const handleCreateUser = catchAsyncError(async (req, res, next) => {
    const { name, email, phone } = req.body;

    if (!name || !email || !phone) {
        return next(new apiError("All Fields are Required", 400));
    };

    const existingUser = await User.findOne({ email });
    if (existingUser) {
        return next(new api("User already exists with this email", 400));
    };

    const user = await User.create({
        name,
        email,
        phone
    });

    return res.status(201).json({
        success: true,
        message: `${user.name} Your profile is Created..`,
        user
    });

});
export const handleGetAllUsers = catchAsyncError(async (req, res, next) => {
    const users = await User.find();
    if (!users) {
        return next(new apiError("No users found", 404));
    };
    return res.status(200).json({
        success: true,
        message: "Users fetched successfully..",
        users
    });
});
export const handleUserDetails = catchAsyncError(async (req, res, next) => {
    // We get a single user details through it's id which we will get dynamically.
    const { id } = req.params;
    // We search for that user with the provided id.
    const user = User.findById(id);

    if (!user) {
        return next(new apiError("User Not Found", 404));
    };

    return res.status(200).json({
        success: true,
        user
    });
});
export const handleUpdateUser = catchAsyncError(async (req, res, next) => {
    // we will update the user with the help of it's id.
    const { id } = req.params;

    // Now user will req to update it's profile, from that we will get ( name, email, phone)
    const { name, email, phone } = req.body;

    const user = await User.findById(id);

    // We will check if the provided id is valid or not with this check.
    if (!user) {
        return next(new apiError("user not found", 404));
    };
    // To check user has provided all required inputs to update.
    if (!name || !email || !phone) {
        return next(new apiError("All fields are required to update", 400));
    };

    // To save user's updated inputs into their respective fields
    user.name = name;
    user.email = email;
    user.phone = phone;

    // To save updated changes you have to save it.
    await user.save();

    return res.status(200).json({
        success: true,
        message: `${user.name} is now updated successfully..`,
        user
    });
});
export const handleDeleteUser = catchAsyncError(async (req, res, next) => {
    const { id } = req.params;
    const user = await User.findById(id);
    if (!user) {
        return next(new apiError("User not found", 404));
    };
    await user.deleteOne();
    return res.status(200).json({
        success: true,
        message: `User deleted successfully..`
    });
});