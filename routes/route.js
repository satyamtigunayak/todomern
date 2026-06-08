import express from "express";
import { createtodo,gettodo } from "../controller/todocontroller.js";

const route= express.Router();



route.post("/add",createtodo)

route.get("/",gettodo)

export default route;