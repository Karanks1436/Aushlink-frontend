import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
// import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import SignUp from './Signup';
import Login from './Login';
import Home from './Home';
import Reset from './Reset';
import Resetpassword from './Resetpassword';
import Navbar from './Navbar';
import NavbarHome from './NavbarHome';

import Donordetails from './Donordetails';
import MobileOtp from './MobileOtp';
import Availmedicine from './Availmedicine';
import MedicineList from './MedicineList';
import Needydetails from './Needydetails';
import GeminiAI from './Geminiai';
// import GeminiAI from './Geminiai';
import CityMedicineSearch from './SearchMedicine';
import AvailEquipment from './Availequipment';
import EquipmentList from './Equipmentlist';
import EquipmentSearch from './Equipmentsearch';
import AdminDash from './AdminDash';
import AdminProfile from './AdminProfile';
import AllDonors from './AdminDonor';
import AllNeedies from './AdminNeedy';
import TermsAndConditions from './Terms&conditions';



function App() {
  return (
    <>
       <BrowserRouter>
  <Routes>
     <Route path='/' element={<Home/>}/>
     
    <Route path='/login' element={<Login/>}/>
    <Route path='/signup' element={<SignUp/>}/>
    <Route path='/reset' element={<Reset/>}/>
    <Route path='/reset-password' element={<Resetpassword/>}/>
     <Route path='/donor-dashboard' element={<Donordetails/>}/>
     <Route path='/needy-dashboard' element={<Needydetails/>}/>
     <Route path='/gemini-ai' element={<GeminiAI/>}/>
     <Route path='/medicinesearch' element={<CityMedicineSearch/>}/>
     <Route path='/admin-all-donors' element={<AllDonors/>}/>
     <Route path='/admin-all-needies' element={<AllNeedies/>}/>



     <Route path='/donor-availmedicine' element={<Availmedicine/>}/>
     <Route path='/medicine-list' element={<MedicineList/>}/>
     <Route path='/equipment-list' element={<EquipmentList/>}/>

     <Route path='/donor-availequipment' element={<AvailEquipment/>}/>
     <Route path='/equipment-search' element={<EquipmentSearch/>}/>
     <Route path='/admin-dashboard-medibond' element={<AdminDash/>}/>
     <Route path='/admin-profile-medibond' element={<AdminProfile/>}/>
     <Route path='/terms-conditions' element={<TermsAndConditions/>}/>







     {/* <Route path='/mobile-otp' element={<MobileOtp/>}/> */}


    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
