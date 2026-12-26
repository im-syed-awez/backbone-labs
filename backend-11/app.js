import express, { urlencoded } from "express";
import fileUpload from "express-fileupload";
import { PORT } from "./src/config/env.js";
const app = express();
const SERVERPORT = PORT || 5000;


app.use(express.json());
app.use(urlencoded({
    limit: "10mb",
    extended: true
}));

app.use(fileUpload({
    useTempFiles: true,
    tempFileDir: "/temp/"
}));

const startServer = async () => {
    app.listen(SERVERPORT, () => {
        console.log(`Server is running on http://localhost:${SERVERPORT}`);
    });
};

startServer();
export default app;