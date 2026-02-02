import express from "express";
import getRoute from "../routes/getRoute.js";
import postRoute from "../routes/postRoute.js";
import cors from "cors";
const app = express();

app.use(express.json());
app.use(cors());

app.use(getRoute);
app.use(postRoute);

export default app;
