import express from "express";
import { errorHander } from "./src/middlewares/errorHander.js";
import { PORT } from "./src/configs/env.js";

const app = express();
const SERVER = PORT || 5000;

app.use(express.json());

app.use(errorHander);
app.listen(SERVER, () => {
    console.log(`Server is running on http://localhost:${SERVER}`);
 });
export default app;