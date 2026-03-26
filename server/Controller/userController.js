
import bcrypt from 'bcrypt'
import user from '../models/user.js'
import  jwt from 'jsonwebtoken'
import admin from '../models/admin.js'

export const Register=async(req,res)=>{

    try {

        const exisitingemail=await user.findOne({email:req.body.email})

        if(exisitingemail){
            return res.status(400).json('mail already exist')
        }

        const handlePassword=await bcrypt.hash(req.body.password,10)
        console.log(handlePassword);
        const userData={...req.body,password:handlePassword}

        const newuser=await new user(userData)
        const saveduser=await newuser.save()
        return res.json(saveduser)
        
        
    } catch (e) {
         console.error(e);
       return res.status(500).json({message:"error occured during register"})
    }

}


export const login=async(req,res)=>{

    try {

        const{email,password}=req.body
        let response=await user.findOne({email:email})

        if(!response){
            return res.status(500).json("user not found")
        }
        console.log(response);
        let matchedpassword=await bcrypt.compare(password,response.password)
        console.log(matchedpassword);

        if(!matchedpassword){
            return res.status(401).json("Invalid password")
        }
        
        const token=jwt.sign(
            {
            userId:response._id,
            email:response.email,
        },
        process.env.JWT_SECRET,
        {expiresIn:"1hr"}
    );
    console.log(token);
     return res.status(201).json({message:"Login Successfull",
        token:token,
        _id:response._id,
        role:response.role
    })
    
        
    } catch (error) {
        res.status(500).json(error.message)
    }

}




export const userprofile = async (req, res) => {
  try {
    const userId = req.params.id;

    if (!userId) {
      return res.status(401).json({ message: "User not authorized" });
    }

    const users = await user.findById(userId);

    res.json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};


// export const userview = async (req, res) => {
//   try {
//     const response = await user.find().populate("userid", "name email");

//     res.json(response);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// export const viewMovie = async (req, res) => {
//   try {
//     const response = await admin.find().populate("userid", "name email");

//     res.json(response);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };


export const adminView = async (req, res) => {
  try {
    const { id } = req.params;

    const response = await admin
      .find({ userid: id })
      .populate("userid", "name email");

    res.json(response);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const details=async(req,res)=>{
    let id=req.params.id
    const response=await admin.findById(id)
    res.json(response)
}