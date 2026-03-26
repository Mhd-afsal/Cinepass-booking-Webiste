import cloudinary from "./cloudinary.js";
import multer from 'multer'
import {CloudinaryStorage} from "multer-storage-cloudinary"


const storage= new CloudinaryStorage({
    cloudinary,
    params:{
        folder:"mern_uploads",
        allowed_formats:["jpg","png","jpeg","webp"],
    }
})

const upload=multer({storage})
export default upload