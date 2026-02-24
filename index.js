import express from 'express'
import v1router from './routers/v1/index.router.js'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
dotenv.config()

const app = express();
app.use(express.json())

app.use('/api/v1',v1router)


app.get('/ping',(req,res)=>{
    res.status(200).json({
        message: "pong"
    })
})

app.listen(process.env.PORT, async ()=>{
    console.log("Server is listening at PORT: ", process.env.PORT);
    try{
        const connectionDb = await mongoose.connect(process.env.MONGO_URI)
        console.log("Connected has been successfully established", connectionDb.connection.host)
    }catch(error){
        console.log("Error", error)
    }
})