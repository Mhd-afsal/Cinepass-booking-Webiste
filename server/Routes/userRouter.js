import express from 'express'
import { adminView, details, login, Register, userprofile} from '../Controller/userController.js'
import verifyToken from '../middlewares/auth.js'


const userRouter=express.Router()

userRouter.post('/add',Register)
userRouter.post('/login',login)
userRouter.get("/userprofile/:id",verifyToken,userprofile)
userRouter.get("/userview/:id", adminView);
userRouter.get("/details/:id", details)

export default userRouter