import { Router } from "express";
import authRother from "./auth.router.js";


const router = Router();

router.get('/test',(req, res)=>{
    console.log(req.body);
    res.status(200).json(
        {
            message : "Received your request",
            data : "yes buddy!"
        }
    )
})

router.use('/register',authRother)

export default router;