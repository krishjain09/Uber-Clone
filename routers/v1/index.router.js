import { Router } from "express";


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

export default router;