import express from 'express'
import { ConnectDB } from './utils/db.js';
import userRouter from './Routes/userRouter.js';
import cors from 'cors'
import adminRouter from './Routes/adminRouter.js';
import bookingRouter from "./Routes/bookingRouter.js"

const app=express()

app.use(cors())

app.use(express.json())
app.use("/uploads", express.static("uploads"));

ConnectDB()
app.use('/user',userRouter)
app.use('/admin',adminRouter)


app.use("/booking",bookingRouter)


app.listen(3000,()=>{
    console.log("Server running");
    
})