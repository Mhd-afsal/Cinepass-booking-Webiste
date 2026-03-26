import mongoose from "mongoose";
import "dotenv/config"

const MovieConnenct=process.env.url;


export async function ConnectDB(){

    try{

        await mongoose.connect(MovieConnenct)
        console.log("Database Connected");
        
    }catch(error){
console.log("not connected",error.message);

    }

}
