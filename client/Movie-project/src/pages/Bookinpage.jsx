import React,{useEffect,useState} from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getBookedSeats } from "../api/api";

const BookingPage = () => {

const {id} = useParams()
const navigate = useNavigate()

const rows=["A","B","C","D","E","F","G","H","I","J"]

// seat sections
const leftSeats = 4
const centerSeats = 6
const rightSeats = 4

const ticketPrice = 150

const [selected,setSelected]=useState([])
const [booked,setBooked]=useState([])
const [showtime,setShowtime] = useState("")

const userId=localStorage.getItem("id")

useEffect(()=>{
fetchSeats()
},[id,showtime])

const fetchSeats = async () => {

if(!showtime) return

try{
const data = await getBookedSeats(id,showtime)
setBooked(data)
}catch(error){
console.log(error)
}

}

const handleSeat=(seat)=>{

if(booked.includes(seat)) return

if(selected.includes(seat)){
setSelected(selected.filter(s=>s!==seat))
}else{
setSelected([...selected,seat])
}

}

const handleBooking = () => {

if(!showtime){
alert("Please select showtime")
return
}

if(selected.length === 0){
alert("Please select seats")
return
}

navigate("/payment",{
state:{
movieId:id,
seats:selected,
showtime,
total:selected.length * ticketPrice
}
})

}

return(

<div className="min-h-screen bg-[#0f172a] text-white p-8">

<div className="grid md:grid-cols-3 gap-6">

{/* SEATS SECTION */}

<div className="md:col-span-2 bg-[#1e293b] p-6 rounded-xl">

{/* SHOWTIME */}

<div className="mb-6">

<h2 className="text-lg font-semibold mb-3">Select Show Time</h2>

<div className="flex gap-3">

{["10AM","1PM","4PM","7PM"].map(time=>(
<button
key={time}
onClick={()=>setShowtime(time)}
className={`px-4 py-2 rounded-lg border
${showtime===time
? "bg-purple-600 border-purple-600"
: "border-gray-600"}`}
>
{time}
</button>
))}

</div>

</div>

{/* SCREEN */}

<div className="bg-gray-600 text-center py-2 rounded-full mb-8">
SCREEN
</div>

{/* SEATS */}

<div className="space-y-4">

{rows.map(row=>{

let seatNumber = 1

return(

<div key={row} className="flex justify-center items-center gap-6">

{/* LEFT */}

<div className="flex gap-2">

{Array.from({length:leftSeats}).map(()=>{

const seat = row + seatNumber++
const isBooked = booked.includes(seat)
const isSelected = selected.includes(seat)

return(

<div
key={seat}
onClick={()=>handleSeat(seat)}
className={`w-8 h-8 flex items-center justify-center text-[10px] rounded cursor-pointer
${isBooked
? "bg-gray-700 cursor-not-allowed"
: isSelected
? "bg-purple-500"
: "bg-orange-400"}`}
>
{seat}
</div>

)

})}

</div>

{/* CENTER */}

<div className="flex gap-2">

{Array.from({length:centerSeats}).map(()=>{

const seat = row + seatNumber++
const isBooked = booked.includes(seat)
const isSelected = selected.includes(seat)

return(

<div
key={seat}
onClick={()=>handleSeat(seat)}
className={`w-8 h-8 flex items-center justify-center text-[10px] rounded cursor-pointer
${isBooked
? "bg-gray-700 cursor-not-allowed"
: isSelected
? "bg-purple-500"
: "bg-orange-400"}`}
>
{seat}
</div>

)

})}

</div>

{/* RIGHT */}

<div className="flex gap-2">

{Array.from({length:rightSeats}).map(()=>{

const seat = row + seatNumber++
const isBooked = booked.includes(seat)
const isSelected = selected.includes(seat)

return(

<div
key={seat}
onClick={()=>handleSeat(seat)}
className={`w-8 h-8 flex items-center justify-center text-[10px] rounded cursor-pointer
${isBooked
? "bg-gray-700 cursor-not-allowed"
: isSelected
? "bg-purple-500"
: "bg-orange-400"}`}
>
{seat}
</div>

)

})}

</div>

</div>

)

})}

</div>

</div>


{/* BOOKING SUMMARY */}

<div className="bg-[#1e293b] p-6 rounded-xl h-fit">

<h2 className="text-lg font-semibold mb-4">
Booking Summary
</h2>

<p className="mb-2">
Showtime : {showtime || "Not Selected"}
</p>

<p className="mb-2">
Seats : {selected.join(", ") || "None"}
</p>

<p className="mb-2">
Total Seats : {selected.length}
</p>

<p className="text-purple-400 font-semibold">
Total Price : ₹{selected.length * ticketPrice}
</p>

<button
onClick={handleBooking}
className="w-full bg-purple-600 mt-6 py-2 rounded-lg"
>
Proceed to Payment
</button>

</div>

</div>

</div>

)

}

export default BookingPage