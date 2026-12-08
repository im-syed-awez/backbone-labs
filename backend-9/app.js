import express from "express";

const app = express();
app.listen(SERVER, async () => {
    console.log(`Server is running on http://localhost:${}`);
});
 
export default app;