import React,{useState} from "react"
import { useLocation,useNavigate } from "react-router-dom"
import { bookSeats } from "../api/api"

const PaymentPage = () => {

const location = useLocation()
const navigate = useNavigate()

const {movieId,seats,showtime,total} = location.state

const [name,setName] = useState("")
const [email,setEmail] = useState("")
const [phone,setPhone] = useState("")

const [paymentType,setPaymentType] = useState("upi")
const [success,setSuccess] = useState(false)

const userId = localStorage.getItem("id")
const handlePayment = async()=>{

if(!name || !email || !phone){
alert("Please fill all fields")
return
}

try{

await bookSeats({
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

setSuccess(true)

setTimeout(()=>{
navigate("/ticket",{
state:{
movieId,
seats,
showtime,
name,
email,
phone,
paymentType,
total
}
})
},2500)

}catch(error){
console.log(error)
alert("Payment failed")
}

}

if(success){
return(

<div className="min-h-screen bg-black flex justify-center items-center text-white">

<div className="text-center">

<div className="text-6xl animate-bounce">💰</div>

<h1 className="text-3xl font-bold mt-6 text-green-400">
Payment Successful
</h1>

<p className="text-gray-400 mt-2">
Booking your ticket...
</p>

</div>

</div>

)
}

return(

<div className="min-h-screen bg-gradient-to-br from-[#020617] to-[#0f172a] text-white flex justify-center items-center p-10">

<div className="grid md:grid-cols-2 gap-10 w-full max-w-6xl">

{/* LEFT SIDE PAYMENT FORM */}

<div className="bg-[#1e293b] p-8 rounded-xl shadow-lg">

<h2 className="text-2xl font-bold mb-6">
Payment Details
</h2>

<input
placeholder="Full Name"
className="w-full p-3 mb-4 bg-black border border-gray-600 rounded"
value={name}
onChange={(e)=>setName(e.target.value)}
/>

<input
placeholder="Email"
className="w-full p-3 mb-4 bg-black border border-gray-600 rounded"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>

<input
placeholder="Phone"
className="w-full p-3 mb-6 bg-black border border-gray-600 rounded"
value={phone}
onChange={(e)=>setPhone(e.target.value)}
/>

{/* PAYMENT METHODS */}

<h3 className="text-lg font-semibold mb-3">
Select Payment Method
</h3>

<div className="flex gap-3 mb-6">

<button
onClick={()=>setPaymentType("upi")}
className={`px-4 py-2 rounded-lg border ${
paymentType==="upi" ? "bg-purple-600 border-purple-600":"border-gray-600"
}`}
>
UPI
</button>

<button
onClick={()=>setPaymentType("card")}
className={`px-4 py-2 rounded-lg border ${
paymentType==="card" ? "bg-purple-600 border-purple-600":"border-gray-600"
}`}
>
Card
</button>

<button
onClick={()=>setPaymentType("phone")}
className={`px-4 py-2 rounded-lg border ${
paymentType==="phone" ? "bg-purple-600 border-purple-600":"border-gray-600"
}`}
>
Phone
</button>

</div>

{/* UPI */}

{paymentType==="upi" && (

<input
placeholder="Enter UPI ID"
className="w-full p-3 mb-6 bg-black border border-gray-600 rounded"
/>

)}

{/* CARD */}

{paymentType==="card" && (

<div className="space-y-3">

<input
placeholder="Card Number"
className="w-full p-3 bg-black border border-gray-600 rounded"
/>

<div className="flex gap-3">

<input
placeholder="MM/YY"
className="w-1/2 p-3 bg-black border border-gray-600 rounded"
/>

<input
placeholder="CVV"
className="w-1/2 p-3 bg-black border border-gray-600 rounded"
/>

</div>

</div>

)}

{/* PHONE */}

{paymentType==="phone" && (

<input
placeholder="Phone Number for Payment"
className="w-full p-3 mb-6 bg-black border border-gray-600 rounded"
/>

)}

<button
onClick={handlePayment}
className="w-full bg-purple-600 py-3 mt-6 rounded-lg text-lg hover:bg-purple-700 transition"
>
Pay ₹{total}
</button>

</div>


{/* RIGHT SIDE ORDER SUMMARY */}

<div className="bg-[#1e293b] p-8 rounded-xl shadow-lg">

<h2 className="text-2xl font-bold mb-6">
Order Summary
</h2>

<div className="space-y-3 text-gray-300">

<p>
Seats : <span className="text-white">{seats.join(", ")}</span>
</p>

<p>
Showtime : <span className="text-white">{showtime}</span>
</p>

<p>
Tickets : <span className="text-white">{seats.length}</span>
</p>

<p className="text-xl text-purple-400 font-semibold pt-4 border-t border-gray-700">
Total : ₹{total}
</p>

</div>

</div>

</div>

</div>

)

}

export default PaymentPage