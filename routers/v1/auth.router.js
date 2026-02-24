
import { Router } from "express";
import { registerUserController } from "../../controllers/auth.controller.js";
const authRother = Router();

authRother.post('/',registerUserController)

export default authRother;