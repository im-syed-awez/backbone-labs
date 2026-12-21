import express from "express";
import {
    handleCreateUser,
    handleGetUserProfile,
    handleUserLogin,
    handleUserLogout
} from "../controllers/auth.controllers.js";
import { authHandler } from "../middlewares/authHandler.js";

const router = express.Router();

router.get("/", (req, res) => res.send({ Title: `Welcome to Auth API's` }));

router.route("/register").post(handleCreateUser);
router.route("/login").post(handleUserLogin);
router.route("/profile").get(authHandler, handleGetUserProfile);
router.route("/logout").post(handleUserLogout);

export default router;