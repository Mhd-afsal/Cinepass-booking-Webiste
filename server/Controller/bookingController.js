import Booking from "../models/booking.js"

export const bookSeats = async(req,res)=>{

try{

const {
movieId,
userId,
seats,
showtime,
name,
email,
phone,
paymentType,
total
} = req.body


// check booked seats
const alreadyBooked = await Booking.find({
movieId,
showtime,
seats:{$in:seats}
})

if(alreadyBooked.length>0){
return res.status(400).json("Some seats already booked")
}


const booking = await Booking.create({
movieId,
userId,
seats,
showtime,
name,
email,
phone,
paymentType,
total
})

res.json(booking)

}catch(error){
res.status(500).json(error.message)
}

}



// get already booked seats
export const getBookedSeats = async(req,res)=>{

try{

const {movieId,showtime} = req.params

const bookings = await Booking.find({movieId,showtime})

let seats=[]

bookings.forEach(b=>{
seats.push(...b.seats)
})

res.json(seats)

}catch(error){
res.status(500).json({message:error.message})
}

}