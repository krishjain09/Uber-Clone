import express from 'express'
import router from './routers/v1/index.router.js'
import dotenv from 'dotenv'
dotenv.config()

const app = express();
app.use(express.json())

app.use('/api/v1',router)


app.get('/ping',(req,res)=>{
    res.status(200).json({
        message: "pong"
    })
})

app.listen(process.env.PORT,()=>{
    console.log("Server is listening at PORT : ", process.env.PORT);
})