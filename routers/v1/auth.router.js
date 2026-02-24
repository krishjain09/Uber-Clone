
import { Router } from "express";
import { loginUserController, registerUserController } from "../../controllers/auth.controller.js";
const authRother = Router();

authRother.post('/register',registerUserController)
authRother.post('/login',loginUserController)

export default authRother;