import {loginUserService, registerUserService} from "../services/auth.service.js"

export async function registerUserController(req,res){
    try{ 
        const data = await registerUserService(req.body)
        return res.status(201).json({
            message : "User registered successfully",
            data : data
        })

    }catch(err){
        return res.status(err.statusCode || 400).json({
            message : err.message
        })
    }
}

export async function loginUserController(req,res){
    try{
        const data = await loginUserService(req.body)
        return res.status(200).json({
            message: "User logged in successfully",
            data : data,
            success:  true
        })
    }catch(err){
        return res.status(err.statusCode || 400).json({
            message : err.message,
            success : false
        })
    }
}