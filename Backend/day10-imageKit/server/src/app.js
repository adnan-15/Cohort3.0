import express from "express";
import dotenv from "dotenv";
import postRoute from "./routes/post.route.js";
dotenv.config();

const app = express();

app.use(express.json());

app.use("/api/post", postRoute);

export default app;
