import express from "express";
import mongoose from "mongoose";
import bodyParser from "body-parser";
import { PORT,MONGO_URI } from "./config/config.js";
import cookieParser from "cookie-parser"
import route from "./route/route.js";
import cors from "cors"


const app= express();
app.use(express.json());
app.use(bodyParser.json());
app.use(cookieParser());
app.use(cors());
app.use('/api',route)

mongoose
  .connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.error("MongoDB Connection Error:", err));


app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });