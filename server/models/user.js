import mongoose from "mongoose";
const userSchema=new mongoose.Schema({

    fname:{
        type:String,
        required:true
    },
    lname:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    },

    role:{
        type:String
    }

})



const user=mongoose.model("user",userSchema)
export default user