import express from 'express'
import { UserController } from '../controller/user-controller';

export const publicRouter = express.Router()

publicRouter.post("/register", UserController.create);               
publicRouter.post("/login", UserController.login); 

