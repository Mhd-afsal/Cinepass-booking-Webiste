import mongoose from "mongoose";

const adminSchema=new mongoose.Schema({

    name:{
       type:String,
    required:true
    },
    
    duration:{
       type:String,
    required:true
    },

    imdb:{
       type:String,
    required:true
    },

    genre:{
       type:String,
    required:true
    },

    language:{
       type:String,
    required:true
    },

  release:{
       type:String,
    required:true
    },
    
    description:{
type:String,
required:true
    },

timings:{
  type:[String],
  required:true
},
    image:{
type:String,
    required:true,
    },

      userid:{
    type:mongoose.Schema.Types.ObjectId,ref:"user"
  },

})

const admin=mongoose.model("admin",adminSchema)
export default admin