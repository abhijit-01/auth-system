import express from "express";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import cors from "cors";
const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
import auth from "./routes/auth.js"

const PORT = 3000;
const mongoDB = "mongodb://127.0.0.1/auth_system";

app.get('/',(req,res)=>{
    res.send("Hello world from Auth System project");
});
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use("/api/auth",auth)

mongoose.connect(mongoDB).then(()=>{
    console.log("Connected to MongoDB");
    app.listen(PORT, () => {
      console.log("Server is running on port", PORT);
    });
})
