import {registerUserService} from "../services/auth.service.js"

export async function registerUserController(req,res){
    
    try{ 
        const data = await registerUserService(req.body)
        return res.status(201).json({
            message : "User registered successfully",
            data : data
        })

    }catch(err){
        return res.status(400).json({
            message : err.message
        })
    }
}