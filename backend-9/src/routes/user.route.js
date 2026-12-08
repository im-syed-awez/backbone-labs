import express from "express";
import {
    handleCreateUser,
    handleDeleteUser,
    handleGetAllUsers,
    handleUpdateUser,
    handleUserDetails
} from "../controllers/user.controller.js";

const router = express.Router();

// This route will get all users
router.route("/").get(handleGetAllUsers);
//This route will create new user
router.route("/create").post(handleCreateUser);

// KEEP THE ID AND ONLY CHANGE THE HTTP METHOD:
// This will get user by its id
router.route("/:id").get(handleUserDetails);
// This will update an existing user
router.route("/:id").put(handleUpdateUser);
// This will delete an existing user
router.route("/:id").delete(handleDeleteUser);

export default router;