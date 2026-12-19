import express from "express";
import { handleCreateUser } from "../controllers/auth.controllers.js";

const router = express.Router();

router.get("/", (req, res) => res.send({ Title: `Welcome to Auth API's` }));

router.route("/register").post(handleCreateUser);

export default router;