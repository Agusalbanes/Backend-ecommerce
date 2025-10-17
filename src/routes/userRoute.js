import express from 'express'
import { createUser, deleteUser, getUsers, updateUser, validate } from '../controllers/userController.js'
import {verifyTokenMiddleware} from '../middlewares/verifyTokenMiddleware.js'


export const userRoute = express.Router()

userRoute.post("/create", createUser)
userRoute.get("/getUsers", getUsers)
userRoute.delete("/deleteUser/:id", deleteUser)
userRoute.patch("/updateUser/:id", updateUser)
userRoute.post("/login", validate)
