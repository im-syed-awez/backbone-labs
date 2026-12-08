import express from "express";
import { PORT } from "./src/configs/env.js";
import { db_Connection } from "./src/configs/db.js";
import { errorHandler } from "./src/middlewares/errorHandler.js";
import userRouter from "./src/routes/user.route.js";

const SERVER = PORT || 5000;
const app = express();

app.use(express.json());

app.use("/api/v1/users", userRouter);

app.use(errorHandler);
app.listen(SERVER, async () => {
    console.log(`Server is running on http://localhost:${SERVER}`);
    await db_Connection();
});
 
export default app;