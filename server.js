import express from "express";
import cors from "cors";
import route from "./routes/route.js";
import dotenv from "dotenv"
import { connectdb } from "./config/db.js";

const app=express()
dotenv.config()
//middleware

app.use(cors());
app.use(express.json());

//test server

// app.get("/",(req,res)=>{
//     res.send("my server of todo running on terminal")
// })

// from routes

app.use("/api",route)

// database connect

connectdb()

//port

const port=process.env.port

app.listen(port,()=>{
    console.log(`app running on ${port} `);
})