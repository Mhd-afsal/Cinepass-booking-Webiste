import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'

import { BrowserRouter, Routes,Route } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import Home from './pages/Home'
import AdminDashboard from './pages/AdminDashboard'
import AddMovie from './pages/AddMovie'
import AdminShow from './pages/AdminShow'
import LandingPage from './pages/LandingPage'
import UserHome from './pages/UserHome'
import MovieDetails from './pages/MovieDetails'
import BookingPage from './pages/Bookinpage'
import Payment from './pages/Payment'
import Ticket from './pages/Ticket'
function App() {
  

  return (
    <>
      
        <div>
<BrowserRouter>
<Routes>
  <Route path='/reg' element={<Register/>}></Route>
   <Route path='/login' element={<Login/>}></Route>
   <Route path='/ad' element={<AdminDashboard/>}></Route>
   <Route path='/add' element={<AddMovie/>}></Route>
 <Route path='/show' element={<AdminShow/>}></Route>
  <Route path='/' element={<LandingPage/>}></Route>
  <Route path='/user' element={<UserHome/>}></Route>
  <Route path="/details/:id" element={<MovieDetails />} />
    <Route path='/booking/:id' element={<BookingPage/>}></Route>
        <Route path='/payment' element={<Payment/>}></Route>
         <Route path='/ticket' element={<Ticket/>}></Route>
  </Routes>
  
  </BrowserRouter>

        </div>
    </>
  )
}

export default App
