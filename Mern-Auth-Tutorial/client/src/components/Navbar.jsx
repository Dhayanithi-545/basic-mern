import React, { useContext } from 'react';
import { assets } from '../assets/assets';
import {useNavigate} from 'react-router-dom'
import { AppContent } from '../context/AppContext';
import { toast } from 'react-toastify';
import axios from 'axios'
const Navbar = () => {
  const navigate = useNavigate()

  const {userData, backendUrl, setUserData, setIsLoggedin} = useContext(AppContent)

  const logout = async ()=>{
    try {
      axios.defaults.withCredentials = true 
      
      const {data} = await axios.post(backendUrl +  '/api/auth/logout')
      data.success && setIsLoggedin(false)
      data.success && setUserData(false)
      navigate('/')
    } catch (error) {
      toast.error(error.message)
      
    }
  }

  const sendVerificationOtp = async ()=>{
    try {
      axios.defaults.withCredentials = true;

      const {data} = await axios.post(backendUrl + '/api/auth/send-verify-otp')
      if(data.success){
        navigate('/email-verify')
        toast.success(data.message)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  return (
    <div className='w-full flex justify-between items-center p-4 sm:p-6 sm:px-24 absolute top-0 bg-gray-900 text-white shadow-md'>
      <span className='flex items-center gap-2 text-xl font-bold'>
        <img src={assets.logo} alt='Dco' className='w-14 sm:w-12' /> Dco

      </span>
      {userData ? (
  <div className="relative group">
    <button className="text-lg font-semibold bg-white text-green-900 px-4 py-2 rounded-lg shadow-md">
      {userData.name[0].toUpperCase()}
    </button>

    {/* Dropdown menu */}
    <div className="absolute hidden group-hover:block group-focus-within:block right-0 mt-2 w-40 bg-white text-black rounded-md shadow-md z-20 transition-opacity duration-300 ease-in-out delay-100">
      <ul className="list-none m-0 p-2 bg-gray-100 text-sm py-2 rounded-xl">
        {!userData.isAccoundVerified && (
          <li  onClick={sendVerificationOtp} className="px-4 py-2 hover:bg-gray-200 cursor-pointer">Verify Email</li>
        )}
        <li
          onClick={logout}
          className="px-4 py-2 hover:bg-gray-200 cursor-pointer"
        >
          Logout
        </li>
      </ul>
    </div>
  </div>


) : (
  <button
    onClick={() => navigate('/login')}
    className="flex items-center gap-2 border border-white rounded-full px-6 py-2 text-white hover:bg-white hover:text-green-900 transition-all duration-300"
  >
    Login <img className="w-6 sm:w-4" src={assets.arrow_icon} alt="Arrow" />
  </button>
)}

    </div>
  );
};

export default Navbar;