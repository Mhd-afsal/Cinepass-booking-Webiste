import upload from "../config/multer.js";
import express from "express";
import {
  addMovie,
  adminView,
  viewMovie,
  updateMovie,
  deleteMovie,
 
} from "../Controller/adminController.js";


const adminRouter = express.Router();

adminRouter.post(
  "/addmovie/:userid",
  upload.single("image"),
  addMovie
);





adminRouter.get("/adminview/:id", adminView);



adminRouter.put(
  "/updatemovie/:id",
  upload.single("image"),
  updateMovie
);

adminRouter.delete(
  "/deletemovie/:id",
  deleteMovie
);

export default adminRouter;