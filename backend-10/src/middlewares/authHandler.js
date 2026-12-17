import { JWT_SECRET } from "../configs/env.js";
import { apiError } from "../utils/apiError.js";
import jwt from "jsonwebtoken";

export const authHandler = async (req, res, next) => {
    try {
        const { token } = req.cookies;
        if (!token) {
            return next(new apiError("You are not a Authorize user", 401));
        };

        const decodedToken = jwt.verify(token, JWT_SECRET);
        req.user = decodedToken;
        next();
        
    } catch (err) {
        console.error(`Something went wrong: ${err}`);
        next(err);
    }
 };