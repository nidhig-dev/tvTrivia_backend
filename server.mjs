//imports
import express from "express";
import dotenv from "dotenv";
import connectDB from "./db/conn.mjs";
import {globalErr,log} from "./middleware/middleware.mjs";

//set up
const app = express();
dotenv.config();
const PORT = process.env.port || 3001;

//call db connection
connectDB();

//middleware
app.use(express.json());
app.use(log);

//routes

//error handling
app.use((_req, res, _next) => {
  res.status(400).json({ msg: "Incorrect PAth" })
});

//global error handling
app.use(globalErr);

//listen
app.listen(PORT, () => {
  console.log(`Server starting in port:${PORT}`);
})