import express from "express";
import { CreateUser,UpdateUser,DeleteUser,GetAllUsers,GetUserById } from "../controller/controller.js";

const route= express.Router();

route.post("/UserCreate",CreateUser)
route.get("/findAll", GetAllUsers)
route.get("/findById/:id",GetUserById)
route.put("/UserUpdate/:id",UpdateUser)
route.delete("/UserDelete/:id",DeleteUser)





export default route;