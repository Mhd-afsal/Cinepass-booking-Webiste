import express from "express"
import { bookSeats, getBookedSeats } from "../Controller/bookingController.js"

const router = express.Router()

router.post("/book",bookSeats)
router.get("/seats/:movieId/:showtime",getBookedSeats)

export default router