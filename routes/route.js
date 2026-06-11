import express from "express";
import { createtodo,gettodo,getbyid, updateid, patchtodo } from "../controller/todocontroller.js";

const route= express.Router();



route.post("/add",createtodo)

route.get("/",gettodo)

route.get("/:id",getbyid)

route.put("/:id",updateid)

route.patch("/:id",patchtodo)

export default route;