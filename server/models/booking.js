import mongoose from "mongoose"

const bookingSchema = new mongoose.Schema({

movieId:{
type:mongoose.Schema.Types.ObjectId,
ref:"admin",
required:true
},

userId:{
type:mongoose.Schema.Types.ObjectId,
ref:"user",
required:true
},

seats:{
type:[String],
required:true
},

showtime:{
type:String,
required:true
},

name:{
type:String,
required:true
},

email:{
type:String,
required:true
},

phone:{
type:String,
required:true
},

paymentType:{
type:String,
required:true
},

total:{
type:Number,
required:true
},

},{timestamps:true})

export default mongoose.model("booking",bookingSchema)